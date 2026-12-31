import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"

const root = process.cwd()
const locales = ["en-US", "pt-BR", "es-ES"]
const resumeSha256ByLocale = {
  "en-US": "35218aca7c7c59d2d555430384ae2e3be74140e192477aebaa2c03e3b47cc34c",
  "pt-BR": "3d98b4c97403c5c1aa26b9fc26106387d82a3a79da01dbfaaf25a29c9427de3a",
  "es-ES": "2ef4c5703eb19606ad5d7c88965535498f67da96cbb0b0a725681e73021c94eb"
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath))
}

test("DevImg project assets use the named project pipeline structure", () => {
  assert.ok(exists("devimg.projects.toml"), "project DevImg config should be named")
  assert.ok(exists("public/images/projects-manifest.json"), "project manifest should be named")
  assert.ok(exists("lib/devimg-projects.generated.ts"), "project helper should be named")

  assert.equal(exists("devimg.toml"), false, "generic DevImg config should not remain")
  assert.equal(
    exists("public/images/devimg-manifest.json"),
    false,
    "generic DevImg manifest should not remain"
  )
  assert.equal(exists("lib/devimg.generated.ts"), false, "generic DevImg helper should not remain")
})

test("resume PDFs are served from /downloads", () => {
  for (const locale of locales) {
    const relativePath = `public/downloads/resume.${locale}.pdf`
    assert.ok(exists(relativePath), `${locale} resume PDF should be in public/downloads`)
    assert.equal(
      exists(`public/resume.${locale}.pdf`),
      false,
      `${locale} resume PDF should not remain in the public root`
    )

    const digest = createHash("sha256")
      .update(fs.readFileSync(path.join(root, relativePath)))
      .digest("hex")
    assert.equal(digest, resumeSha256ByLocale[locale], `${locale} should use the supplied PDF`)
  }
})
