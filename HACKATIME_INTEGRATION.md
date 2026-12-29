# PenguinMod Hackatime integration (first pass)

This source fork adds an opt-in Hackatime tracker to the Scripts/Blocks editor.

## Setup

1. Start PenguinMod from this modified source as usual.
2. Open a saved project in the editor.
3. In the Hackatime strip above the block workspace, paste your Hackatime API key.
4. Tick **Track this project**. Tracking is off by default and the opt-in is stored separately for each project in this browser.

The API key is stored in this browser's local storage and is not included in the source code or project file. Do not use this on a shared browser profile you do not control.

## What this first pass tracks

- Actual Blockly workspace `create`, `delete`, and `change` events.
- Top-level block creation/deletion as line additions/deletions. Nested blocks are not counted as extra lines.
- Heartbeats are throttled to at most one every 30 seconds and use the Hackatime WakaTime-compatible heartbeat endpoint.
- Pure block moves and UI-only events are ignored.
- Runtime/playtesting, costume editing, and sound editing are deliberately not reported as coding activity in this first pass.

The heartbeat metadata identifies the project as `PenguinMod-<project id>` and the entity as its `scripts` workspace. No project source, block text, assets, or sounds are uploaded.

## Notes

This is an initial source integration, not a finished upstream release. It has been syntax-checked, but a full webpack build and a live Hackatime account test still need to be run in an environment with the repository dependencies installed. The API key is never required to build the editor.
