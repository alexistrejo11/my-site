#!/usr/bin/env python3
"""Migrate the local Obsidian vault into public/notes and notes.data.ts.

Reads 01–07 from obsidan/ (or obsidian/), skips 00_System and Obsidian
config, copies markdown with YAML frontmatter stripped, and rewrites
relative .md links as [[wiki links]] so the notes page can resolve them.

Usage:
  python3 src/app/pages/notes/generate-vault.py
"""

from __future__ import annotations

import json
import posixpath
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
DATA_TS = Path(__file__).resolve().parent / "notes.data.ts"
PUBLIC_NOTES = ROOT / "public" / "notes"

INCLUDE_TOP = re.compile(r"^(0[1-7])_")
VAULT_ROOT_FOLDERS = {
    "00_System",
    "01_Fundamentals",
    "02_Languages",
    "03_Backend",
    "04_DevOps_Cloud",
    "05_Databases",
    "07_Data_Science_and_AI",
}
FRONTMATTER_RE = re.compile(r"^---\r?\n.*?\r?\n---\r?\n?", re.S)
MD_LINK_RE = re.compile(r"\[([^\]]*)\]\(([^)]+)\)")
CODE_SPLIT_RE = re.compile(r"(```[\s\S]*?```|`[^`]+`)")


def find_vault() -> Path:
    for cand in (ROOT / "obsidan", ROOT / "obsidian"):
        if not cand.exists():
            continue
        if (cand / "01_Fundamentals").is_dir():
            return cand
        for child in sorted(cand.iterdir()):
            if child.is_dir() and (child / "01_Fundamentals").is_dir():
                return child
    raise SystemExit(
        "Obsidian vault not found. Paste it at obsidan/ (or obsidian/) "
        "with 01_Fundamentals…07 visible."
    )


def parse_order_and_label(raw: str) -> tuple[int, str]:
    stem = raw[:-3] if raw.endswith(".md") else raw
    match = re.match(r"^Part_(\d+)_(.+)$", stem)
    if match:
        return int(match.group(1)), match.group(2).replace("_", " ").replace("-", " ")
    match = re.match(r"^(\d+)[_-](.+)$", stem)
    if match:
        return int(match.group(1)), match.group(2).replace("_", " ").replace("-", " ")
    return 10_000, stem.replace("_", " ").replace("-", " ")


def slugify(raw: str) -> str:
    stem = raw[:-3] if raw.endswith(".md") else raw
    slug = re.sub(r"[^a-z0-9]+", "-", stem.lower())
    return slug.strip("-")


def strip_frontmatter(text: str) -> str:
    if not text.startswith("---"):
        return text
    match = FRONTMATTER_RE.match(text)
    if not match:
        return text
    return text[match.end() :].lstrip("\n")


def resolve_md_href(href_path: str, source_rel: Path, vault: Path) -> str | None:
    def normalize(path: str) -> str:
        resolved = posixpath.normpath(path)
        while resolved.startswith("../"):
            resolved = resolved[3:]
        return resolved

    relative = normalize(posixpath.join(source_rel.parent.as_posix(), href_path))
    if relative and (vault / relative).is_file():
        return relative

    absolute = normalize(href_path)
    if absolute and (vault / absolute).is_file():
        return absolute

    first = href_path.split("/", 1)[0]
    if first in VAULT_ROOT_FOLDERS and absolute:
        return absolute

    if relative and relative not in {".", ".."} and not relative.startswith("/"):
        return relative
    if absolute and absolute not in {".", ".."} and not absolute.startswith("/"):
        return absolute
    return None


def convert_relative_md_links(text: str, source_rel: Path, vault: Path) -> str:
    def rewrite_prose(chunk: str) -> str:
        def repl(match: re.Match[str]) -> str:
            label, href = match.group(1), match.group(2).strip()
            href_path, _, heading = href.partition("#")
            if href_path.startswith(("http://", "https://", "mailto:", "/")):
                return match.group(0)
            if not href_path.lower().endswith(".md"):
                return match.group(0)

            resolved = resolve_md_href(href_path, source_rel, vault)
            if not resolved:
                return match.group(0)

            wiki_target = resolved[:-3] if resolved.lower().endswith(".md") else resolved
            display = label
            href_name = Path(href_path).name
            if not display or display == href_name:
                display = parse_order_and_label(href_name)[1]
            heading_suffix = f"#{heading}" if heading else ""
            return f"[[{wiki_target}{heading_suffix}|{display}]]"

        return MD_LINK_RE.sub(repl, chunk)

    parts = CODE_SPLIT_RE.split(text)
    return "".join(
        part if i % 2 else rewrite_prose(part) for i, part in enumerate(parts)
    )


def walk_dir(directory: Path, rel: Path) -> list[dict]:
    children: list[dict] = []
    for entry in sorted(directory.iterdir(), key=lambda p: p.name.lower()):
        if entry.name.startswith("."):
            continue
        if entry.suffix == ".canvas":
            continue
        if entry.is_dir():
            nested_rel = rel / entry.name
            nested = walk_dir(entry, nested_rel)
            if not nested:
                continue
            order, label = parse_order_and_label(entry.name)
            children.append(
                {
                    "raw": entry.name,
                    "order": order,
                    "name": label,
                    "type": "folder",
                    "children": nested,
                }
            )
            continue
        if entry.suffix.lower() != ".md":
            continue
        order, label = parse_order_and_label(entry.name)
        children.append(
            {
                "raw": entry.name,
                "order": order,
                "name": label,
                "type": "note",
                "source": entry,
                "source_rel": rel / entry.name,
                "children": None,
            }
        )
    return children


def assign_ids(nodes: list[dict], path_parts: list[str]) -> list[dict]:
    result = []
    for node in sorted(nodes, key=lambda n: (n["order"], n["name"].lower())):
        slug = slugify(node["raw"])
        parts = path_parts + [slug]
        node_id = "/".join(parts)
        if node["type"] == "note":
            result.append(
                {
                    "type": "note",
                    "id": node_id,
                    "name": node["name"],
                    "title": node["name"],
                    "order": node["order"],
                    "contentSrc": "/notes/" + "/".join(parts) + ".md",
                    "source": node["source"],
                    "source_rel": node["source_rel"],
                }
            )
            continue
        result.append(
            {
                "type": "folder",
                "id": node_id,
                "name": node["name"],
                "order": node["order"],
                "children": assign_ids(node["children"] or [], parts),
            }
        )
    return result


def to_app_node(node: dict) -> dict:
    if node["type"] == "note":
        return {
            "type": "note",
            "id": node["id"],
            "name": node["name"],
            "title": node["title"],
            "order": node["order"],
            "contentSrc": node["contentSrc"],
        }
    return {
        "type": "folder",
        "id": node["id"],
        "name": node["name"],
        "order": node["order"],
        "children": [to_app_node(child) for child in node["children"]],
    }


def write_markdown(nodes: list[dict], vault: Path) -> int:
    written = 0
    for node in nodes:
        if node["type"] == "folder":
            written += write_markdown(node["children"], vault)
            continue
        source: Path = node["source"]
        dest = ROOT / "public" / node["contentSrc"].lstrip("/")
        dest.parent.mkdir(parents=True, exist_ok=True)
        body = strip_frontmatter(source.read_text(encoding="utf-8"))
        body = convert_relative_md_links(body, node["source_rel"], vault)
        dest.write_text(body, encoding="utf-8")
        written += 1
    return written


def count_nodes(nodes: list[dict]) -> tuple[int, int]:
    folders = notes = 0
    for node in nodes:
        if node["type"] == "folder":
            folders += 1
            nested_folders, nested_notes = count_nodes(node["children"])
            folders += nested_folders
            notes += nested_notes
        else:
            notes += 1
    return folders, notes


def main() -> None:
    vault = find_vault()
    top: list[dict] = []
    for entry in sorted(vault.iterdir(), key=lambda p: p.name.lower()):
        if not entry.is_dir() or not INCLUDE_TOP.match(entry.name):
            continue
        children = walk_dir(entry, Path(entry.name))
        if not children:
            continue
        order, label = parse_order_and_label(entry.name)
        top.append(
            {
                "raw": entry.name,
                "order": order,
                "name": label,
                "type": "folder",
                "children": children,
            }
        )

    tree = assign_ids(top, [])
    copied = write_markdown(tree, vault)
    app_tree = [to_app_node(node) for node in tree]
    payload = json.dumps(app_tree, indent=2)
    DATA_TS.write_text(
        "import { NoteNode } from './notes.model';\n\n"
        "/**\n"
        " * Vault tree migrated from the local Obsidian vault (01–07; 00_System skipped).\n"
        " * Display names have numeric prefixes stripped; `order` preserves sort.\n"
        " * Markdown lives under public/notes/. Regenerate:\n"
        " *   python3 src/app/pages/notes/generate-vault.py\n"
        " */\n"
        f"export const NOTE_VAULT: NoteNode[] = {payload};\n",
        encoding="utf-8",
    )
    folders, notes = count_nodes(tree)
    print(f"Vault: {vault}")
    print(f"Wrote {DATA_TS}")
    print(f"Copied {copied} notes into {PUBLIC_NOTES}")
    print(f"Folders={folders} notes={notes}")
    print("Top-level:", [node["name"] for node in tree])


if __name__ == "__main__":
    main()
