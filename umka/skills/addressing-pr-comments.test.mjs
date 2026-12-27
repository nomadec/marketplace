// The copied skill against its pinned digest. The digest cannot see a change in the source.
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const here = path.dirname(new URL(import.meta.url).pathname);

test("addressing-pr-comments matches its pinned digest", () => {
  const file = path.join(here, "addressing-pr-comments", "SKILL.md");
  const digest = createHash("sha256").update(readFileSync(file)).digest("hex");
  assert.equal(
    digest,
    "0129f35bc2d47bea271a3350b0f35088bf43681b402b07e78fd993cf1582e8a3",
    "skills/addressing-pr-comments/SKILL.md is a byte-for-byte copy of .agents/skills/addressing-pr-comments/SKILL.md of nomadec/home. Change it there, copy it here, and put the new digest in this test. What an unattended run needs beyond it goes in phases/address.md.",
  );
});
