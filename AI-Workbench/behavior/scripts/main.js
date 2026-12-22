import { world, system, ItemStack } from "@minecraft/server";
import { ModalFormData, ActionFormData } from "@minecraft/server-ui";

const ITEM_OPTIONS = [
  ["Diamond", "minecraft:diamond"], ["Emerald", "minecraft:emerald"],
  ["Gold Ingot", "minecraft:gold_ingot"], ["Iron Ingot", "minecraft:iron_ingot"],
  ["Copper Ingot", "minecraft:copper_ingot"], ["Netherite Ingot", "minecraft:netherite_ingot"],
  ["Stick", "minecraft:stick"], ["Stick Bundle", "minecraft:bamboo"],
  ["Oak Log", "minecraft:oak_log"], ["Oak Planks", "minecraft:oak_planks"],
  ["Stone", "minecraft:stone"], ["Cobblestone", "minecraft:cobblestone"],
  ["Obsidian", "minecraft:obsidian"], ["Flint", "minecraft:flint"],
  ["Redstone Dust", "minecraft:redstone"], ["Lapis Lazuli", "minecraft:lapis_lazuli"],
  ["Amethyst Shard", "minecraft:amethyst_shard"], ["Quartz", "minecraft:quartz"],
  ["Coal", "minecraft:coal"], ["Charcoal", "minecraft:charcoal"],
  ["Apple", "minecraft:apple"], ["Golden Apple", "minecraft:golden_apple"],
  ["Bread", "minecraft:bread"], ["Wheat", "minecraft:wheat"],
  ["Leather", "minecraft:leather"], ["Feather", "minecraft:feather"],
  ["String", "minecraft:string"], ["Spider Eye", "minecraft:spider_eye"],
  ["Blaze Rod", "minecraft:blaze_rod"], ["Ender Pearl", "minecraft:ender_pearl"],
  ["Slimeball", "minecraft:slime_ball"], ["Bone", "minecraft:bone"],
  ["Gunpowder", "minecraft:gunpowder"], ["Paper", "minecraft:paper"],
  ["Book", "minecraft:book"], ["Glass", "minecraft:glass"],
  ["Water Bucket", "minecraft:water_bucket"], ["Lava Bucket", "minecraft:lava_bucket"],
  ["Snowball", "minecraft:snowball"], ["Ice", "minecraft:ice"],
  ["TNT", "minecraft:tnt"], ["Compass", "minecraft:compass"],
  ["Clock", "minecraft:clock"], ["Fishing Rod", "minecraft:fishing_rod"],
  ["Bow", "minecraft:bow"], ["Arrow", "minecraft:arrow"],
  ["Shield", "minecraft:shield"], ["Trident", "minecraft:trident"],
  ["Nether Star", "minecraft:nether_star"], ["Heart of the Sea", "minecraft:heart_of_the_sea"]
];

const RECIPES = new Map([
  ["minecraft:stick|minecraft:coal", { id:"minecraft:torch", name:"Torch" }],
  ["minecraft:coal|minecraft:stick", { id:"minecraft:torch", name:"Torch" }],
  ["minecraft:iron_ingot|minecraft:stick", { id:"minecraft:iron_pickaxe", name:"Iron Pickaxe" }],
  ["minecraft:stick|minecraft:iron_ingot", { id:"minecraft:iron_pickaxe", name:"Iron Pickaxe" }],
  ["minecraft:diamond|minecraft:stick", { id:"minecraft:diamond_sword", name:"Diamond Sword" }],
  ["minecraft:stick|minecraft:diamond", { id:"minecraft:diamond_sword", name:"Diamond Sword" }],
  ["minecraft:gold_ingot|minecraft:apple", { id:"minecraft:golden_apple", name:"Golden Apple" }],
  ["minecraft:apple|minecraft:gold_ingot", { id:"minecraft:golden_apple", name:"Golden Apple" }],
  ["minecraft:blaze_rod|minecraft:ender_pearl", { id:"minecraft:ender_eye", name:"Eye of Ender" }],
  ["minecraft:ender_pearl|minecraft:blaze_rod", { id:"minecraft:ender_eye", name:"Eye of Ender" }],
  ["minecraft:flint|minecraft:iron_ingot", { id:"minecraft:flint_and_steel", name:"Flint and Steel" }],
  ["minecraft:iron_ingot|minecraft:flint", { id:"minecraft:flint_and_steel", name:"Flint and Steel" }],
  ["minecraft:paper|minecraft:leather", { id:"minecraft:book", name:"Book" }],
  ["minecraft:leather|minecraft:paper", { id:"minecraft:book", name:"Book" }],
  ["minecraft:quartz|minecraft:glass", { id:"minecraft:daylight_detector", name:"Light Sensor" }],
  ["minecraft:glass|minecraft:quartz", { id:"minecraft:daylight_detector", name:"Light Sensor" }],
  ["minecraft:obsidian|minecraft:diamond", { id:"minecraft:enchanting_table", name:"Enchantment Table" }],
  ["minecraft:diamond|minecraft:obsidian", { id:"minecraft:enchanting_table", name:"Enchantment Table" }]
]);

function displayName(id) {
  return ITEM_OPTIONS.find((entry) => entry[1] === id)?.[0] ?? id.replace("minecraft:", "").replaceAll("_", " ");
}

async function openWorkbench(player) {
  const form = new ModalFormData()
    .title("§bAI Workbench")
    .dropdown("First item", ITEM_OPTIONS.map((x) => x[0]), { defaultValueIndex: 0 })
    .dropdown("Second item", ITEM_OPTIONS.map((x) => x[0]), { defaultValueIndex: 1 });

  const response = await form.show(player);
  if (response.canceled || !response.formValues) return;

  const first = ITEM_OPTIONS[Number(response.formValues[0])];
  const second = ITEM_OPTIONS[Number(response.formValues[1])];
  if (!first || !second) return;

  const key = first[1] + "|" + second[1];
  const recipe = RECIPES.get(key);
  let output;

  try {
    if (recipe) {
      output = new ItemStack(recipe.id, 1);
      player.sendMessage("§aCombination found: §f" + recipe.name);
    } else {
      output = new ItemStack("ai:crafted_artifact", 1);
      output.nameTag = "§d" + displayName(first[1]) + " + " + displayName(second[1]);
      output.setLore([
        "§7Created in the AI Workbench",
        "§8First: " + displayName(first[1]),
        "§8Second: " + displayName(second[1]),
        "§7A new combination to discover."
      ]);
      player.sendMessage("§dNo vanilla recipe found — a custom artifact was created!");
    }

    const inventory = player.getComponent("minecraft:inventory")?.container;
    if (!inventory) {
      player.sendMessage("§cCould not access your inventory.");
      return;
    }
    const leftover = inventory.addItem(output);
    if (leftover) player.dimension.spawnItem(leftover, player.location);
    player.sendMessage("§eYour input items were not consumed.");
  } catch (error) {
    player.sendMessage("§cCould not create that result. Check the Script API version.");
    console.warn("AI Workbench error: " + error);
  }
}

system.beforeEvents.startup.subscribe(({ blockComponentRegistry }) => {
  blockComponentRegistry.registerCustomComponent("ai:workbench_interact", {
    onPlayerInteract(event) {
      const player = event.player;
      if (player) system.run(() => openWorkbench(player));
    }
  });
});

world.afterEvents.worldLoad.subscribe(() => {
  world.sendMessage("§bAI Workbench loaded. Place the workbench block and interact with it.");
});
