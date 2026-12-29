# Codex Dev for Magpie

Use **Codex Dev** in Magpie Library to choose MCP servers for T3 Code's isolated Codex home. A server can be selected for both **Codex** and **Codex Dev** while keeping a single definition in Magpie.

## Install

First configure your T3 Code Codex provider to use `~/.t3/codex` and start it once. The directory must exist and be separate from `~/.codex`. This plugin leaves the home path, sign-in, sessions and model routing to your existing setup.

Run Magpie from a shell that uses your regular Codex home. A T3 session may export `CODEX_HOME=~/.t3/codex`, which makes Magpie treat the two targets as one. If your regular home is `~/.codex`, prefix Magpie commands in that session with `env -u CODEX_HOME`.

```sh
magpie plugin add github:chansyawn/magpie-agent-codex-dev
```

In **Library → MCP**, select **Codex Dev** for each server you want. Magpie writes the selection to `~/.t3/codex/config.toml`. Leave the **Codex Dev** provider switch off in **Agents**. Start a fresh T3 Code session to check the tools, then remove any duplicate T3 environment entries.

## Sync and updates

[Magpie sync](https://usemagpie.ai/docs/sync) installs Git plugins on other computers when provider sync is enabled. Library sync carries the MCP selections. If the plugin arrives after the selections, run `magpie library sync` once on the receiving computer.

To opt in to automatic updates from this repository, run `magpie plugin autoupdate magpie-agent-codex-dev on`.

## Remove

Clear the **Codex Dev** selections in **Library → MCP** before running `magpie plugin rm magpie-agent-codex-dev`. This lets Magpie remove its managed entries while it still knows the target file.
