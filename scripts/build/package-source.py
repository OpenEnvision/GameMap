"""Package the current source tree using the project's .gitignore files."""

import argparse
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile


ROOT = Path(__file__).resolve().parents[2]


def source_files():
    # An empty index applies ignore rules even to tracked files and also works
    # in a checkout downloaded from GitHub as a ZIP.
    with tempfile.TemporaryDirectory() as repository:
        subprocess.run(["git", "init", "--bare", "--quiet", repository], check=True)
        listing = subprocess.check_output(
            [
                "git", f"--git-dir={repository}", f"--work-tree={ROOT}",
                "ls-files", "--others", "--exclude-per-directory=.gitignore",
                "--exclude=.git", "-z",
            ],
            cwd=ROOT,
        )
    return [os.fsdecode(name) for name in listing.split(b"\0") if name]


def write_archive(target, files):
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as archive:
        for name in files:
            path = ROOT / name
            member = f"GameMap/{name}"
            if path.is_symlink():
                # Store the link itself, including when its target is ignored.
                info = zipfile.ZipInfo(member)
                info.create_system = 3
                info.external_attr = path.lstat().st_mode << 16
                archive.writestr(info, os.fsencode(os.readlink(path)))
            else:
                archive.write(path, member)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "output", nargs="?", default=str(ROOT / "build" / "GameMap-source.zip"),
        help="Destination ZIP path, or - for standard output",
    )
    output = parser.parse_args().output
    files = source_files()
    if output == "-":
        write_archive(sys.stdout.buffer, files)
        return

    destination = Path(output).resolve()
    if destination.is_relative_to(ROOT) and not destination.is_relative_to(ROOT / "build"):
        parser.error("Choose a destination outside the source tree or inside build/.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=destination.parent, delete=False) as temp:
        temporary = Path(temp.name)
    try:
        write_archive(temporary, files)
        temporary.replace(destination)
    finally:
        temporary.unlink(missing_ok=True)
    print(f"{destination} ({len(files):,} files)")


if __name__ == "__main__":
    main()
