"""Entry point for hosts such as PythonAnywhere: they import `application`."""
import os

# Hosted sites are served over https, so only send the sign-in cookie over https.
os.environ.setdefault("SAFEBUDDY_HTTPS", "1")

from safebuddy import create_app  # noqa: E402

application = create_app()
