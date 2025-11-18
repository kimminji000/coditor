from uuid import UUID
from app.db.session import SessionLocal
from app.models.user import User
from sqlalchemy.orm import Session


def get_all_user_uuids() -> list[str]:
    db: Session = SessionLocal()
    try:
        rows = db.query(User.uuid).all()

        # return [u[0].hex() for u in rows]
        return [str(UUID(bytes=u[0])) for u in rows]
    finally:
        db.close()


def get_github_username(user_uuid: str) -> str | None:
    db: Session = SessionLocal()
    try:
        uuid_bytes = bytes.fromhex(user_uuid)

        row = db.query(User.nickname).filter(User.uuid == uuid_bytes).first()
        return row[0] if row else None
    finally:
        db.close()
