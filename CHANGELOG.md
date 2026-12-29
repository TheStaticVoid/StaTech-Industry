# Changelog

## [2.0.9]

Small maintenance patch.

### General Changelog

- Added early game smelting recipe for Supplementaries Ash.
- Replaced Unofficial Steam n' Rails Neoforge port with official one.
- **Made Storage Bus crafting table recipe the same as the assembler recipe.**
- Removed 'minecraft:water' tag from Creamed Corn.
- Fixed missing texture flash on world load.
- Removed fix for quartzite tagging since No Man's Land fixed it.
- **Removed Steam n' Rails paint system and replaced it with new custom dye items.**
- Removed Create Crushing unification.

### Companion Mod Changelog

- **Updated the companion mod to fix a crash on automatic item insertion to the NeoForge Hammer.**

## [2.0.8]

Small patch to update mods and fix the artifacts recycling. Added back the Angel Ring MI recipe.

### General Changelog

- Updated default shader settings to remove duplicate sun and moon.
- **Fixed Artifact Recycling tag load order KubeJS weirdness non-deterministically breaking tag recycling.**
- **Added back missing Angel Ring MI recipe, removed by accident.**

## [2.0.7-hotfix]

This is primarily a hotfix patch to address a crash related to a Sodium/Iceberg mod issue and fix a couple issues from merging some content from upstream.

### General Changelog

- Re-added default shader settings.
- **Changed to the Official TACZ and added missing recipes.**
- Added Sodium Hydroxide electrolyzer decomposition recipe.
- Re-added default Complementary + Euphoria Patcher shader settings.
- Removed Supplementaries pancake quest and hid item.
- Updated splash text.

## [2.0.7]

This is primarily a bugfix patch to address a crash related to IO as well as fix issues introduced to the axes / tree feller interactions from the last two updates. Also updates various mods.

### General Changelog

- **Removed Angel Ring and Fireproof Ring KubeJS items.**
- Fixed Lumberaxe tagging frfr.
- Made Antimony Nugget edible.
- Fixed Delightful Creators pasta dish integration.
- **Added Calamari, Eggs, and Milk as Mob Crusher outputs.**
- Added Fish Mob Crusher model.
- **Added Batching Canning Machine.**

## [2.0.6]

This is primarily a hotfix patch to address a crash related to the Create mod as well as fix issues introduced to the axes / tree feller interactions from last update.

### General Changelog

- Fixed Lumberaxe tagging.
- **Readded KubeJS Fireproof and Angel Rings with a 1:1 recipe for the updated item**

### Companion Mod Changelog

- **Updated the companion mod to address a contraption crash related to Create**

## [2.0.5]

Update bringing ME Hatches and a variety of tweaks and fixes. This is looking to be the last minor version before 2.1.0 (The Space Update).

As always, please make sure to file all issues on GitHub. Feedback in regards to progression, recipes, QoL, or anything else is also most welcome, though the Discord server is the best place for that.

### Breaking Changes

- **Tweaked Pentaborane Line yields.**
- **Tweaked Beryllium Line yields.**
- **Existing Angel Rings and Fireproof Rings will despawn.**

### General Changelog

- Fixed chainsaw axe tagging.
- Replaced JEI with TMRV Updated.
- **Added Bartman Assembler recipe due to public backlash.**
- **Added AE2 Throughput Monitoring and quests.**
- Fixed quest issues.
- **Added 5% EU Discount to Recycling Factory.**
- Added Drowned Model for Copper and Nautilus Shells.
- Added Mermaid's Gems Photosynthetic Chamber Recipe.
- Added Heart of the Sea Chemical Reactor Recipe.
- **Added and Integrate IO's ME Output Hatches.**
- Removed some obsolete items.
- Made magma blocks recyclable.
- Partially added batching Distillation Tower, Quarry, and Oil Drilling Rig (Currently Unobtainable).

### Companion Mod Changelog

- **Migrated Angel Ring and Fireproof Ring to Companion Mod.**

## [2.0.4]

Small patch to fix a few breaking bugs with item tagging and the tool belt, coupled with some minor improvements.

As always, please make sure to file all issues on GitHub. Feedback in regards to progression, recipes, QoL, or anything else is also most welcome, though the Discord server is the best place for that.

### Breaking Changes

- **Removed Lignite Coal Dust -> Carbon Centrifuge recipe due to base MI having a more interesting recipe now.**

### General Changelog

- **Fixed first Tool Belt upgrade craft not working due to strict item data matching.**
- **Fixed Steam Chainsaw Lumberaxe Tagging.**
- **Blacklisted Banks and Tanks from Tool Belt.**
- Whitelisted Steel Mallet and Measuring Tape for Tool Belt.
- Updated Space Probe recipe for parity with stackable tanks.
- Fixed cooked chicken tag including raw chicken cuts.
- Fixed piston compat recipe in the Assembler accepting #c:stones instead of #minecraft:stone_tool_materials for shaped crafting parity.
- Fixed duplicate XP awards in some early AE2 quests.
- **Added quests for EI's Breweries and the Electric Beacon.**
- Fixed Nano Quantum Saber quest accepting the normal Nano Saber.
- Added Wither Skeleton Skull Fragment packing recipe.
- **Added Spectrum crafting recipe for Teleportation Range Enchantment.**
- **Added Photosynthetic Chamber recipes using fertilizer for buffed output.**

## [2.0.3]

Small patch mostly to fix a few oversights from 2.0.2 (ie. re-adding Flax Photosynthetic Chamber recipe) and fix some annoying (but not breaking) bugs.

As always, please make sure to file all issues on GitHub. Feedback in regards to progression, recipes, QoL, or anything else is also most welcome, though the Discord server is the best place for that.

### Breaking Changes

- **Removed String -> Wool Packer recipe due to base MI having the same recipe in the Compressor now.**
- **Re-added Flax to the Photsynthetic Chamber (it got lost during a refactor).**
- **Reduced Dragon Egg Energy Siphon recipe size to allow using 2 MV Energy Output Hatches instead of 3 for the Nutrient Rich recipe.**

### General Changelog

- Unified squid drops.
- Replaced Steam Chainsaw advancement.
- **Blacklisted Sophisticated Inventory Interactions from Spectrum UIs and the Bank UI.**
- Fixed quest typos.
- Fixed KubeJS lang issues.
- **Retextured the Space Probes, Pizzas, Fries, and ABS Building Brick. Thanks Onion-Evan!**
- Fixed Deposit tootip typos.
- **Rebalanced Coke Cola and Bepsi.**
- **Removed Mono7 Font to resolve graphical bug where the standard vanilla space character was overwritten.**
- Blacklisted removed food items from the Canning Machine.
- **Added Spray Can support for many more blocks.**
- Added Cotton -> String Macerator recipe.
- Added Ham to Pig Model Mob Crusher output.
- Updated some MI quest text to reflect recent changes.
- **Added several Cutting Machine, Macerator, and Mixer recipes for various food items.**

### Companion Mod Changelog

- Fixed MI forcing a compile time/runtime Create dependency.
- **Moved Mono7 Font to the companion mod since it is only needed for the Prospector Pick.**

## [2.0.2]

Largely a bugfix patch, but does bring a few new enhancements and additions! This pack version includes an updated Spectrum version which fixes more (different!) Spectrum issues!
Also comes with a new MI update improving some documentation and fixing some bugs. A companion mod update was pushed out as well.

As always, please make sure to file all issues on GitHub. Feedback in regards to progression, recipes, QoL, or anything else is also most welcome, though the Discord server is the best place for that.

### General Changelog

- **Add more advancements for items throughout the pack.**
- Fixed some miscellaneous Spectrum quest issues.
- Removed the Advanced Peripherals villager house spawn.
- Fixed a typo in the Fireproof ring advancement description.
- **Added the Steam Chainsaw to the lumberaxe tag, allowing it to veinmine trees.**
- Fixed weird lighting issues when opening inventories.
- Disabled the Music & Melody album by default.
- Updated Hose Pulley quest to note that lava is not infinite.
- Downtiered Steam Chainsaw quest reward.
- Updated ExtendedAE to fix Just Hammers outline glitch.
- **Fixed instances where quest rewards allowed major progression skips in Create, Spectrum, and MI.**
- Blacklisted some Spectrum structures from the Explorer's Compass.
- Added monospace font resource pack for overhauled Prospector Pick GUI.
- **Increased Permission Level for the Enchanter command quest rewards.**
- **Fixed block lighting issues due to PaperDoll.**
- Removed rocky dirt packer recipe exploit.
- **Added and integrated Delightful Creators.**
- **Made Charcoal Block energy equivalent to 9 charcoal (including packing).**
- Removed duplicate molecular assembler recipe.
- Added mixer recipe for chocolate.
- Fixed Honeyed Apple quest.
- **Added No Man's Land stones to copper drill quarry recipe.**
- **Reworked Create quest rewards to add 4 tiers.**
- **Refactored Photosynthetic Chamber script.**
- Fixed Helium 3 quest rewards.
- Removed wild crop recipes from the photosynthetic chamber.
- **Added Spectrum recipes for the Photosynthetic Chamber.**
- **Added more Spectrum recipes for the Greenhouse.**
- Removed FTB Ultimine blacklist tags.
- **Buffed Moon Ice Ore output from the Tier 1 Space Probe.**
- Fixed Spectrum blackslag ore smelting + blasting recipe unification.
- **Fixed the Phantom AI bug by removing Advanced Loot Info.**
- **Migrated all loot injection and loot table modification from LootJS to datapacks.**
- Fixed canvas recipe from flax.
- **Integrated Tool Belt mod.**
- Added Grates from Industrially Plated, Factory Blocks, & Iden's Decor to MI Pipe Camouflage block tag.
- Made Brass Alloy Smelter recipe consistent with other Alloy Smelter recipes.
- Made credit for textures used more visible.
- Fixed EBF GuideME page.
- Fixed some miscellaneous World of Food quest issues.
- **Added Supercritical Steam as a way to make power from YAI Scorching + Gelid Liquid Airs. Uses the HP Loop.**
- Added more oxidizing + waxing recipes for various copper blocks.
- Made TACZ workbench recipe accept MI hammers.
- Fixed instances where quest text color did not have sufficient contrast for improved accessibility.
- **Downgraded and pinned KubeJS to 2101.7.2-build.374 to resolve asset loading bugs.**
- Darkened subtext in the 'Select World' screen so the information is legible.
- **Overhauled assorted recipe helpers on the backend.**
- **Hid JEI tag screens in EMI.**
- Added missing AE2 covered cable recipe using SBR.
- **Made Ender Chests + Tanks require an Assembler and Blazing Essence.**
- Integrated new MI-Create compat appropriately for the pack's balance.
- **Fixed some TACZ recipes being uncraftable due to Large Invar Plates being unstackable.**
- **Replaced Angel Ring and Fireproof Ring textures with animated ones. Thanks Onion-Evan!**
- Fixed some No Man's Land compat recipe issues.
- Rebalanced TNT recipes.
- **Added 3D Spectrum drinks. Thanks jonnyloaf!**
- Updated README.
- Fixed assorted lang issues.
- **Added Poutine, Gravy, and French Fries.**
- Cleaned up custom food tagging.
- **Added some integration between custom food items and Delightful Creators.**
- Cleaned up EI advancements.

### Companion Mod Changelog

- **Reworked Prospector Pick internals and GUI.**
- Fixed WATUT water rendering bug with mixin.
- **Fixed NeoForge Hammer being broken by flowing liquids.**
- Replaced deprecated methods.
- Stopped attempting to unobfuscate unobfuscated mod classes/methods.

## [2.0.1]

This is the first follow-up patch post release that we are looking to clean up a few issues and add some more improvements. This pack version includes an updated Spectrum version which fixes some issues players were having in the last version of the mod.

- **Re-added construction sticks.**
- Fixed quest typos.
- Fixed You're in Grave Danger graves not spawning properly in Spectrum's dimension.
- Added Breeze Model to the Mob Crusher.
- Added peaceful compatable recipe for Breeze Rods.
- **Added and integrated Rustic Delight.**
- **Add option for server hosts to disable Worldshaper usage.**
- **Add option for server hosts to disable placing Spectrum Ruin. Check STCM config for the setting!**
- **Fixed food tagging issues.**
- **Added new advancements for when you craft custom machines and items.**
- Moved the Large Storage Unit quest to the MV chapter to match it's crafting requirements.
- Fixed the Configurable Mixed Storage quest title.
- Cleaned up some vestigial item and block tags.
- Fixed tip typo.
- **Added Spectrum advancement sharing quest.**
- **Updated MI to 2.5.8, bringing the fluid fuel rebalance.**
- Added missing Rustic Delight Farming for Blockheads Market recipes.
- **Disabled seamless_world_loading in FancyMenu, reducing lag in GPU-bound situations.**
- Tweaked some quest layouts and descriptions.
- Hid missed dev recipes.
- Updated quests for MI changes.
- Fixed Extremely P-Doped Silicon Plate texture.
- **Added more AE2 compatibility recipes in the Assembler, Cutting Machine and Packer.**
- **Updated IO to 1.14.0, adding the Upgrade Holder**

## [2.0.0]

This is the full release of StaTech Industry 2. Took us long enough. Thanks for your patience with the last 5 release candidates, it's been a long road but we're finally here! This changelog does not summarize ALL the changes that have been made between 1.0 and 2.0, only the changes made between the release candidates. For a more comprehensive list of changes, check '[2.0 CHANGES.md](https://github.com/TheStaticVoid/StaTech-Industry/blob/main/2.0%20CHANGES.md)'

As always, please make sure to file all issues on GitHub. Feedback in regards to progression, recipes, QoL, or anything else is also most welcome, though the Discord server is the best place for that.

# Changelog:

- **Added Lumberaxes, tools that allow for whole trees to be chopped down at once!**
- Added more recipes for peaceful mode completeness
- Removed the quest requirements in world of food chapter
- Added Music and Melody and Simple Music Control to allow better player control of the wonderful music in the pack.
- **Removed Weapons Factory multiblock + moved TACZ items back to the TACZ workbenches due to data component incompatibility with MI machines.**
- Downtiered Steam Chainsaw to be before steel
- Removed Advanced Peripherals Computer Scientist village structure.
- Fixed Oil Drilling Rig quest hatch requirements.
- **Nerfed Artifacts drop rates from NML pots.**
- Fixed Create quest oversights.
- Added Brass Block Alloy Smelter recipe.
- Fixed Spectrum quest oversights.
- **Fixed Forge Hammer ctrl+click client crash.**
- Fixed vestigial quest wording.
- Buffed bread recipe.
- **Fixed CRLF hell (I hope)**
- Added more tips + splashes
- Moved Speedy Concrete recipe to Canning Machine.
- **Cleaned up Artifacts recycling.**
- Added more possible SoL hearts.
- **Rebalanced some Quarry + Space Probe rates + drops.**
- **Fixed accidental Forge Hammer buff.**
- Made ore samples logic more robust.
- Added more speedy blocks.
- Added Macerator recipes for Spectrum ores.
- Fixed Spectrum quest oversights (again).
- Fixed in game menu alignment + dev options.
- **Made Large Ore Deposits 2.5x rarer.**
- Improved documentation on client customization options.
- Fixed Construction Stick quest.
- Updated "Added by" tooltips.
- Clean up mob model + ore sample registration.
- **Made pack more translator friendly.**
- Updated AE2 quest organization.
- Nerfed the durability of JustHammers to be more balanced.
- Fixed language file bugs.
- **Re-added custom TACZ recipes.**
- Fixed Glowing Steel Pillar blockstates.
- Fixed PTFE amounts in gun recipes.
- **Nerfed forge hammer rates further.**
- Removed Advanced Peripherals AE2 Disk Cells.
- Made ME Requester painful to make.
- **Buffed Flight Pylon Tiers.**
- Fixed Factory Blocks CTM visual bugs.
- Fixed AE2 GuideME.
- Fixed MI Steam Bucket GuideME recipe.
- Fixed Colossal Blast Furnace lang issues.
- Made menu button textures slightly 3D.
- **Fixed Spectrum advancement that prevented mod completion.**
- **Added Effortless Building, removed Construction Sticks and downtiered most Building Gadgets.**
- Fixed AlmostUnified priority config.
- Added more utilities quests.
- Cleaned up Spectrum questbook (again again).
- Fixed many quest typos.
- Fixed EuphoriaPatcher configs.
- Updated circuit components quest information.
- Added void dimension settings information to its quest.
- Fixed cut eggplant dupe.
- Made other smoked eggplants obtainable.
- Added cutting recipe helper.
- Hid NML pancake from SOL book.
- Removed Jon Bartman.

## [2.0.0-rc5]

This update brings bucketloads more polish to GuideME, the questbook, and recipes. There are a ton of changes, so I'll just list the highlights here, breaking changes are bolded:

- **Brought back large ore veins in favor of vanilla-style ore generation**
- **Fixed strange worldgen bug where some waterlogged flora were not waterlogged**
- Fixed iron tool nerfs
- Added speedy concrete block
- HUD/UI tweaks
- Added a custom main menu theme
- Fixed alternate metal recipes (they were broken for a long time)
- Made armor craftable using plates
- **Fixed Create and Spectrum quest reward type to allow players to "claim all"**
- Fixed compatibility with the updated MI Sound Addon and add missing sounds
- **Nerfed Pyrolyse Oven Batching**
- **Fixed Forge Hammer Ore Processing Exploit**
- Added custom CC:Tweaked, Little Big Redstone, and Advanced Peripherals recipes, with assembler ones as well.
- **Fixed Molten Redstone Amounts Not Being Consistent**
- **Made Hatches Optional in Quests**
- **Fixed Cutting Machine Recipe Conflicts**
- **Made Shrinking Charm Craftable**
- **Added effects to sodas and made the EI Tin Can an Aluminum Can**
- **Implemented the Recycler + Matter Fabricator scrap mechanic more**
- Overhauled greenhouse recipes to allow for better handling of chanced outputs with batching
- **Added Weapons Factory Multiblock for Gun Crafting**
- **Add custom Assembler recipes for gun ammunition**
- **Added buffed transistor + battery recipes**
- **Added quests for Pentaborane Line**
- **Made space ore blasting more energy intensive**
- Replaced vanilla splash text for pack-specific splashes
- Overhauled Chapter 4 questbook format
- **Added NeoForge Hammer (Upgraded Forge Hammer that keeps the hammer inside)**
- Fixed the "Legally Nondescript ABS Building Brick" recipe to use ITNT
- Added missing ore-from-coins recipes
- **Added Batching Vacuum Freezer, Heat Exchanger, and Recycler**
- Added literal fruity pebbles
- **Added large ore deposits back to the pack! Similar to the original, look for ore samples scattered across the world**
- Reduced the spawn rates of regular ore generation
- **Added Prospector Pick, a useful tool for finding ore deposits and marking them on your map**
- Added copper & steel tools
- Added Just Hammers and added custom bronze / steel variants
- Added Scannable and gave it its original recipe
- Removed Ultimine
- Updated the menus
- Removed Jon Bartman

Those are the most significant changes, but there were more. This was a very big update and we hope it's pretty close to the final one before the full release.

As always, please make sure to file all issues on GitHub. Feedback in regards to progression, recipes, QoL, or anything else is also most welcome, though the Discord server is the best place for that.

## [2.0.0-rc4]

This bugfix update primarily addresses a JEI/FTB-XMod-Compat keybind interactions crash (#621) and updates Spectrum with many improvements and bugfixes. More work went into fixing the GitHub Action workflows for building and releasing the pack.

A Discord Rich Presence is also now present. If no further major issues are discoverd, this version will become the full release version.

## [2.0.0-rc3]

Fixes a couple breaking bugs.

## [2.0.0-rc2]

This update is just one last test before full release, and if no further breaking bugs are found, that should come in the next couple of days.

It took a lot of effort by both myself (@GW-Dev) and by @truepurpledino (again), but @fmbellomy really helped out a lot with migrating to Pakku and cleaning up a lot of the technical debt. Most of the work has been on cleaning up the backend, though some bug fixes and tweaks were also done.

As always, please make sure to file all issues on GitHub. Feedback in regards to progression, recipes, QoL, or anything else is also most welcome, though the Discord server is the best place for that.

### Changes

- [Migrated from packwiz to pakku for curseforge and serverpack exports](https://github.com/TheStaticVoid/StaTech-Industry/pull/591) - @fmbellomy
- [Add mod dev capes + hide dev items from EMI](https://github.com/TheStaticVoid/StaTech-Industry/pull/584/changes/c20932f1ae70cbc9d6e0ee47e8cea3af2fee4bda) - @truepurpledino
- [Add custom tips](https://github.com/TheStaticVoid/StaTech-Industry/issues/585) - @truepurpledino
- [Add custom LBR recipes, add custom CC recipes](https://github.com/TheStaticVoid/StaTech-Industry/issues/593) - @GW-Dev
- [Kill throwable supplementaries items](https://github.com/TheStaticVoid/StaTech-Industry/pull/584/commits/439be024470732d4df7260542e07bcbc9c2107d3) - @GW-Dev
- [Add recycler + scrap mechanics](https://github.com/TheStaticVoid/StaTech-Industry/issues/554) - @TheStaticVoid
- [Fix canner recipe helper](https://github.com/TheStaticVoid/StaTech-Industry/pull/594) - @fmbellomy
- [Fix custom MI gem ore hackiness](https://github.com/TheStaticVoid/StaTech-Industry/pull/597) - @fmbellomy
- [Add types to recipe helpers with JSDoc and add new recipe helpers](https://github.com/TheStaticVoid/StaTech-Industry/issues/595) - @GW-Dev
- [Remove default chain recipe in Packer](https://github.com/TheStaticVoid/StaTech-Industry/pull/598) - @fmbellomy
- [Quest fixes](https://github.com/TheStaticVoid/StaTech-Industry/pull/599) - @fmbellomy
- [Add code formatting CI](https://github.com/TheStaticVoid/StaTech-Industry/pull/601) - @fmbellomy
- [Improve gem XP drops](https://github.com/TheStaticVoid/StaTech-Industry/pull/603) - @fmbellomy
- [Add Bronze and Steel equipment](https://github.com/TheStaticVoid/StaTech-Industry/issues/605) - @truepurpledino + @GW-Dev
- [Add magic ender eye recipe](https://github.com/TheStaticVoid/StaTech-Industry/issues/604) - @truepurpledino

### Issues Fixed

- [#583](https://github.com/TheStaticVoid/StaTech-Industry/issues/583)
- [#585](https://github.com/TheStaticVoid/StaTech-Industry/issues/585)
- [#586](https://github.com/TheStaticVoid/StaTech-Industry/issues/586)
- [#587](https://github.com/TheStaticVoid/StaTech-Industry/issues/587)
- [#588](https://github.com/TheStaticVoid/StaTech-Industry/issues/588)
- [#590](https://github.com/TheStaticVoid/StaTech-Industry/issues/590)
- [#593](https://github.com/TheStaticVoid/StaTech-Industry/issues/593)
- [#595](https://github.com/TheStaticVoid/StaTech-Industry/issues/595)
- [#596](https://github.com/TheStaticVoid/StaTech-Industry/issues/596)
- [#602](https://github.com/TheStaticVoid/StaTech-Industry/issues/602)
- [#604](https://github.com/TheStaticVoid/StaTech-Industry/issues/604)
- [#605](https://github.com/TheStaticVoid/StaTech-Industry/issues/605)

## [2.0.0-rc1]

- Initial release
