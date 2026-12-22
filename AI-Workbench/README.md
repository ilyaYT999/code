# AI Workbench (local prototype)

A Minecraft Bedrock behavior/resource-pack add-on prototype for the AI Workbench idea.

## What it does
- Adds an **AI Workbench** block.
- Lets the player choose two vanilla items from a menu.
- Does **not** consume either input item.
- Uses a small local recipe table for sensible combinations.
- If no recipe matches, gives a custom artifact named after the two selected items.

## Important limitation
This build does not call IlyaAI, Cloudflare Workers, or OpenRouter. Normal Bedrock worlds do not provide arbitrary internet access to add-on scripts. The combination logic runs locally in the world.

## Install
1. Download the repository as ZIP, or download the pack folders.
2. Import the `.mcpack` packs into Minecraft (after packaging each pack folder as a ZIP and changing the extension to `.mcpack`).
3. Activate both the Behavior Pack and Resource Pack in a test world.
4. Enable the required Beta/API experiment only if your game asks for it.

## Compatibility
The manifest declares a modern Bedrock engine minimum and stable Script API dependencies. Minecraft 26.50.27 may change API compatibility; this prototype must be tested in that exact build before being called release-ready.

## Project structure
- `behavior/manifest.json`
- `behavior/blocks/ai_workbench.json`
- `behavior/items/crafted_artifact.json`
- `behavior/scripts/main.js`
- `resource/manifest.json`
- `resource/blocks.json`
- `resource/textures/terrain_texture.json`
- `resource/textures/item_texture.json`
