// -----------------------------------------
// CREATED BY STATIC FOR USE IN
// STATECH INDUSTRY 2
// -----------------------------------------

MIMaterialEvents.addMaterials((event) => {
    event.createMaterial('Cobalt', 'cobalt', 0x0100b0, (builder) => {
        builder
            .materialSet('shiny')
            .addParts(
                'tiny_dust',
                'dust',
                'hot_ingot',
                'ingot',
                'nugget',
                'plate',
                'curved_plate',
                'rod',
                'ring',
                'bolt',
                'gear',
                'drill',
                'drill_head',
                'blade',
                'rotor'
            )
            .ore({
                generate: false,
                ore_set: 'diamond',
            })
            .block('iron')
            .rawMetal('copper', true)
            .rawMetal('iron', false)
            .defaultRecipes();
    });

    event.createMaterial(
        'Enriched Netherite',
        'enriched_netherite',
        0x31292a,
        (builder) => {
            builder
                .hardness('very_hard')
                .materialSet('shiny')
                .addParts(
                    'ingot',
                    'hot_ingot',
                    'nugget',
                    'dust',
                    'tiny_dust',
                    'rod',
                    'gear',
                    'ring',
                    'plate',
                    'bolt'
                )
                .block('copper')
                .defaultRecipes();
        }
    );

    event.createMaterial('Desh', 'desh', 0xc77142, (builder) => {
        builder
            .materialSet('shiny')
            .hardness('average')
            .addParts(
                'hot_ingot',
                'rod',
                'gear',
                'ring',
                'bolt',
                'curved_plate',
                'drill',
                'drill_head',
                'dust'
            )
            .addExternalPart('ingot', ad('desh_ingot'))
            .addExternalPart('block', ad('desh_block'))
            .addExternalPart('plate', ad('desh_plate'))
            .machineCasing(12.0)
            .pipeCasing(12.0)
            .defaultRecipes();
    });

    event.createMaterial('Ostrum', 'ostrum', 0x925e64, (builder) => {
        builder
            .materialSet('metallic')
            .hardness('average')
            .addParts(
                'hot_ingot',
                'rod',
                'gear',
                'ring',
                'bolt',
                'curved_plate',
                'drill',
                'drill_head',
                'dust'
            )
            .addExternalPart('ingot', ad('ostrum_ingot'))
            .addExternalPart('block', ad('ostrum_block'))
            .addExternalPart('plate', ad('ostrum_plate'))
            .machineCasing(12.0)
            .pipeCasing(12.0)
            .defaultRecipes();
    });

    event.createMaterial(
        'Tungstensteel',
        'tungstensteel',
        0x677680,
        (builder) => {
            builder
                .hardness('very_hard')
                .addParts(
                    'plate',
                    'hot_ingot',
                    'ingot',
                    'rod',
                    'gear',
                    'ring',
                    'coil',
                    'bolt',
                    'large_plate',
                    'curved_plate',
                    'wire'
                )
                .barrel('Tungstensteel Barrel', 'tungstensteel_barrel', 32768)
                .tank('Tungstensteel Tank', 'tungstensteel_tank', 2048)
                .cable('ev')
                .block('iron')
                .machineCasing(12.0)
                .pipeCasing(12.0)
                .defaultRecipes();
        }
    );

    event.createMaterial('Calorite', 'calorite', 0xb83145, (builder) => {
        builder
            .materialSet('shiny')
            .hardness('hard')
            .addParts(
                'hot_ingot',
                'rod',
                'gear',
                'ring',
                'blade',
                'bolt',
                'curved_plate',
                'dust',
                'rod_magnetic'
            )
            .machineCasing(12.0)
            .pipeCasing(12.0)
            .addExternalPart('ingot', ad('calorite_ingot'))
            .addExternalPart('block', ad('calorite_block'))
            .addExternalPart('plate', ad('calorite_plate'))
            .defaultRecipes();
    });

    event.createMaterial('Zinc', 'zinc', 0xb9e9c1, (builder) => {
        builder
            .hardness('soft')
            .addParts(
                'rod',
                'ring',
                'gear',
                'curved_plate',
                'plate',
                'bolt',
                'drill_head',
                'drill',
                'tiny_dust',
                'dust'
            )
            .defaultRecipes()
            .addExternalPart('ingot', 'create:zinc_ingot');
    });

    event.createMaterial('Clay', 'clay', 0xa3acc7, (builder) => {
        builder
            .hardness('soft')
            .addParts('dust', 'tiny_dust')
            .addExternalPart('ingot', 'minecraft:clay_ball')
            .defaultRecipes();
    });

    event.createMaterial('Stone', 'stone', 0x767676, (builder) => {
        builder.hardness('hard').addParts('dust', 'tiny_dust');
    });

    event.createMaterial('Dark Ashes', 'dark_ashes', 0x292828, (builder) => {
        builder.hardness('hard').addParts('dust', 'tiny_dust');
    });

    event.createMaterial('Calcite', 'calcite', 0xefedf0, (builder) => {
        builder.hardness('average').addParts('dust');
    });

    event.createMaterial('Tuff', 'tuff', 0x8a8774, (builder) => {
        builder.hardness('average').addParts('dust');
    });

    event.createMaterial('Fluorite', 'fluorite', 0xe4ed9b, (builder) => {
        builder
            .hardness('average')
            .addParts('dust', 'tiny_dust')
            .ore({
                generate: true,
                ore_set: 'nether_gold',
                vein_size: 4,
                veins_per_chunk: 5,
                max_y: 90,
            })
            .rawMetal('copper', true)
            .rawMetal('iridium', false)
            .defaultRecipes();
    });

    event.createMaterial(
        'Polytetrafluoroethylene (PTFE)',
        'polytetrafluoroethylene',
        0x364768,
        (builder) => {
            builder
                .hardness('soft')
                .addParts(
                    'ingot',
                    'nugget',
                    'dust',
                    'tiny_dust',
                    'plate',
                    'curved_plate',
                    'gear',
                    'ring',
                    'rod',
                    'bolt'
                )
                .specialCasing(
                    'Chemically Inert PTFE Casing',
                    'chemically_inert_ptfe_casing',
                    8.0
                )
                .pipeCasing(8.0)
                .block('iron')
                .defaultRecipes();
        }
    );

    event.createMaterial(
        'Acrylonitrile Butadiene Styrene (ABS)',
        'acrylonitrile_butadiene_styrene',
        0xfcefd6,
        (builder) => {
            builder
                .hardness('soft')
                .addParts('ingot', 'dust', 'plate', 'curved_plate')
                .block('iron')
                .defaultRecipes();
        }
    );

    event.createMaterial('Enderium', 'enderium', 0x105e51, (builder) => {
        builder
            .hardness('hard')
            .addParts(
                'ingot',
                'nugget',
                'hot_ingot',
                'plate',
                'gear',
                'ring',
                'rod',
                'bolt',
                'wire'
            )
            .block('iron')
            .cable('hv')
            .machineCasing(12.0)
            .defaultRecipes();
    });

    event.createMaterial('Ice Shard', 'ice_shard', 0x62bbf7, (builder) => {
        builder.hardness('hard').addParts('dust', 'tiny_dust').defaultRecipes();
    });

    event.createMaterial('Entro', 'entro', 0x3ed19b, (builder) => {
        builder
            .hardness('average')
            .materialSet('shiny')
            .addParts('plate')
            .addExternalPart('ingot', 'extendedae:entro_ingot')
            .defaultRecipes();
    });

    event.createMaterial('Sky Bronze', 'sky_bronze', 0xa47b48, (builder) => {
        builder
            .hardness('hard')
            .addParts('plate')
            .addExternalPart('ingot', 'megacells:sky_bronze_ingot')
            .addExternalPart('block', 'megacells:sky_bronze_block')
            .defaultRecipes();
    });

    event.createMaterial('Sky Steel', 'sky_steel', 0x262726, (builder) => {
        builder
            .hardness('hard')
            .addParts('plate')
            .addExternalPart('ingot', 'megacells:sky_steel_ingot')
            .addExternalPart('block', 'megacells:sky_steel_block')
            .defaultRecipes();
    });

    event.createMaterial('Sapphire', 'sapphire', 0x4873f2, (builder) => {
        builder
            .hardness('hard')
            .materialSet('shiny')
            .addParts('dust', 'crushed_dust', 'gem')
            .ore({
                generate: true,
                ore_set: 'diamond',
                vein_size: 3,
                veins_per_chunk: 4,
                max_y: 24,
                min_xp: 15,
                max_xp: 20,
            })
            .setMainPart('gem')
            .defaultRecipes();
    });

    event.createMaterial('Peridot', 'peridot', 0x59f261, (builder) => {
        builder
            .hardness('hard')
            .materialSet('shiny')
            .addParts('dust', 'crushed_dust', 'gem')
            .ore({
                generate: true,
                ore_set: 'diamond',
                vein_size: 3,
                veins_per_chunk: 4,
                max_y: 24,
                min_xp: 15,
                max_xp: 20,
            })
            .setMainPart('gem')
            .defaultRecipes();
    });

    event.createMaterial(
        'Boron Trioxide',
        'boron_trioxide',
        0x878376,
        (builder) => {
            builder
                .hardness('hard')
                .materialSet('shiny')
                .addParts('dust', 'tiny_dust')
                .defaultRecipes();
        }
    );

    event.createMaterial(
        'Kernite',
        'kernite',
        0xc2d7e8, // Ore for boron
        (builder) => {
            builder
                .hardness('hard')
                .addParts('dust', 'tiny_dust', 'crushed_dust')
                .ore({
                    generate: false,
                    ore_set: 'iron',
                })
                .rawMetal('iron', true)
                .rawMetal('copper', false)
                .defaultRecipes();
        }
    );

    event.createMaterial(
        'Lithium Hydride',
        'lithium_hydride',
        0x00034a,
        (builder) => {
            builder
                .hardness('average')
                .materialSet('dull')
                .addParts('dust', 'tiny_dust')
                .defaultRecipes();
        }
    );

    event.createMaterial(
        'Lithium Tetrafluoroborate',
        'lithium_tetrafluoroborate',
        0x9cc777,
        (builder) => {
            builder
                .hardness('average')
                .materialSet('dull')
                .addParts('dust', 'tiny_dust')
                .defaultRecipes();
        }
    );

    event.createMaterial(
        'Lithium Fluoride',
        'lithium_fluoride',
        0xcccccc,
        (builder) => {
            builder
                .hardness('average')
                .materialSet('shiny')
                .addParts('dust', 'tiny_dust')
                .defaultRecipes();
        }
    );

    event.createMaterial('Netherite', 'netherite', 0x4c484c, (builder) => {
        builder
            .hardness('very_hard')
            .materialSet('dull')
            .addExternalPart('ingot', mc('netherite_ingot'))
            .addExternalPart('nugget', cd('netherite_nugget'))
            .addExternalPart('block', mc('netherite_block'))
            .addExternalPart('dust', ei('netherite_dust'))
            .defaultRecipes();
    });
});

MIMaterialEvents.modifyMaterial('beryllium', (event) => {
    event.builder.addParts('hot_ingot');
});

MIMaterialEvents.modifyMaterial('iridium', (event) => {
    event.builder
        .addParts('hot_ingot')
        .ore({ generate: false, ore_set: 'diamond' }, 'minecraft:deepslate');
});

MIMaterialEvents.modifyMaterial('gold', (event) => {
    event.builder.addParts('wire').cable('mv');
});
MIMaterialEvents.modifyMaterial('ruby', (event) => {
    event.builder
        .hardness('hard')
        .materialSet('shiny')
        .addParts('crushed_dust', 'gem')
        .ore({
            generate: true,
            ore_set: 'diamond',
            vein_size: 3,
            veins_per_chunk: 4,
            max_y: 24,
            min_xp: 15,
            max_xp: 20,
        })
        .setMainPart('gem');
});

MIMaterialEvents.modifyMaterial('electrum', (event) => {
    event.builder.addParts('rod');
});

MIMaterialEvents.modifyMaterial('iron', (event) => {
    event.builder.addParts('wire');
});

MIMaterialEvents.modifyMaterial('silver', (event) => {
    event.builder.ore({
        generate: false,
        ore_set: 'gold',
        vein_size: 3,
        veins_per_chunk: 4,
        max_y: 24,
        min_xp: 0,
        max_xp: 0,
    });
});

MIMaterialEvents.modifyMaterial('quartz', (event) => {
    event.builder.ore(
        { generate: false, ore_set: 'quartz', min_xp: 2, max_xp: 5 },
        'minecraft:deepslate'
    );
});

MIMaterialEvents.modifyMaterial('platinum', (event) => {
    event.builder.ore(
        { generate: false, ore_set: 'gold' },
        'minecraft:deepslate'
    );
});

MIMaterialEvents.modifyMaterial('titanium', (event) => {
    event.builder.ore(
        { generate: false, ore_set: 'copper' },
        'minecraft:deepslate'
    );
});
