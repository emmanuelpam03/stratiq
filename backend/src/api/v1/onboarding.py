from collections.abc import AsyncIterator
from datetime import UTC, datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncSession

from api.auth import get_authenticated_user_id
from db.session import get_db_session
from models import BrokerAccountConnection, OnboardingProfile
from schemas.onboarding import (
    AccountUpdate,
    OnboardingResponse,
    PreferencesUpdate,
    ProfileUpdate,
)

router = APIRouter(prefix="/onboarding", tags=["onboarding"])


async def onboarding_database() -> AsyncIterator[AsyncSession]:
    try:
        async for session in get_db_session():
            yield session
    except RuntimeError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database is not configured.",
        ) from exc


async def get_or_create_profile(
    session: AsyncSession,
    user_id: str,
) -> OnboardingProfile:
    result = await session.execute(
        select(OnboardingProfile).where(OnboardingProfile.user_id == user_id)
    )
    profile = result.scalar_one_or_none()
    if profile is None:
        profile = OnboardingProfile(
            user_id=user_id,
            account_connection_choice="connect_later",
            account_connection_status="not_connected",
            account_acknowledged=False,
            current_step=1,
            onboarding_completed=False,
        )
        session.add(profile)
        await session.flush()
    return profile


def to_response(profile: OnboardingProfile) -> OnboardingResponse:
    return OnboardingResponse(
        display_name=profile.display_name,
        workspace_name=profile.workspace_name,
        preferred_market=profile.preferred_market,
        trading_experience=profile.trading_experience,
        account_connection_choice=profile.account_connection_choice,
        account_connection_status=profile.account_connection_status,
        account_acknowledged=profile.account_acknowledged,
        current_step=profile.current_step,
        onboarding_completed=profile.onboarding_completed,
        onboarding_completed_at=profile.onboarding_completed_at,
    )


@router.get("", response_model=OnboardingResponse)
async def get_onboarding(
    user_id: str = Depends(get_authenticated_user_id),
    session: AsyncSession = Depends(onboarding_database),  # noqa: B008
) -> OnboardingResponse:
    try:
        profile = await get_or_create_profile(session, user_id)
        await session.commit()
        return to_response(profile)
    except SQLAlchemyError as exc:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Onboarding information is temporarily unavailable.",
        ) from exc


@router.put("/profile", response_model=OnboardingResponse)
async def save_profile(
    payload: ProfileUpdate,
    user_id: str = Depends(get_authenticated_user_id),
    session: AsyncSession = Depends(onboarding_database),  # noqa: B008
) -> OnboardingResponse:
    try:
        profile = await get_or_create_profile(session, user_id)
        profile.display_name = payload.display_name.strip()
        profile.workspace_name = payload.workspace_name.strip()
        profile.current_step = max(profile.current_step, 2)
        await session.commit()
        await session.refresh(profile)
        return to_response(profile)
    except SQLAlchemyError as exc:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Profile could not be saved.",
        ) from exc


@router.put("/preferences", response_model=OnboardingResponse)
async def save_preferences(
    payload: PreferencesUpdate,
    user_id: str = Depends(get_authenticated_user_id),
    session: AsyncSession = Depends(onboarding_database),  # noqa: B008
) -> OnboardingResponse:
    try:
        profile = await get_or_create_profile(session, user_id)
        profile.preferred_market = payload.preferred_market
        profile.trading_experience = payload.trading_experience
        profile.current_step = max(profile.current_step, 3)
        await session.commit()
        await session.refresh(profile)
        return to_response(profile)
    except SQLAlchemyError as exc:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Trading preferences could not be saved.",
        ) from exc


@router.put("/account", response_model=OnboardingResponse)
async def save_account_preference(
    payload: AccountUpdate,
    user_id: str = Depends(get_authenticated_user_id),
    session: AsyncSession = Depends(onboarding_database),  # noqa: B008
) -> OnboardingResponse:
    try:
        profile = await get_or_create_profile(session, user_id)
        profile.account_connection_choice = payload.connection_choice
        profile.account_acknowledged = (
            True if payload.connection_choice == "connect_later" else payload.acknowledged
        )
        profile.account_connection_status = (
            "connection_pending"
            if payload.connection_choice == "connect_ctrader"
            else "not_connected"
        )
        profile.current_step = max(profile.current_step, 4)

        result = await session.execute(
            select(BrokerAccountConnection).where(
                BrokerAccountConnection.user_id == user_id,
                BrokerAccountConnection.provider == "ctrader",
            )
        )
        connection = result.scalar_one_or_none()
        if connection is None:
            connection = BrokerAccountConnection(
                user_id=user_id,
                provider="ctrader",
                status=profile.account_connection_status,
            )
            session.add(connection)
        else:
            connection.status = profile.account_connection_status

        await session.commit()
        await session.refresh(profile)
        return to_response(profile)
    except SQLAlchemyError as exc:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Account connection preference could not be saved.",
        ) from exc


@router.post("/complete", response_model=OnboardingResponse)
async def complete_onboarding(
    user_id: str = Depends(get_authenticated_user_id),
    session: AsyncSession = Depends(onboarding_database),  # noqa: B008
) -> OnboardingResponse:
    try:
        profile = await get_or_create_profile(session, user_id)
        missing: list[str] = []
        if not profile.display_name or not profile.display_name.strip():
            missing.append("display_name")
        if not profile.workspace_name or not profile.workspace_name.strip():
            missing.append("workspace_name")
        if not profile.preferred_market:
            missing.append("preferred_market")
        if not profile.trading_experience:
            missing.append("trading_experience")
        if not profile.account_connection_choice:
            missing.append("account_connection_choice")
        if (
            profile.account_connection_choice == "connect_ctrader"
            and not profile.account_acknowledged
        ):
            missing.append("account_connection_acknowledgement")

        if missing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail={
                    "code": "INCOMPLETE_ONBOARDING",
                    "missing": missing,
                },
            )

        if not profile.onboarding_completed:
            profile.onboarding_completed = True
            profile.onboarding_completed_at = datetime.now(UTC)
            profile.current_step = 4
        await session.commit()
        await session.refresh(profile)
        return to_response(profile)
    except HTTPException:
        await session.rollback()
        raise
    except SQLAlchemyError as exc:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Onboarding could not be completed.",
        ) from exc
