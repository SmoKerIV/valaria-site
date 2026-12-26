#!/usr/bin/env python3
"""Tells Umami about each download nginx logged, as a "Download" event with the address it came from.

Umami works out the place and the device, and files the event under the same visitor as their page views.
It leaves out crawlers and command-line tools; the log keeps them. Settings come from the service file.
"""
import json
import os
import time
import urllib.error
import urllib.request

LOG = os.environ["DOWNLOADS_LOG"]
STATE = os.path.join(os.environ["STATE_DIRECTORY"], "position.json")
UMAMI = os.environ["UMAMI_URL"]
WEBSITE = os.environ["UMAMI_WEBSITE"]
HOSTNAME = os.environ["SITE_HOST"]
EVERY = float(os.environ.get("CHECK_SECONDS", "5"))


def system(file):
    for word, name in (("windows", "Windows"), ("mac", "Mac"), ("arm64", "Linux ARM"), ("aarch64", "Linux ARM")):
        if word in file:
            return name
    return "Linux"


def event(entry):
    file = entry["path"].removeprefix("/get/")
    payload = {
        "website": WEBSITE,
        "hostname": HOSTNAME,
        "url": entry["path"],
        "name": "Download",
        "ip": entry["ip"],
        "userAgent": entry["device"] or "unknown",
        "timestamp": int(float(entry["time"])),
        "data": {"ip": entry["ip"], "file": file, "system": system(file)},
    }
    language = entry["language"].split(",")[0].split(";")[0].strip()
    if language:
        payload["language"] = language[:35]
    if entry["from"].startswith(("http://", "https://")):
        payload["referrer"] = entry["from"]
    return {"type": "event", "payload": payload}


def send(entry):
    request = urllib.request.Request(
        f"{UMAMI}/api/send",
        json.dumps(event(entry)).encode(),
        {"Content-Type": "application/json", "User-Agent": "Mozilla/5.0 (valaria-downloads)"},
    )
    with urllib.request.urlopen(request, timeout=10) as response:
        response.read()


def handle(line):
    """Sends one line. Raises when Umami can't be reached, so the line is tried again later."""
    try:
        entry = json.loads(line)
        if entry["method"] != "GET":
            return
        send(entry)
    except urllib.error.HTTPError as error:
        if error.code >= 500:
            raise
        print(f"Umami refused a download ({error.code}), skipped", flush=True)
    except (ValueError, KeyError, TypeError) as error:
        print(f"Skipped a line that could not be read: {error!r}", flush=True)


def save(state):
    with open(f"{STATE}.new", "w") as file:
        json.dump(state, file)
    os.replace(f"{STATE}.new", STATE)


def load():
    try:
        with open(STATE) as file:
            return json.load(file)
    except FileNotFoundError:
        return {"file": None, "at": 0}


def read(path, state):
    with open(path, "rb") as log:
        inode = os.fstat(log.fileno()).st_ino
        if state["file"] != inode or state["at"] > os.fstat(log.fileno()).st_size:
            state.update(file=inode, at=0)
        log.seek(state["at"])
        for line in log:
            if not line.endswith(b"\n"):
                break  # still being written
            handle(line)
            state["at"] += len(line)
            save(state)


def check(state):
    # logrotate renames the log each night: finish the old one before starting the new one.
    old = f"{LOG}.1"
    if os.path.exists(old) and state["file"] == os.stat(old).st_ino:
        read(old, state)
    if os.path.exists(LOG):
        read(LOG, state)


def main():
    state, down = load(), False
    while True:
        try:
            check(state)
            if down:
                print("Umami answers again", flush=True)
            down = False
        except OSError as error:
            if not down:
                print(f"Will keep trying: {error}", flush=True)
            down = True
        time.sleep(EVERY)


if __name__ == "__main__":
    main()
