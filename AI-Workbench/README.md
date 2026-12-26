# AI Workbench — Minecraft Bedrock 1.21.51

A local prototype of the AI Workbench idea.

## Features
- Adds an AI Workbench block.
- Interacting with it opens a menu to choose two vanilla items.
- Input items are not consumed.
- A small local recipe list returns selected vanilla items.
- Unknown combinations return a custom named artifact.

## Compatibility
The behavior pack targets Bedrock 1.21.51 and uses `@minecraft/server` 1.16.0 and `@minecraft/server-ui` 1.3.0. This is a version-targeted source update; it still needs testing in the actual game.

## Important
This prototype does not connect to IlyaAI, Cloudflare Workers, or OpenRouter. Normal local Bedrock worlds do not expose arbitrary internet access to add-on scripts.

## Install
Import the behavior and resource pack folders as separate `.mcpack` files, then activate both packs in a test world. The block identifier is `ai:ai_workbench`.
