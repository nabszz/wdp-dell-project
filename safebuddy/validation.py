"""Server-side input validation. Every value from a form or JSON body goes through here."""
import re


class ValidationError(ValueError):
    """The message is a translation key shown to the user."""


# NRIC/FIN, or a run of 6+ digits (OTP, bank, card or phone number).
SENSITIVE = re.compile(r"[STFGM]\d{7}[A-Z]|\d(?:[\s-]?\d){5,}", re.IGNORECASE)
USERNAME = re.compile(r"[a-z0-9_.-]{3,30}", re.IGNORECASE | re.ASCII)
MASKED = {
    "number": re.compile("•{4}[0-9]{0,2}"),  # dots and at most the last 2 digits
    "message": re.compile("•{4}"),  # message text is never stored
    "link": re.compile(r"[a-z0-9.-]+\.[a-z0-9-]{2,63}|[0-9.]+", re.IGNORECASE | re.ASCII),  # site name only
}


def text(value, limit, required=True):
    value = value.strip() if isinstance(value, str) else ""
    if required and not value:
        raise ValidationError("err_required")
    if len(value) > limit:
        raise ValidationError("err_long")
    if SENSITIVE.search(value):
        raise ValidationError("err_private")
    return value


def choice(value, allowed):
    if not isinstance(value, str) or value not in allowed:
        raise ValidationError("err_choice")
    return value


def username(value):
    value = value.strip() if isinstance(value, str) else ""
    if not USERNAME.fullmatch(value):
        raise ValidationError("err_username")
    if SENSITIVE.search(value):
        raise ValidationError("err_private")
    return value


def password(value):
    if not isinstance(value, str) or not 8 <= len(value) <= 128:
        raise ValidationError("err_password")
    return value


def masked(kind, value):
    value = value if isinstance(value, str) else ""
    if len(value) > 255 or not MASKED[kind].fullmatch(value):
        raise ValidationError("err_choice")
    return value
