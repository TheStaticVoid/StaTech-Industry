// -----------------------------------------
// CREATED BY DINO FOR USE IN
// STATECH INDUSTRY 2
// -----------------------------------------

// pain and suffering
// avert your eyes

const LOCOMETAL_VARIANTS_TAGS = [
    // id: color + '_' + tag + '_locometal' // index: 0 to 4
    'riveted',
    'slashed',
    'flat_riveted',
    'flat_slashed',
    'plated',
    // id: color + '_' + tag.split('_')[0] + '_locometal_' + tag.split('_')[1] // index: 5 to 7
    'hinged_door',
    'sliding_door',
    'folding_door',
    // id: color + '_locometal_' + tag, index: 8 to 15
    'vent',
    'boiler',
    'pillar',
    'smokebox',
    'flywheel',
    'end_ladder',
    'rung_ladder',
    'trapdoor',
    // id: color + '_' + tag.split('_')[1] + '_locometal_' + tag.split('_')[2] // index: 16
    'brass_wrapped_smokebox',
    // id: color + '_' + tag.slice(0, -9) + '_locometal_' + tag.split('_')[2] // index: 17 to 18
    'copper_wrapped_smokebox',
    'iron_wrapped_smokebox',
    // id: color + '_' + tag.slice(0, -7) + '_locometal_' + tag.split('_')[2] // index: 19 to 25
    'brass_wrapped_boiler',
    'copper_wrapped_boiler',
    'iron_wrapped_boiler',
    'round_pane_window',
    'single_pane_window',
    'two_pane_window',
    'four_pane_window',
    // id: color + '_' + tag.slice(0, -8) + '_locometal' // index: 26 to 28
    'brass_wrapped_slashed',
    'copper_wrapped_slashed',
    'iron_wrapped_slashed',
];

const LOCOMETAL_DYES = [
    'minecraft:white_dye',
    'minecraft:light_gray_dye',
    'minecraft:gray_dye',
    'minecraft:black_dye',
    'minecraft:brown_dye',
    'minecraft:red_dye',
    'minecraft:orange_dye',
    'minecraft:yellow_dye',
    'minecraft:lime_dye',
    'minecraft:green_dye',
    'minecraft:cyan_dye',
    'minecraft:light_blue_dye',
    'minecraft:blue_dye',
    'minecraft:purple_dye',
    'minecraft:magenta_dye',
    'minecraft:pink_dye',
    'minecraft:tuff',
    'minecraft:diorite',
    'minecraft:granite',
    'minecraft:dripstone_block',
    'create:ochrum',
    'create:scorchia',
    'create:limestone',
    'kubejs:maroon_dye',
    'kubejs:pine_green_dye',
    'kubejs:chartreuse_dye',
    'kubejs:olive_green_dye',
    'kubejs:turquoise_dye',
    'kubejs:royal_blue_dye',
    'kubejs:sea_green_dye',
    'kubejs:vermilion_dye',
];

function getColorFromLocometalDyes(dyeID) {
    if (dyeID.includes('_dye') === true) {
        return dyeID.split(':')[1].slice(0, -4);
    }

    if (dyeID.includes('_block') === true) {
        return dyeID.split(':')[1].slice(0, -6);
    } else {
        return dyeID.split(':')[1];
    }
}

function getBlockIdFromLocometalTag(color, tag, index) {
    if (index >= 0 && index <= 4) {
        return `${color}_${tag}_locometal`;
    } else if (index >= 5 && index <= 7) {
        return `${color}_${tag.split('_')[0]}_locometal_${tag.split('_')[1]}`;
    } else if (index >= 8 && index <= 15) {
        return `${color}_locometal_${tag}`;
    } else if (index === 16) {
        return `${color}_${tag.split('_')[1]}_locometal_${tag.split('_')[2]}`;
    } else if (index >= 17 && index <= 18) {
        return `${color}_${tag.slice(0, -9)}_locometal_${tag.split('_')[2]}`;
    } else if (index >= 19 && index <= 25) {
        return `${color}_${tag.slice(0, -7)}_locometal_${tag.split('_')[2]}`;
    } else if (index >= 26 && index <= 28) {
        return `${color}_${tag.slice(0, -8)}_locometal`;
    }
    return null;
}

ServerEvents.recipes((event) => {
    // -- MOD NAMESPACE UTILITY FUNCTIONS -- //
    let st = (id) => `statech:railways/${id}`;

    // -- CREATE STEAM AND RAILS REMOVED RECIPES -- //
    const RAILWAYS_DELETED_ITEMS = [
        csr('crafting/empty_paint_pitcher'),
        /^railways:mixing*./,
    ];
    RAILWAYS_DELETED_ITEMS.forEach((id) => event.remove({ id: id }));

    function createRecipe(output, dye, tag) {
        return (
            event
                .shaped(`8x ${output}`, ['BBB', 'BDB', 'BBB'], {
                    B: `#railways:palettes/dye_groups/${tag}`,
                    D: dye,
                })
                .id(st(output.split(':')[1])),
            event
                .shaped(`1x ${output}`, ['BD'], {
                    B: `#railways:palettes/dye_groups/${tag}`,
                    D: dye,
                })
                .id(st(output.split(':')[1]) + '_single')
        );
    }

    LOCOMETAL_VARIANTS_TAGS.forEach((tag, index) => {
        LOCOMETAL_DYES.forEach((dye) => {
            let color = getColorFromLocometalDyes(dye);
            let output = csr(getBlockIdFromLocometalTag(color, tag, index));
            createRecipe(output, dye, tag);
        });
    });
});

ServerEvents.tags('fluid', (event) => {
    // Paint hiding workaround
    event.add('c:hidden_from_recipe_viewers', 'railways:paint');
});
