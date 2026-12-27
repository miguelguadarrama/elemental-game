#!/usr/bin/env python3
"""Check ELEMENT_RECIPES.md. Run: python3 tools/validate.py (exit code 1 on problems)."""
import collections
import json
import re
import sys
from pathlib import Path

ERAS = [  # (first tier, last tier, element count, most ingredients allowed)
    (0, 3, 50, 2), (4, 6, 90, 2), (7, 8, 60, 2), (9, 11, 100, 3),
    (12, 13, 100, 3), (14, 15, 100, 4), (16, 20, 100, 4),
]
# Element: what must appear somewhere in its history.
NEEDS = {
    "Fur": ["Mammal"], "Reptile": ["Amphibian"], "Mammal": ["Amphibian"],
    "Pyramid": ["Human"], "Chicken": ["Human"],
    "Satellite": ["Rocket"], "Space Station": ["Rocket"],
    "Weather Satellite": ["Rocket"], "Space Telescope": ["Rocket"],
    "Colony": ["Rocket"], "Lunar Base": ["Rocket"], "Moon Dust": ["Rocket"],
}
# Element: what must NOT appear in its history.
FORBIDS = {"Pyramid": ["Snow"]}
# From this tier on, anything in the Craft category needs a maker.
MAKER, MAKER_FROM_TIER = "Primate", 7

errors = []
text = (Path(__file__).resolve().parent.parent / "ELEMENT_RECIPES.md").read_text(encoding="utf-8")

els, tier = {}, None
era_names = []
for line in text.splitlines():
    era = re.match(r"## ([IVX]+)\. (.+)", line)
    if era:
        era_names.append(era.groups())
    heading = re.match(r"### Tier (\d+)", line)
    if heading:
        tier = int(heading[1])
        continue
    if not re.match(r"\| \d{3} \|", line):
        continue
    ident, name, recipe, category, story = [c.strip() for c in line.strip("|").split("|")]
    if name in els:
        errors.append(f"duplicate name: {name}")
    if not story:
        errors.append(f"no story: {name}")
    els[name] = {"id": int(ident), "tier": tier, "cat": category, "story": story,
                 "in": [] if recipe == "—" else recipe.split(" + ")}

if [e["id"] for e in els.values()] != list(range(1, len(els) + 1)):
    errors.append("IDs are not sequential")

seen = {}
for name, e in els.items():
    missing = [x for x in e["in"] if x not in els]
    if missing:
        errors.append(f"{name}: unknown ingredients {missing}")
        continue
    if not e["in"]:
        if e["tier"] != 0:
            errors.append(f"{name}: no recipe outside Tier 0")
        continue
    expected = 1 + max(els[x]["tier"] for x in e["in"])
    if expected != e["tier"]:
        errors.append(f"{name}: listed in Tier {e['tier']}, recipe gives Tier {expected}")
    key = tuple(sorted(e["in"]))
    if key in seen:
        errors.append(f"{name} and {seen[key]} share a recipe")
    seen[key] = name
    limit = next(slots for lo, hi, _, slots in ERAS if lo <= e["tier"] <= hi)
    if not 2 <= len(e["in"]) <= limit:
        errors.append(f"{name}: {len(e['in'])} ingredients, allowed 2 to {limit}")

for lo, hi, size, _ in ERAS:
    names = [e for e in els.values() if lo <= e["tier"] <= hi]
    if len(names) != size:
        errors.append(f"Tiers {lo}-{hi}: {len(names)} elements, expected {size}")
    slots = collections.Counter(len(e["in"]) for e in names)
    row = f"| {len(names)} | {slots[2]} | {slots[3]} | {slots[4]} |"
    if not any(f"(#tier-{lo})" in l and l.endswith(row) for l in text.splitlines()):
        errors.append(f"summary table is out of date for Tiers {lo}-{hi}: expected {row}")

# History checks only make sense once the structure is sound.
if not errors:
    history = {}

    def ancestors(name):
        if name not in history:
            history[name] = set(els[name]["in"]).union(*(ancestors(x) for x in els[name]["in"]))
        return history[name]

    for name, e in els.items():
        if e["cat"] == "Craft" and e["tier"] >= MAKER_FROM_TIER and MAKER not in ancestors(name):
            errors.append(f"{name}: crafted, but no {MAKER} in its history")
    for rules, wanted, verb in ((NEEDS, True, "lacks"), (FORBIDS, False, "should not include")):
        for name, others in rules.items():
            for other in others:
                if name not in els or other not in els:
                    errors.append(f"history rule names a missing element: {name} / {other}")
                elif (other in ancestors(name)) != wanted:
                    errors.append(f"{name}: history {verb} {other}")

if errors:
    sys.exit("\n".join(errors))
if "--json" in sys.argv:
    def slug(name):
        return name.lower().replace(" ", "-")

    if len(era_names) != len(ERAS):
        sys.exit("Missing era heading")
    eras = [dict(numeral=num, name=name, start=lo, end=hi, slots=slots)
            for (num, name), (lo, hi, _, slots) in zip(era_names, ERAS)]
    entries = [dict(id=slug(name), number=e["id"], name=name, tier=e["tier"],
                    category=e["cat"], story=e["story"], recipe=list(map(slug, e["in"])))
               for name, e in els.items()]
    print(json.dumps(dict(eras=eras, entries=entries), ensure_ascii=False))
else:
    print(f"OK: {len(els)} elements")
