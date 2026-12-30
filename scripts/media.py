# /// script
# requires-python = ">=3.11"
# dependencies = ["huggingface-hub>=1.7.2,<3"]
# ///
"""The media of resources/media/.index.json in Sett's bucket on Hugging Face.

  verify   every public copy against the size and SHA-256 of the index (no login)
  upload   what the bucket lacks, then verify; a file with other content is never replaced

An original is taken from resources/media/, or from this repository's history when the index
names its blob (meta.git). After scripts/media.py of apokaliptium.online.
"""

import hashlib
import json
import subprocess
import sys
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent.parent
MEDIA = ROOT / "resources" / "media"
INDEX = json.loads((MEDIA / ".index.json").read_text())
FILES = [(use["path"][0], use) for use in INDEX["use"]]


def fits(content: bytes, use: dict) -> bool:
    digest = f"sha256:{hashlib.sha256(content).hexdigest()}"
    return len(content) == use["meta"]["bytes"] and digest in use["hashes"]


def public(name: str) -> bytes | None:
    try:
        with urlopen(f"{INDEX['url']}/resolve/{quote(name)}", timeout=60) as response:
            return response.read()
    except HTTPError as error:
        if error.code == 404:
            return None
        raise


def original(name: str, use: dict) -> bytes:
    if (MEDIA / name).exists():
        content = (MEDIA / name).read_bytes()
    elif blob := use["meta"].get("git"):
        content = subprocess.run(["git", "cat-file", "blob", blob], cwd=ROOT, capture_output=True, check=True).stdout
    else:
        sys.exit(f"{name}: no original in resources/media/")
    if not fits(content, use):
        sys.exit(f"{name}: the original is not what the index describes")
    return content


def verify() -> None:
    bad = []
    for name, use in FILES:
        content = public(name)
        state = "missing" if content is None else "verified" if fits(content, use) else "other content"
        print(f"{name}: {state}")
        if state != "verified":
            bad.append(name)
    if bad:
        sys.exit(1)


def upload() -> None:
    add = []
    for name, use in FILES:
        content = public(name)
        if content is None:
            add.append((original(name, use), name))
        elif not fits(content, use):
            sys.exit(f"{name}: the bucket holds other content under this name, nothing uploaded")
    if add:
        from huggingface_hub import batch_bucket_files

        batch_bucket_files(INDEX["url"].split("/buckets/")[1], add=add)
        print(f"uploaded {', '.join(name for _, name in add)}")
    verify()


if __name__ == "__main__":
    actions = {"verify": verify, "upload": upload}
    if len(sys.argv) != 2 or sys.argv[1] not in actions:
        sys.exit("usage: media.py verify | upload")
    actions[sys.argv[1]]()
