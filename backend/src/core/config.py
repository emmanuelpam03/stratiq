from functools import lru_cache

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = "development"
    log_level: str = "INFO"
    database_url: str | None = None
    redis_url: str = "redis://localhost:6379/0"
    cors_origins: str = Field(default="http://localhost:5173")
    auth_jwt_secret: str | None = None
    auth_jwt_algorithm: str = "HS256"
    ctrader_client_id: str | None = None
    ctrader_client_secret: str | None = None
    ctrader_redirect_uri: str | None = None
    ctrader_environment: str = "demo"

    @field_validator("database_url", mode="before")
    @classmethod
    def empty_database_url_is_unset(cls, value: str | None) -> str | None:
        if value is None or not str(value).strip():
            return None
        return str(value).strip()

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
