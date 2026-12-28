# @local/dsh-zb-module-scaffold

DSH bundle that registers the `zb-module-scaffold` skill for generating empty Maven multi-module personalized projects.

## Install

In DSH **Plugins > Add plugin**, select this directory, or install via the plugin manager with `install_bundle` and the absolute path to this directory.

## Files

- `index.js` — reads `skill/SKILL.md` and registers it with `ctx.skills.register`
- `cordis.patch.yml` — bundle row
- `skill/SKILL.md` — full skill specification
- `locale/*.json`, `docs/DETAIL.md`, `icon.svg` — plugin display metadata
