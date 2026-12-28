from app.core.config import Settings


def test_settings_defaults_to_local() -> None:
    settings = Settings(database_url=None, redis_url=None)
    assert settings.environment == "local"
    assert settings.database_url is None
    assert settings.redis_url is None
