from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

PreferredMarket = Literal["Forex & CFDs", "Still exploring"]
TradingExperience = Literal["Beginner", "Some experience"]
AccountConnectionChoice = Literal["connect_ctrader", "connect_later"]
AccountConnectionStatus = Literal[
    "not_connected",
    "connection_pending",
    "connected",
    "disconnected",
    "connection_error",
]


class ProfileUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    display_name: str = Field(min_length=2, max_length=100)
    workspace_name: str = Field(min_length=2, max_length=100)


class PreferencesUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    preferred_market: PreferredMarket
    trading_experience: TradingExperience


class AccountUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    connection_choice: AccountConnectionChoice
    acknowledged: bool = False


class OnboardingResponse(BaseModel):
    display_name: str | None = None
    workspace_name: str | None = None
    preferred_market: PreferredMarket | None = None
    trading_experience: TradingExperience | None = None
    account_connection_choice: AccountConnectionChoice = "connect_later"
    account_connection_status: AccountConnectionStatus = "not_connected"
    account_acknowledged: bool = False
    current_step: int = Field(ge=1, le=4)
    onboarding_completed: bool = False
    onboarding_completed_at: datetime | None = None

