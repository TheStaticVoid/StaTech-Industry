// -----------------------------------------
// CREATED BY STATIC FOR USE IN
// STATECH INDUSTRY 2
// -----------------------------------------

ItemEvents.modifyTooltips((event) => {
    const SHIFT_LABEL = Text.yellow('Hold SHIFT to view deposit info');

    const ORES_WITH_VEIN = [
        '#c:ores/iron',
        '#c:ores/bauxite',
        '#c:ores/calorite',
        '#c:ores/copper',
        '#c:ores/desh',
        '#c:ores/diamond',
        '#c:ores/emerald',
        '#c:ores/gold',
        '#c:ores/lapis',
        '#c:ores/lead',
        '#c:ores/quartz',
        '#c:ores/nickel',
        '#c:ores/ostrum',
        '#c:ores/platinum',
        '#c:ores/salt',
        '#c:ores/tin',
        '#c:ores/titanium',
        '#c:ores/uranium',
        '#c:ores/zinc',
        'ad_astra:glacio_coal_ore',
        'ad_astra:glacio_ice_shard_ore',
        'ad_astra:glacio_iron_ore',
        'ad_astra:mars_ice_shard_ore',
        'ad_astra:moon_cheese_ore',
        'ad_astra:moon_ice_shard_ore',
        'ad_astra:venus_coal_ore',
        'minecraft:coal_ore',
        'minecraft:deepslate_coal_ore',
        'minecraft:redstone_ore',
        'minecraft:deepslate_redstone_ore',
        'modern_industrialization:cobalt_ore',
    ];
    ORES_WITH_VEIN.forEach((id) => {
        event.modify(id, { shift: false }, (tooltip) =>
            tooltip.add(SHIFT_LABEL)
        );
    });

    const ORES_PART_OF_VEIN = [
        '#c:ores/lignite_coal',
        '#c:ores/iridium',
        '#c:ores/silver',
        '#c:ores/monazite',
        '#c:ores/tungsten',
        '#c:ores/fluorite',
        '#c:ores/ruby',
        '#c:ores/peridot',
        '#c:ores/sapphire',
        '#c:ores/antimony',
        '#c:ores/kernite',
        'ad_astra:glacio_copper_ore',
        'ad_astra:glacio_lapis_ore',
        'ad_astra:mars_diamond_ore',
        'ad_astra:moon_iron_ore',
        'ad_astra:venus_diamond_ore',
        'ad_astra:venus_gold_ore',
        'minecraft:ancient_debris',
    ];

    const NON_MODIFIED_ORES = [
        '#spectrum:ores',
        'spectrum:blackslag_coal_ore',
        'spectrum:blackslag_redstone_ore',
    ];
    NON_MODIFIED_ORES.forEach((id) => {
        event.modify(id, (tooltip) => {
            tooltip.add(Text.red('Does not generate as part of a deposit'));
        });
    });

    // -- ALUMINUM -- //
    createStandardTooltip(
        event,
        '#c:ores/bauxite',
        'Bauxite',
        '-32',
        '48',
        'Overworld',
        '175',
        '1200-1700',
        'Iron (20%)'
    );

    // -- COAL -- //
    const REGULAR_COAL = ['minecraft:coal_ore', 'minecraft:deepslate_coal_ore'];
    REGULAR_COAL.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Coal',
            '0',
            '80',
            'Overworld',
            '100',
            '1500-1800',
            'Lignite Coal (40%)'
        );

        createBonusDepositTooltip(
            event,
            id,
            108,
            256,
            'Mountain',
            '35',
            '800-1000',
            'Lignite Coal (40%)'
        );
    });

    // -- COPPER -- //
    const REGULAR_COPPER = [
        'minecraft:copper_ore',
        'minecraft:deepslate_copper_ore',
    ];
    REGULAR_COPPER.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Copper',
            '-16',
            '108',
            'Overworld',
            '110',
            '1200-1600'
        );
    });

    // -- DIAMOND -- //
    const REGULAR_DIAMOND = [
        'minecraft:diamond_ore',
        'minecraft:deepslate_diamond_ore',
    ];
    REGULAR_DIAMOND.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Diamond',
            '-64',
            '-16',
            'Overworld',
            '250',
            '200-300',
            'Coal (10%), Sapphire (10%), Fluorite (10%)'
        );
        createBonusDepositTooltip(
            event,
            id,
            '-16',
            '16',
            'Taiga',
            '175',
            '200-300',
            'Coal (10%), Sapphire (10%), Fluorite (10%)'
        );
    });

    // -- GLACIO COAL -- //
    const GLACIO_COAL = [
        'ad_astra:glacio_coal_ore',
        'minecraft:deepslate_coal_ore',
    ];
    GLACIO_COAL.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Glacio Coal',
            '-32',
            '128',
            'Glacio',
            '80',
            '1500-1800'
        );
    });

    // -- GLACIO ICE SHARD -- //
    createStandardTooltip(
        event,
        'ad_astra:glacio_ice_shard_ore',
        'Glacio Ice Shard',
        '-64',
        '256',
        'Glacio',
        '100',
        '1600-2000',
        'Glacio Lapis (30%)'
    );

    // -- GLACIO IRON -- //
    createStandardTooltip(
        event,
        'ad_astra:glacio_iron_ore',
        'Glacio Iron',
        '-32',
        '64',
        'Glacio',
        '125',
        '1100-1500',
        'Glacio Copper (40%)'
    );

    // -- EMERALD -- //
    createBiomeSpecificTooltip(
        event,
        '#c:ores/emerald',
        'Emerald',
        '128',
        '256',
        'Overworld',
        'Mountain',
        '60',
        '200-400',
        'Fluorite (10%), Peridot (10%)'
    );

    // -- GOLD -- //
    const REGULAR_GOLD = ['minecraft:gold_ore', 'minecraft:deepslate_gold_ore'];
    REGULAR_GOLD.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Gold',
            '-64',
            '16',
            'Overworld',
            '175',
            '600-800',
            'Silver (30%)'
        );

        createBonusDepositTooltip(
            event,
            id,
            '-64',
            '16',
            'Badlands',
            '25',
            '500-750',
            'Silver (30%)'
        );
    });

    // -- IRON -- //
    const REGULAR_IRON = ['minecraft:iron_ore', 'minecraft:deepslate_iron_ore'];
    REGULAR_IRON.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Iron',
            '16',
            '96',
            'Overworld',
            '125',
            '1100-1500',
            'Nickel (20%)'
        );

        createBonusDepositTooltip(
            event,
            id,
            '108',
            '256',
            'Mountain',
            '25',
            '900-1300',
            'Nickel (20%)'
        );
    });

    // -- LAPIS -- //
    const REGULAR_LAPIS = [
        'minecraft:lapis_ore',
        'minecraft:deepslate_lapis_ore',
    ];
    REGULAR_LAPIS.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Lapis',
            '-64',
            '8',
            'Overworld',
            '200',
            '400-600',
            'Ruby (10%), Sapphire (10%), Perdiot (10%), Fluorite (10%)'
        );

        createBonusDepositTooltip(
            event,
            id,
            '-16',
            '16',
            'Taiga',
            '100',
            '400-600',
            'Ruby (10%), Sapphire (10%), Perdiot (10%), Fluorite (10%)'
        );
    });

    // -- LEAD -- //
    createStandardTooltip(
        event,
        '#c:ores/lead',
        'Lead',
        '16',
        '64',
        'Overworld',
        '150',
        '1300-1500',
        'Silver (30%)'
    );

    // -- MARS COBALT -- //
    createStandardTooltip(
        event,
        'modern_industrialization:cobalt_ore',
        'Mars Cobalt',
        '-32',
        '116',
        'Mars',
        '125',
        '600-800',
        'Mars Iron (30%)'
    );

    // -- MARS ICE SHARD -- //
    createStandardTooltip(
        event,
        'ad_astra:mars_ice_shard_ore',
        'Mars Ice Shard',
        '-32',
        '164',
        'Mars',
        '100',
        '1200-1700'
    );

    // -- MARS OSTRUM -- //
    createStandardTooltip(
        event,
        'ad_astra:mars_ostrum_ore',
        'Mars Ostrum',
        '-64',
        '64',
        'Mars',
        '150',
        '200-600',
        'Mars Cobalt (20%), Mars Diamond (10%)'
    );

    // -- MERCURY IRON -- //
    createStandardTooltip(
        event,
        'ad_astra:mercury_iron_ore',
        'Mercury Iron',
        '-32',
        '64',
        'Mercury',
        '125',
        '1100-1500'
    );

    // -- MOON CHEESE -- //
    createStandardTooltip(
        event,
        'ad_astra:moon_cheese_ore',
        'Moon Cheese',
        '-64',
        '164',
        'Moon',
        '100',
        '600-1200'
    );

    // -- MOON DESH -- //
    createStandardTooltip(
        event,
        'ad_astra:moon_desh_ore',
        'Moon Desh',
        '-64',
        '128',
        'Moon',
        '150',
        '200-800',
        'Moon Iron (20%)'
    );

    // -- MOON ICE SHARD -- //
    createStandardTooltip(
        event,
        'ad_astra:moon_ice_shard_ore',
        'Moon Ice Shard',
        '-64',
        '256',
        'Moon',
        '100',
        '1000-1600'
    );

    // -- NETHER GOLD -- //
    createStandardTooltip(
        event,
        'minecraft:nether_gold_ore',
        'Nether Gold',
        '8',
        '118',
        'Nether',
        '100',
        '500-1000',
        'Glowstone (5%), Ancient Debris (1%)'
    );

    // -- NETHER QUARTZ -- //
    createStandardTooltip(
        event,
        'minecraft:nether_quartz_ore',
        'Nether Quartz',
        '8',
        '118',
        'Nether',
        '100',
        '700-1400',
        'Glowstone (5%), Ancient Debris (1%)'
    );

    // -- NICKEL -- //
    createStandardTooltip(
        event,
        '#c:ores/nickel',
        'Nickel',
        '-64',
        '64',
        'Overworld',
        '200',
        '800-1100',
        'Iron (30%)'
    );

    // -- PLATINUM -- //
    createStandardTooltip(
        event,
        '#c:ores/platinum',
        'Platinum',
        '-64',
        '0',
        'Overworld',
        '500',
        '150-250',
        'Iridium (10%), Monazite (20%)'
    );

    // -- QUARTZ -- //
    const REGULAR_QUARTZ = [
        'modern_industrialization:quartz_ore',
        'modern_industrialization:deepslate_quartz_ore',
    ];
    REGULAR_QUARTZ.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Quartz',
            '-32',
            '32',
            'Overworld',
            '150',
            '800-1000',
            'Antimony (30%), Kernite (10%)'
        );
    });

    // -- REDSTONE -- //
    const REGULAR_REDSTONE = [
        'minecraft:redstone_ore',
        'minecraft:deepslate_redstone_ore',
    ];
    REGULAR_REDSTONE.forEach((id) => {
        createStandardTooltip(
            event,
            id,
            'Redstone',
            '-64',
            '16',
            'Overworld',
            '150',
            '700-1000',
            'Ruby (10%)'
        );
    });

    // -- SALT -- //
    createBiomeSpecificTooltip(
        event,
        '#c:ores/salt',
        'Salt',
        '16',
        '96',
        'Overworld',
        'Ocean',
        '200',
        '900-1200'
    );

    // -- TIN -- //
    createStandardTooltip(
        event,
        '#c:ores/tin',
        'Tin',
        '0',
        '108',
        'Overworld',
        '150',
        '900-1400'
    );

    // -- TITANIUM -- //
    createStandardTooltip(
        event,
        '#c:ores/titanium',
        'Titanium',
        '-64',
        '-16',
        'Overworld',
        '500',
        '300-500',
        'Tungsten (30%), Monazite (10%)'
    );

    // -- URANIUM -- //
    createStandardTooltip(
        event,
        '#c:ores/uranium',
        'Uranium',
        '-64',
        '0',
        'Overworld',
        '625',
        '250-500',
        'Iridium (10%)'
    );

    // -- VENUS CALORITE -- //
    createStandardTooltip(
        event,
        'ad_astra:venus_calorite_ore',
        'Venus Calorite',
        '-64',
        '128',
        'Venus',
        '150',
        '200-800',
        'Venus Gold (30%)'
    );

    // -- VENUS COAL -- //
    createStandardTooltip(
        event,
        'ad_astra:venus_coal_ore',
        'Venus Coal',
        '-64',
        '256',
        'Venus',
        '100',
        '600-1000',
        'Venus Diamond (20%)'
    );

    // -- ZINC -- //
    createStandardTooltip(
        event,
        '#c:ores/zinc',
        'Zinc',
        '0',
        '64',
        'Overworld',
        '200',
        '800-1100',
        'Iron (10%)'
    );

    /*
        Ores that are only part of a deposit. I'm not concrete on this solution, but it should be intuitive enough
    */
    // -- ANCIENT DEBRIS -- //
    createPartOfTooltip(event, 'minecraft:ancient_debris', 'Ancient Debris', [
        'Nether Quartz',
        'Nether Gold',
    ]);

    // -- ANTIMONY -- //
    createPartOfTooltip(event, '#c:ores/antimony', 'Antimony', ['Quartz']);

    // -- FLUORITE -- //
    createPartOfTooltip(event, '#c:ores/fluorite', 'Fluorite', [
        'Diamond',
        'Lapis',
    ]);

    // -- GLACIO COPPER -- //
    createPartOfTooltip(event, 'ad_astra:glacio_copper_ore', 'Glacio Copper', [
        'Glacio Iron',
    ]);

    // -- GLACIO LAPIS -- //
    createPartOfTooltip(event, 'ad_astra:glacio_lapis_ore', 'Glacio Lapis', [
        'Glacio Ice Shard',
    ]);

    // -- IRIDIUM -- //
    createPartOfTooltip(event, '#c:ores/iridium', 'Iridium', [
        'Platinum',
        'Uranium',
    ]);

    // -- KERNITE -- //
    createPartOfTooltip(event, '#c:ores/kernite', 'Kernite', ['Quartz']);

    // -- LIGNITE COAL -- //
    createPartOfTooltip(event, '#c:ores/lignite_coal', 'Lignite Coal', [
        'Coal',
    ]);

    // -- MARS DIAMOND -- //
    createPartOfTooltip(event, 'ad_astra:mars_diamond_ore', 'Mars Diamond', [
        'Mars Ostrum',
    ]);

    // -- MARS IRON -- //
    createPartOfTooltip(event, 'ad_astra:mars_iron_ore', 'Mars Iron', [
        'Mars Cobalt',
    ]);

    // -- MOON IRON -- //
    createPartOfTooltip(event, 'ad_astra:moon_iron_ore', 'Moon Iron', [
        'Moon Desh',
    ]);

    // -- MONAZITE -- //
    createPartOfTooltip(event, '#c:ores/monazite', 'Monazite', [
        'Platinum',
        'Titanium',
    ]);

    // -- PERIDOT -- //
    createPartOfTooltip(event, '#c:ores/peridot', 'Peridot', [
        'Emerald',
        'Lapis',
    ]);

    // -- RUBY -- //
    createPartOfTooltip(event, '#c:ores/ruby', 'Ruby', ['Redstone', 'Lapis']);

    // -- SAPPHIRE -- //
    createPartOfTooltip(event, '#c:ores/sapphire', 'Sapphire', [
        'Diamond',
        'Lapis',
    ]);

    // -- SILVER -- //
    createPartOfTooltip(event, '#c:ores/silver', 'Silver', ['Gold', 'Lead']);

    // -- TUNGSTEN -- //
    createPartOfTooltip(event, '#c:ores/tungsten', 'Tungsten', ['Titanium']);

    // -- VENUS DIAMOND -- //
    createPartOfTooltip(event, 'ad_astra:venus_diamond_ore', 'Venus Diamond', [
        'Venus Coal',
    ]);

    // -- VENUS GOLD -- //
    createPartOfTooltip(event, 'ad_astra:venus_gold_ore', 'Venus Gold', [
        'Venus Calorite',
    ]);
});

let createStandardTooltip = (
    event,
    item,
    name,
    minY,
    maxY,
    dimension,
    weight,
    size,
    other_ores
) => {
    event.modify(item, { shift: true }, (tooltip) => {
        // Line 1
        tooltip.add(
            Text.join([
                Text.red('== '),
                Text.gold(name),
                Text.yellow(' Deposit Info '),
                Text.red('=='),
            ]).bold()
        );

        // Line 2 (blank)
        // tooltip.add(Text.literal(''));

        // Line 3
        tooltip.add(
            Text.join([Text.aqua('Dimension: '), Text.green(dimension)])
        );

        // Line 4
        tooltip.add(
            Text.join([
                Text.aqua('Rarity: '),
                Text.green('1 in '),
                Text.green(weight),
                Text.green(' chunks'),
            ])
        );

        // Line 5
        tooltip.add(
            Text.join([
                Text.aqua('Y-Levels: '),
                Text.green(minY),
                Text.green(' -> '),
                Text.green(maxY),
            ])
        );

        // Line 6
        tooltip.add(
            Text.join([
                Text.aqua('Size: '),
                Text.green(size),
                Text.green(' blocks'),
            ])
        );

        // Line 7
        if (other_ores) {
            tooltip.add(
                Text.join([
                    Text.aqua('Other ores in deposit: '),
                    Text.green(other_ores),
                ])
            );
        }
    });
};

let createBonusDepositTooltip = (
    event,
    item,
    minY,
    maxY,
    biome,
    weight,
    size,
    other_ores
) => {
    event.modify(item, { shift: true }, (tooltip) => {
        // Separating line
        tooltip.add(Text.yellow('--------------'));

        // Line 1
        tooltip.add(
            Text.join([
                Text.aqua('Special deposits found in: '),
                Text.green(biome),
                Text.green(' biomes'),
            ])
        );

        // Line 2
        tooltip.add(
            Text.join([
                Text.aqua('Rarity: '),
                Text.green('1 in '),
                Text.green(weight),
                Text.green(' chunks'),
            ])
        );

        // Line 3
        tooltip.add(
            Text.join([
                Text.aqua('Y-Level: '),
                Text.green(minY),
                Text.green(' -> '),
                Text.green(maxY),
            ])
        );

        // Line 4
        tooltip.add(
            Text.join([
                Text.aqua('Size: '),
                Text.green(size),
                Text.green(' blocks'),
            ])
        );

        // Line 5
        if (other_ores) {
            tooltip.add(
                Text.join([
                    Text.aqua('Other ores in deposit: '),
                    Text.green(other_ores),
                ])
            );
        }
    });
};

let createBiomeSpecificTooltip = (
    event,
    item,
    name,
    minY,
    maxY,
    dimension,
    biome,
    weight,
    size,
    other_ores
) => {
    event.modify(item, { shift: true }, (tooltip) => {
        // Line 1
        tooltip.add(
            Text.join([
                Text.red('== '),
                Text.gold(name),
                Text.yellow(' Deposit Info '),
                Text.red('=='),
            ]).bold()
        );

        // Line 2 (blank)
        // tooltip.add(Text.literal(''));

        // Line 3
        tooltip.add(
            Text.join([Text.aqua('Dimension: '), Text.green(dimension)])
        );

        // Line 4
        tooltip.add(Text.join([Text.aqua('Biome: '), Text.green(biome)]));

        // Line 5
        tooltip.add(
            Text.join([
                Text.aqua('Rarity: '),
                Text.green('1 in '),
                Text.green(weight),
                Text.green(' chunks'),
            ])
        );

        // Line 6
        tooltip.add(
            Text.join([
                Text.aqua('Y-Levels: '),
                Text.green(minY),
                Text.green(' -> '),
                Text.green(maxY),
            ])
        );

        // Line 7
        tooltip.add(
            Text.join([
                Text.aqua('Size: '),
                Text.green(size),
                Text.green(' blocks'),
            ])
        );

        // Line 8
        if (other_ores) {
            tooltip.add(
                Text.join([
                    Text.aqua('Other ores in deposit: '),
                    Text.green(other_ores),
                ])
            );
        }
    });
};

let createPartOfTooltip = (event, item, item_name, deposits) => {
    event.modify(item, (tooltip) => {
        // Line 1
        tooltip.add(Text.yellow('Found in these deposits:'));

        // Iterate for each deposit
        deposits.forEach((name) => {
            tooltip.add(Text.join([Text.yellow('- '), Text.yellow(name)]));
        });
    });
};
