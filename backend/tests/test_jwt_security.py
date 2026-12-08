"""Regression tests for the PyJWT migration using only fixture keys."""

from datetime import UTC, datetime, timedelta
from unittest.mock import AsyncMock

import jwt
import pytest
from fastapi import HTTPException
from fastapi.security import HTTPAuthorizationCredentials

from app.api import deps

SECRET = "fixture-only-jwt-secret-at-least-thirty-two-bytes"


@pytest.mark.asyncio
async def test_token_round_trip_and_rejection(monkeypatch):
    monkeypatch.setattr(deps.settings, "jwt_algorithm", "HS256")
    monkeypatch.setattr(deps, "get_jwt_signing_secret", AsyncMock(return_value=SECRET))
    monkeypatch.setattr(deps, "get_admin_username", AsyncMock(return_value="fixture-admin"))
    token, seconds = await deps.create_access_token("fixture-admin", None)
    assert seconds > 0
    credentials = HTTPAuthorizationCredentials(scheme="Bearer", credentials=token)
    assert (await deps.get_current_admin(credentials, None)).username == "fixture-admin"

    now = datetime.now(UTC)
    for payload, key in [
        ({"sub": "fixture-admin", "exp": now - timedelta(minutes=5)}, SECRET),
        ({"sub": "fixture-admin"}, SECRET),
        ({"sub": "other", "exp": now + timedelta(minutes=5)}, SECRET),
        (
            {"sub": "fixture-admin", "exp": now + timedelta(minutes=5)},
            "different-fixture-secret-at-least-32-bytes",
        ),
    ]:
        invalid = jwt.encode(payload, key, algorithm="HS256")
        with pytest.raises(HTTPException) as error:
            await deps.get_current_admin(
                HTTPAuthorizationCredentials(scheme="Bearer", credentials=invalid), None
            )
        assert error.value.status_code == 401
