"""Run with Python 3.9+ to refresh the portfolio's code and captured stdout."""

import inspect
import json
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from textwrap import dedent
from unittest.mock import patch


def hello():
    print("Hello, world!")


def alias():
    NAME: str = "Zex."
    print(NAME)


def handle():
    NAME: str = "dotcchix"
    print(NAME)


def accounts():
    UIDS: dict[str, str] = {
        "genshin": "824677421",
        "starrail": "803186957",
        "arknights": "Zex#4386"
    }
    for game, uid in UIDS.items():
        print(f"{game}: {uid}")


def routine():
    from datetime import datetime

    def daily():
        wake_up: int = 5
        tasks: list[str] = ["work", "genshin", "ngaji", "sleep"]
        current_time: int = datetime.now().hour
        if wake_up <= current_time <= 20:
            for task in tasks:
                print(task)

    daily()


def capture(example):
    with redirect_stdout(StringIO()) as stream:
        example()
    return stream.getvalue().rstrip("\n")


def snippet(example):
    # Use the actual function body for both the animation and its output.
    code = dedent(inspect.getsource(example).split("\n", 1)[1]).strip()
    if example is not routine:
        return {"code": code, "output": capture(example)}

    # Capture the output once and store the hours when it is printed.
    hours = []
    outputs = set()
    with patch("datetime.datetime") as clock:
        for hour in range(24):
            clock.now.return_value.hour = hour
            if output := capture(example):
                hours.append(hour)
                outputs.add(output)
    if len(outputs) != 1:
        raise ValueError("Expected one distinct daily task list")
    return {"code": code, "output": outputs.pop(), "hours": hours}


if __name__ == "__main__":
    target = Path(__file__).resolve().parents[1] / "components/sections/about/greetings.json"
    examples = [snippet(fn) for fn in (hello, alias, handle, accounts, routine)]
    target.write_text(json.dumps(examples, indent=2) + "\n", encoding="utf-8")
