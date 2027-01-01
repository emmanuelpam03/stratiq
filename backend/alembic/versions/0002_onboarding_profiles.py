"""Add onboarding and broker account connection persistence.

Revision ID: 0002_onboarding_profiles
Revises: 0001_backend_foundation
Create Date: 2027-01-01
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0002_onboarding_profiles"
down_revision: str | None = "0001_backend_foundation"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "onboarding_profiles",
        sa.Column("id", sa.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", sa.String(length=255), nullable=False),
        sa.Column("display_name", sa.String(length=100), nullable=True),
        sa.Column("workspace_name", sa.String(length=100), nullable=True),
        sa.Column("preferred_market", sa.String(length=32), nullable=True),
        sa.Column("trading_experience", sa.String(length=32), nullable=True),
        sa.Column(
            "account_connection_choice",
            sa.String(length=32),
            nullable=False,
            server_default=sa.text("'connect_later'"),
        ),
        sa.Column(
            "account_connection_status",
            sa.String(length=32),
            nullable=False,
            server_default=sa.text("'not_connected'"),
        ),
        sa.Column(
            "account_acknowledged",
            sa.Boolean(),
            nullable=False,
            server_default=sa.text("false"),
        ),
        sa.Column("current_step", sa.Integer(), nullable=False, server_default="1"),
        sa.Column(
            "onboarding_completed",
            sa.Boolean(),
            nullable=False,
            server_default=sa.text("false"),
        ),
        sa.Column("onboarding_completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.CheckConstraint(
            "preferred_market IS NULL OR preferred_market IN ('Forex & CFDs', 'Still exploring')",
            name="ck_onboarding_profiles_preferred_market",
        ),
        sa.CheckConstraint(
            "trading_experience IS NULL OR trading_experience IN ('Beginner', 'Some experience')",
            name="ck_onboarding_profiles_trading_experience",
        ),
        sa.CheckConstraint(
            "account_connection_choice IN ('connect_ctrader', 'connect_later')",
            name="ck_onboarding_profiles_connection_choice",
        ),
        sa.CheckConstraint(
            "account_connection_status IN ('not_connected', 'connection_pending', "
            "'connected', 'disconnected', 'connection_error')",
            name="ck_onboarding_profiles_connection_status",
        ),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("user_id", name="uq_onboarding_profiles_user_id"),
    )
    op.create_index(
        "ix_onboarding_profiles_completed",
        "onboarding_profiles",
        ["onboarding_completed"],
    )
    op.create_index(
        "ix_onboarding_profiles_updated_at",
        "onboarding_profiles",
        ["updated_at"],
    )
    op.create_index(
        "ix_onboarding_profiles_user_id",
        "onboarding_profiles",
        ["user_id"],
    )

    op.create_table(
        "broker_account_connections",
        sa.Column("id", sa.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", sa.String(length=255), nullable=False),
        sa.Column(
            "provider",
            sa.String(length=32),
            nullable=False,
            server_default=sa.text("'ctrader'"),
        ),
        sa.Column(
            "status",
            sa.String(length=32),
            nullable=False,
            server_default=sa.text("'not_connected'"),
        ),
        sa.Column("external_account_id", sa.String(length=255), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column("last_successful_sync_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "status IN ('not_connected', 'connection_pending', 'connected', "
            "'disconnected', 'connection_error')",
            name="ck_broker_account_connections_status",
        ),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint(
            "user_id",
            "provider",
            name="uq_broker_account_connections_user_provider",
        ),
    )
    op.create_index(
        "ix_broker_account_connections_status",
        "broker_account_connections",
        ["status"],
    )
    op.create_index(
        "ix_broker_account_connections_user_id",
        "broker_account_connections",
        ["user_id"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_broker_account_connections_user_id",
        table_name="broker_account_connections",
    )
    op.drop_index(
        "ix_broker_account_connections_status",
        table_name="broker_account_connections",
    )
    op.drop_table("broker_account_connections")
    op.drop_index(
        "ix_onboarding_profiles_user_id",
        table_name="onboarding_profiles",
    )
    op.drop_index(
        "ix_onboarding_profiles_updated_at",
        table_name="onboarding_profiles",
    )
    op.drop_index(
        "ix_onboarding_profiles_completed",
        table_name="onboarding_profiles",
    )
    op.drop_table("onboarding_profiles")
