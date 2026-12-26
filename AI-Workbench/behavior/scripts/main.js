import { world, ItemStack } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";

const ITEM_OPTIONS = [
  ["Diamond", "minecraft:diamond"], ["Emerald", "minecraft:emerald"],
  ["Gold Ingot", "minecraft:gold_ingot"], ["Iron Ingot", "minecraft:iron_ingot"],
  ["Copper Ingot", "minecraft:copper_ingot"], ["Stick", "minecraft:stick"],
  ["Oak Log", "minecraft:oak_log"], ["Oak Planks", "minecraft:oak_planks"],
  ["Stone", "minecraft:stone"], ["Cobblestone", "minecraft:cobblestone"],
  ["Obsidian", "minecraft:obsidian"], ["Redstone Dust", "minecraft:redstone"],
  ["Lapis Lazuli", "minecraft:lapis_lazuli"], ["Amethyst Shard", "minecraft:amethyst_shard"],
  ["Quartz", "minecraft:quartz"], ["Coal", "minecraft:coal"],
  ["Apple", "minecraft:apple"], ["Golden Apple", "minecraft:golden_apple"],
  ["Bread", "minecraft:bread"], ["Wheat", "minecraft:wheat"],
  ["Leather", "minecraft:leather"], ["Paper", "minecraft:paper"],
  ["Book", "minecraft:book"], ["Glass", "minecraft:glass"],
  ["Water Bucket", "minecraft:water_bucket"], ["Ice", "minecraft:ice"],
  ["Compass", "minecraft:compass"], ["Clock", "minecraft:clock"],
  ["Nether Star", "minecraft:nether_star"], ["Heart of the Sea", "minecraft:heart_of_the_sea"]
];

const RECIPES = new Map([
  ["minecraft:stick|minecraft:coal", { id: "minecraft:torch", name: "Torch" }],
  ["minecraft:coal|minecraft:stick", { id: "minecraft:torch", name: "Torch" }],
  ["minecraft:gold_ingot|minecraft:apple", { id: "minecraft:golden_apple", name: "Golden Apple" }],
  ["minecraft:apple|minecraft:gold_ingot", { id: "minecraft:golden_apple", name: "Golden Apple" }],
  ["minecraft:paper|minecraft:leather", { id: "minecraft:book", name: "Book" }],
  ["minecraft:leather|minecraft:paper", { id: "minecraft:book", name: "Book" }],
  ["minecraft:quartz|minecraft:glass", { id: "minecraft:daylight_detector", name: "Daylight Detector" }],
  ["minecraft:glass|minecraft:quartz", { id: "minecraft:daylight_detector", name: "Daylight Detector" }],
  ["minecraft:obsidian|minecraft:diamond", { id: "minecraft:enchanting_table", name: "Enchantment Table" }],
  ["minecraft:diamond|minecraft:obsidian", { id: "minecraft:enchanting_table", name: "Enchantment Table" }]
]);

function displayName(id) {
  const match = ITEM_OPTIONS.find((entry) => entry[1] === id);
  return match ? match[0] : id.replace("minecraft:", "").replace(/_/g, " ");
}

async function openWorkbench(player) {
  const form = new ModalFormData()
    .title("AI Workbench")
    .dropdown("First item", ITEM_OPTIONS.map((x) => x[0]), 0)
    .dropdown("Second item", ITEM_OPTIONS.map((x) => x[0]), 1);
  const response = await form.show(player);
  if (response.canceled || !response.formValues) return;

  const first = ITEM_OPTIONS[Number(response.formValues[0])];
  const second = ITEM_OPTIONS[Number(response.formValues[1])];
  if (!first || !second) return;

  const recipe = RECIPES.get(first[1] + "|" + second[1]);
  try {
    let output;
    if (recipe) {
      output = new ItemStack(recipe.id, 1);
      player.sendMessage("§aCombination found: §f" + recipe.name);
    } else {
      output = new ItemStack("ai:crafted_artifact", 1);
      output.nameTag = displayName(first[1]) + " + " + displayName(second[1]);
      output.setLore([
        "Created in the AI Workbench",
        "First: " + displayName(first[1]),
        "Second: " + displayName(second[1]),
        "A new combination to discover."
      ]);
      player.sendMessage("§dNo preset recipe — a custom artifact was created!");
    }
    const inventory = player.getComponent("minecraft:inventory").container;
    const leftover = inventory.addItem(output);
    if (leftover) player.dimension.spawnItem(leftover, player.location);
    player.sendMessage("§eYour input items were not consumed.");
  } catch (error) {
    player.sendMessage("§cCould not create that result. Check the pack setup.");
    console.warn("AI Workbench error: " + error);
  }
}

world.afterEvents.playerInteractWithBlock.subscribe((event) => {
  if (event.block.typeId !== "ai:ai_workbench") return;
  openWorkbench(event.player);
});
