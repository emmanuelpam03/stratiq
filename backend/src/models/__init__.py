from datetime import UTC, datetime
from uuid import UUID, uuid4

from sqlalchemy import Boolean, DateTime, Index, String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from db.base import Base


class OnboardingProfile(Base):
    __tablename__ = "onboarding_profiles"
    __table_args__ = (
        Index("ix_onboarding_profiles_completed", "onboarding_completed"),
        Index("ix_onboarding_profiles_updated_at", "updated_at"),
    )

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    user_id: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    display_name: Mapped[str | None] = mapped_column(String(100))
    workspace_name: Mapped[str | None] = mapped_column(String(100))
    preferred_market: Mapped[str | None] = mapped_column(String(32))
    trading_experience: Mapped[str | None] = mapped_column(String(32))
    account_connection_choice: Mapped[str] = mapped_column(String(32), default="connect_later")
    account_connection_status: Mapped[str] = mapped_column(String(32), default="not_connected")
    account_acknowledged: Mapped[bool] = mapped_column(Boolean, default=False)
    current_step: Mapped[int] = mapped_column(default=1)
    onboarding_completed: Mapped[bool] = mapped_column(Boolean, default=False)
    onboarding_completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(UTC),
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(UTC),
        onupdate=lambda: datetime.now(UTC),
    )


class BrokerAccountConnection(Base):
    __tablename__ = "broker_account_connections"
    __table_args__ = (
        UniqueConstraint("user_id", "provider", name="uq_broker_account_connections_user_provider"),
        Index("ix_broker_account_connections_status", "status"),
    )

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    user_id: Mapped[str] = mapped_column(String(255), index=True)
    provider: Mapped[str] = mapped_column(String(32), default="ctrader")
    status: Mapped[str] = mapped_column(String(32), default="not_connected")
    external_account_id: Mapped[str | None] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(UTC),
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(UTC),
        onupdate=lambda: datetime.now(UTC),
    )
    last_successful_sync_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
