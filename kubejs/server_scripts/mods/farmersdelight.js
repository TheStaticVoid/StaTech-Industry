// -----------------------------------------
// CREATED BY STATIC FOR USE IN
// STATECH INDUSTRY 2
// -----------------------------------------

ServerEvents.recipes((event) => {
    // -- MOD NAMESPACE UTILITY FUNCTIONS -- //
    let st = (id) => `statech:farmersdelight/${id}`;

    // -- FARMER'S DELIGHT REMOVED REICPES -- //
    const FARMERSDELIGHT_REMOVED_RECIPES = [
        fd('wheat_dough_from_water'),
        fd('wheat_dough_from_eggs'),
        fd('/crafting/wheat_dough_from_water'),
        fd('paper_from_tree_bark'),
        fd('wheat_dough_from_egg'),
        fd('bread_from_smelting'),
        fd('bread_from_blasting'),
        ei('/canning_machine/generated/canned_food/farmersdelight/wheat_dough'),
        bc('pizza'),
        bc('pizza_from_slices'),
        bc('cutting/pizza'),
        ei(
            '/canning_machine/generated/canned_food/brewinandchewin/pizza_slice'
        ),
        ei('/canning_machine/generated/canned_food/rusticdelight/syrup'),
        'culturalrecipes:smelting/smoked_eggplant',
        'culturalrecipes:smelting/cooked_calamari',
        'culturalrecipes:smelting/cooked_calamari_from_campfire',
        'culturalrecipes:smelting/cooked_calamari_from_smoking',
        'culturalrecipes:smelting/cooked_squid',
        'culturalrecipes:smelting/cooked_squid_from_campfire',
        'culturalrecipes:smelting/cooked_squid_from_smoking',
        'culturalrecipes:smelting/cooked_glowsquid',
        'culturalrecipes:smelting/cooked_glowsquid_from_campfire',
        'culturalrecipes:smelting/cooked_glowsquid_from_smoking',
        'culturalrecipes:cutting/cut_eggplant',
        'culturalrecipes:cutting/raw_calamari',
        'culturalrecipes:cutting/raw_calamari_from_glowsquid',
        'culturalrecipes:calamari_roll',
        rd('paper_from_cotton_boll'),
        rd('cooking/syrup'),
        rd('sugar_from_syrup'),
        dc('cooking_fallback/brewinandchewin/cooking/cheesy_pasta'),
        dc('cooking_fallback/rusticdelight/cooking/bell_pepper_pasta'),
        dc('cooking_fallback/nomansland/food/pasta_with_pesto'),
    ];
    FARMERSDELIGHT_REMOVED_RECIPES.forEach((id) => event.remove({ id: id }));

    // ----------------------- //
    // --- SHAPED CRAFTING --- //
    // ----------------------- //

    // -- CANVAS FROM FLAX -- //
    event
        .shaped(fd('canvas'), ['FF ', 'FF '], {
            F: su('flax'),
        })
        .id(st('canvas_from_flax'));

    // -------------------------- //
    // --- SHAPELESS CRAFTING --- //
    // -------------------------- //

    // -- SUGAR FROM MAPLE SYRUP -- //
    event
        .shapeless(Item.of(mc('sugar'), 3), [nm('maple_syrup_bottle')])
        .id(st('sugar_from_syrup'));

    // -- BASKET OF POUTINE -- //
    event
        .shapeless(Item.of(kj('poutine_basket'), 2), [
            mc('paper'),
            kj('fries'),
            kj('gravy_bucket'),
            '#brewinandchewin:foods/cheese_wedge',
        ])
        .id(st('poutine_basket'));

    // ------------------- //
    // ----- COOKING ----- //
    // ------------------- //

    // -- FRENCH FRIES -- //
    cooking(
        event,
        st('french_fries'),
        1.0,
        null,
        null,
        [
            {
                item: rd('cooking_oil'),
            },
            {
                item: rd('potato_slices'),
            },
        ],
        { count: 1, id: kj('fries') }
    );

    // -- BERYLLIUM-DUSTED DONUTS -- //
    cooking(
        event,
        st('beryllium_dusted_donuts'),
        1.0,
        null,
        { count: 2, id: mc('paper') },
        [
            {
                item: rd('cooking_oil'),
            },
            {
                tag: 'c:foods/dough',
            },
            {
                item: mc('sugar'),
            },
            {
                item: mi('beryllium_tiny_dust'),
            },
            {
                item: mi('beryllium_tiny_dust'),
            },
        ],
        { count: 2, id: kj('beryllium_dusted_donuts') }
    );

    // -- GRAVY BUCKET -- //
    cooking(
        event,
        st('gravy_bucket'),
        1.0,
        null,
        { count: 1, id: mc('bucket') },
        [
            {
                item: rd('cooking_oil'),
            },
            {
                item: cr('wheat_flour'),
            },
            {
                item: fd('chicken_soup'),
            },
            {
                item: fd('minced_beef'),
            },
        ],
        { count: 1, id: kj('gravy_bucket') }
    );

    // ------------------- //
    // ----- CUTTING ----- //
    // ------------------- //

    // -- EGGPLANT CUTTING FIX -- //
    cutting(
        event,
        st('eggplant_cutting'),
        [{ item: cud('eggplant') }],
        [{ item: { count: 2, id: cud('cut_eggplant') } }],
        [
            { type: fd('item_ability'), action: 'knife_dig' },
            { tag: 'c:tools/knife' },
        ]
    );

    // --------------------- //
    // -- CUTTING MACHINE -- //
    // --------------------- //

    const cutList = [
        [100, fd('cabbage'), fd('cabbage_leaf')],
        [100, mc('potato'), rd('potato_slices')],
        [200, mc('chicken'), fd('chicken_cuts')],
        [200, mc('cooked_chicken'), fd('cooked_chicken_cuts')],
        [200, mc('beef'), fd('minced_beef')],
        [200, mc('porkchop'), fd('bacon')],
        [200, mc('cod'), fd('cod_slice')],
        [200, mc('cooked_cod'), fd('cooked_cod_slice')],
        [200, mc('salmon'), fd('salmon_slice')],
        [200, mc('cooked_salmon'), fd('cooked_salmon_slice')],
        [200, mc('mutton'), fd('mutton_chops')],
        [200, mc('cooked_mutton'), fd('cooked_mutton_chops')],
        [200, rd('calamari'), rd('calamari_slice')],
        [200, rd('cooked_calamari'), rd('cooked_calamari_slice')],
        [100, cud('cucumber'), cud('cut_cucumber')],
        [100, cud('pickle'), cud('cut_pickle')],
        [100, cud('eggplant'), cud('cut_eggplant')],
    ];

    cutList.forEach((INPUTS) => {
        let id = st(`cutting_machine/${INPUTS[2].split(':')[1]}`);
        cuttingMachine(
            event,
            id,
            2,
            INPUTS[0],
            [{ amount: 1, item: INPUTS[1] }],
            [{ amount: 2, item: INPUTS[2] }]
        );
    });

    const DYE_COLORS = [
        'white',
        'orange',
        'yellow',
        'pink',
        'purple',
        'blue',
        'green',
        'red',
        'black',
    ];

    DYE_COLORS.forEach((COLORS) => {
        cuttingMachine(
            event,
            st(`cutting_machine/bell_pepper_slice_${COLORS}`),
            2,
            100,
            [{ amount: 1, item: rd(`bell_pepper_${COLORS}`) }],
            [{ amount: 2, item: rd(`bell_pepper_slice_${COLORS}`) }]
        );

        cuttingMachine(
            event,
            st(`cutting_machine/roasted_bell_pepper_slice_${COLORS}`),
            2,
            100,
            [{ amount: 1, item: rd(`roasted_bell_pepper_${COLORS}`) }],
            [{ amount: 2, item: rd(`roasted_bell_pepper_slice_${COLORS}`) }]
        );
    });

    // -- MINCED BEEF ALT -- //
    cuttingMachine(
        event,
        st('cutting_machine/minced_beef_alt'),
        2,
        200,
        [{ amount: 1, item: nm('raw_horse') }],
        [{ amount: 3, item: fd('minced_beef') }]
    );

    // -- PUMPKIN SLICE -- //
    cuttingMachine(
        event,
        st('cutting_machine/pumpkin_slice'),
        2,
        100,
        [{ amount: 1, item: mc('pumpkin') }],
        [{ amount: 4, item: fd('pumpkin_slice') }]
    );

    // -- RAW PASTA -- //
    cuttingMachine(
        event,
        st('cutting_machine/raw_pasta'),
        2,
        100,
        [{ amount: 1, tag: 'c:foods/dough' }],
        [{ amount: 1, item: fd('raw_pasta') }]
    );

    // -- FLAXEN CHEESE WEDGES -- //
    cuttingMachine(
        event,
        st('cutting_machine/flaxen_cheese_wedges'),
        2,
        200,
        [{ amount: 1, item: bc('flaxen_cheese_wheel') }],
        [{ amount: 4, item: bc('flaxen_cheese_wedge') }]
    );

    // -- SCARLET CHEESE WEDGES -- //
    cuttingMachine(
        event,
        st('cutting_machine/scarlet_cheese_wedges'),
        2,
        200,
        [{ amount: 1, item: bc('scarlet_cheese_wheel') }],
        [{ amount: 4, item: bc('scarlet_cheese_wedge') }]
    );

    // --------------- //
    // -- DEPLOYING -- //
    // --------------- //

    // -- FRENCH FRIES -- //
    deploying(
        event,
        st('deploying/french_fries'),
        false,
        [
            {
                item: rd('potato_slices'),
            },
            {
                item: rd('cooking_oil'),
            },
        ],
        [
            {
                id: kj('fries'),
            },
        ]
    );

    // ------------------- //
    // -- CREATE MIXING -- //
    // ------------------- //

    // -- COOKING OIL -- //
    mixing(
        event,
        st('mixing/cooking_oil'),
        'heated',
        [
            {
                tag: rd('cooking_oil_ingredients'),
            },
            {
                tag: rd('cooking_oil_ingredients'),
            },
            {
                tag: rd('cooking_oil_ingredients'),
            },
            {
                tag: rd('cooking_oil_ingredients'),
            },
            {
                tag: rd('cooking_oil_ingredients'),
            },
            {
                tag: rd('cooking_oil_ingredients'),
            },
        ],
        [
            {
                amount: 500,
                id: kj('cooking_oil'),
            },
        ]
    );

    // -- GRAVY -- //
    mixing(
        event,
        st('mixing/gravy'),
        'heated',
        [
            {
                type: 'neoforge:single',
                amount: 250,
                fluid: kj('cooking_oil'),
            },
            {
                item: cr('wheat_flour'),
            },
            { item: fd('minced_beef') },
            {
                type: 'neoforge:single',
                amount: 333,
                fluid: dc('chicken_soup'),
            },
        ],
        [
            {
                amount: 1000,
                id: kj('gravy'),
            },
        ]
    );

    // -- BASKET OF POUTINE -- //
    mixing(
        event,
        st('mixing/poutine_basket'),
        null,
        [
            {
                item: mc('paper'),
            },
            {
                item: kj('fries'),
            },
            {
                tag: bc('foods/cheese_wedge'),
            },
            {
                type: 'neoforge:single',
                amount: 1000,
                fluid: kj('gravy'),
            },
        ],
        [
            {
                count: 2,
                id: kj('poutine_basket'),
            },
        ]
    );

    // ------------------------ //
    // -- SEQUENCED ASSEMBLY -- //
    // ------------------------ //

    // -- BELL PEPPER PASTA -- //
    sequencedAssembly(
        event,
        st('sequenced_assembly/bell_pepper_pasta'),
        {
            item: dc('incomplete_pasta_dish'),
        },
        1,
        [
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_bell_pepper_pasta') },
                    { tag: 'c:foods/bell_pepper' },
                ],
                results: [{ id: kj('incomplete_bell_pepper_pasta') }],
            },
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_bell_pepper_pasta') },
                    { tag: 'c:foods/bell_pepper' },
                ],
                results: [{ id: kj('incomplete_bell_pepper_pasta') }],
            },
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_bell_pepper_pasta') },
                    { tag: 'c:foods/bell_pepper' },
                ],
                results: [{ id: kj('incomplete_bell_pepper_pasta') }],
            },
        ],
        [{ id: rd('bell_pepper_pasta') }],
        { id: kj('incomplete_bell_pepper_pasta') }
    );

    // -- CHEESY PASTA -- //
    sequencedAssembly(
        event,
        st('sequenced_assembly/cheesy_pasta'),
        {
            item: dc('incomplete_pasta_dish'),
        },
        1,
        [
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_cheesy_pasta') },
                    { item: bc('flaxen_cheese_wedge') },
                ],
                results: [{ id: kj('incomplete_cheesy_pasta') }],
            },
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_cheesy_pasta') },
                    { item: fd('tomato') },
                ],
                results: [{ id: kj('incomplete_cheesy_pasta') }],
            },
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_cheesy_pasta') },
                    { tag: 'c:foods/safe_raw_fish' },
                ],
                results: [{ id: kj('incomplete_cheesy_pasta') }],
            },
        ],
        [{ id: bc('cheesy_pasta') }],
        { id: kj('incomplete_cheesy_pasta') }
    );

    // -- PASTA WITH PESTO -- //
    sequencedAssembly(
        event,
        st('sequenced_assembly/pasta_with_pesto'),
        {
            item: dc('incomplete_pasta_dish'),
        },
        1,
        [
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_pasta_with_pesto') },
                    { item: nm('pesto_bottle') },
                ],
                results: [{ id: kj('incomplete_pasta_with_pesto') }],
            },
            {
                type: cr('deploying'),
                ingredients: [
                    { item: kj('incomplete_pasta_with_pesto') },
                    { tag: nm('edible_mushrooms') },
                ],
                results: [{ id: kj('incomplete_pasta_with_pesto') }],
            },
        ],
        [{ id: nm('pasta_with_pesto') }],
        { id: kj('incomplete_pasta_with_pesto') }
    );

    // ------------------ //
    // ---- MI MIXER ---- //
    // ------------------ //

    // -- COOKING OIL -- //
    mixer(
        event,
        st('mixer/cooking_oil'),
        8,
        200,
        [
            {
                amount: 6,
                tag: rd('cooking_oil_ingredients'),
            },
        ],
        null,
        null,
        [
            {
                amount: 500,
                fluid: kj('cooking_oil'),
            },
        ]
    );

    // -- CORN DOUGH -- //
    mixer(
        event,
        st('mixer/corn_dough'),
        2,
        100,
        [
            {
                amount: 1,
                item: cud('corn_cob'),
            },
        ],
        [
            {
                amount: 3,
                item: cud('corn_dough'),
            },
        ],
        [{ amount: 500, fluid: mc('water') }]
    );

    // -- GRAVY -- //
    mixer(
        event,
        st('mixer/gravy'),
        8,
        200,
        [
            {
                amount: 1,
                item: cr('wheat_flour'),
            },
            { amount: 1, item: fd('minced_beef') },
        ],
        null,
        [
            {
                amount: 250,
                fluid: kj('cooking_oil'),
            },
            {
                amount: 333,
                fluid: dc('chicken_soup'),
            },
        ],
        [
            {
                amount: 1000,
                fluid: kj('gravy'),
            },
        ]
    );

    // -- BASKET OF POUTINE -- //
    mixer(
        event,
        st('mixer/poutine_basket'),
        8,
        200,
        [
            {
                count: 1,
                item: mc('paper'),
            },
            {
                count: 1,
                item: kj('fries'),
            },
            {
                count: 1,
                tag: bc('foods/cheese_wedge'),
            },
        ],
        [
            {
                amount: 2,
                item: kj('poutine_basket'),
            },
        ],
        [
            {
                amount: 1000,
                fluid: kj('gravy'),
            },
        ]
    );

    // -- CHICKEN SOUP -- //
    mixer(
        event,
        st('mixer/chicken_soup'),
        8,
        200,
        [
            {
                count: 1,
                tag: 'c:foods/vegetable',
            },
            {
                count: 1,
                tag: 'c:foods/raw_chicken',
            },
            {
                count: 1,
                item: mc('carrot'),
            },
            {
                count: 1,
                tag: 'c:crops/cabbage',
            },
        ],
        null,
        null,
        [
            {
                amount: 333,
                fluid: dc('chicken_soup'),
            },
        ]
    );

    // -- FRENCH FRIES -- //
    mixer(
        event,
        st('mixer/french_fries'),
        8,
        100,
        [
            {
                count: 1,
                item: rd('potato_slices'),
            },
        ],
        [
            {
                amount: 1,
                item: kj('fries'),
            },
        ],
        [
            {
                amount: 250,
                fluid: kj('cooking_oil'),
            },
        ]
    );

    // -------------------- //
    // ----- SMELTING ----- //
    // -------------------- //

    // -- LOGS -> ASH -- //
    event
        .blasting(su('ash'), '#minecraft:logs', 0.35, 200)
        .id(st('ash_from_logs'));

    // -- RICE -> ASH -- //
    event
        .blasting('2x ' + su('ash'), fd('rice_panicle'), 0.35, 200)
        .id(st('ash_from_rice'));

    // ------------------- //
    // ----- SMOKING ----- //
    // ------------------- //

    // -- EGGPLANT SMOKING FIX -- //
    event
        .smoking(cud('smoked_eggplant'), cud('eggplant'), 0.35, 100)
        .id(st('smoked_eggplant'));
});

ServerEvents.tags('item', (event) => {
    // -- COOKED CHICKEN TAGGING FIX -- //
    event.remove(cud('cooked_chickens'), fd('chicken_cuts'));
    event.add(cud('cooked_chickens'), fd('cooked_chicken_cuts'));

    // -- MILK TAG UNIFICATION -- //
    event.add('c:foods/milk', '#c:drinks/milk');

    // -- CHEESE TAG UNIFICATION -- //
    event.add(bc('foods/cheese_wedge'), ad('cheese'));
    event.add('c:foods', ad('cheese'));

    // -- SYRUP TAG UNIFICATION -- //
    event.add(rd('syrup'), nm('maple_syrup_bottle'));
    event.remove(rd('syrup'), rd('syrup'));
    event.add(rd('sweet_liquids'), nm('maple_syrup_bottle'));

    // -- DOUGH TAG UNIFICATION -- //
    event.add('c:foods/dough', cud('corn_dough'));
    event.removeAllTagsFrom(fd('wheat_dough'));

    // -- COOKING OIL TAG UNIFICATION -- //
    event.add(rd('cooking_oil_ingredients'), su('flax_seeds'));
    event.add(rd('cooking_oil_ingredients'), cud('corn_kernels'));

    // -- CULTURAL DELIGHTS TAG FOODS -- //
    event.add('c:foods', /^culturaldelights:.*/);
    event.remove(
        'c:foods',
        /^culturaldelights:.*(seeds|kernels|wild|crate|leaves|wood|log|pit|sapling).*/
    );

    // -- ROASTED BELL PEPPER TAGGING -- //
    event.add(
        'rusticdelight:roasted_bell_peppers',
        /^rusticdelight:roasted_bell_pepper.*/
    );
    event.add('c:foods', /^rusticdelight:roasted_bell_pepper.*/);
    event.add('c:foods/vegetable', /^rusticdelight:roasted_bell_pepper.*/);
    event.add('c:foods/bell_pepper', /^rusticdelight:roasted_bell_pepper.*/);

    // -- FEAST TAGGING -- //
    const feastsToTag = [
        cud('exotic_roll_medley'),
        cud('eggplant_parmesan_block'),
        rd('rice_roll_royale'),
        rd('bell_pepper_medley'),
        rd('pale_bell_pepper_medley'),
        rd('dark_bell_pepper_medley'),
    ];
    feastsToTag.forEach((feast) => {
        event.add(fd('feasts'), feast);
        event.add('c:foods/edible_when_placed', feast);
        event.add(cr('upright_on_belt'), feast);
    });

    // -- FOOD TAGGING -- //
    const foodsToTag = [
        rd('roasted_coffee_beans'),
        rd('golden_coffee_beans'),
        rd('batter'),
        rd('baked_potato_slices'),
        rd('syrup_sandwich'),
        rd('fruit_beignet'),
        /^rusticdelight:.*pancake.*/,
        /^rusticdelight:.*cheesecake.*/,
        /^rusticdelight:stuffed_bell_pepper.*/,
        /^rusticdelight:bell_pepper_roll.*/,
        rd('potato_salad'),
        rd('sweet_salad'),
        rd('fried_dough'),
        rd('fried_dumplings'),
        rd('spring_rolls'),
        rd('calamari_roll'),
        rd('fried_fish'),
        rd('cherry_blossom_roll'),
        rd('bell_pepper_soup'),
        rd('calamari_soup'),
        rd('bell_pepper_pasta'),
        rd('fried_calamari'),
        rd('fried_chicken'),
        rd('fried_mushrooms'),
        rd('coffee_braised_beef'),
        kj('gravy_bucket'),
    ];
    foodsToTag.forEach((food) => {
        event.add('c:foods', food);
        event.add(cr('upright_on_belt'), food);
    });

    // -- MEALS TAGGING -- //
    const mealsToTag = [
        rd('potato_salad'),
        rd('sweet_salad'),
        rd('bell_pepper_soup'),
        rd('calamari_soup'),
        rd('bell_pepper_pasta'),
        rd('fried_calamari'),
        rd('fried_chicken'),
        rd('fried_mushrooms'),
        rd('coffee_braised_beef'),
        cud('hearty_salad'),
        cud('eggplant_parmesan'),
        cud('poached_eggplants'),
        cud('spicy_curry'),
    ];
    mealsToTag.forEach((food) => {
        event.add(fd('meals'), food);
        event.add(cr('upright_on_belt'), food);
    });

    // -- SNACKS TAGGING -- //
    const snacksToTag = [
        rd('roasted_coffee_beans'),
        rd('golden_coffee_beans'),
        rd('baked_potato_slices'),
        rd('syrup_sandwich'),
        /^rusticdelight:bell_pepper_roll.*/,
        rd('fried_dough'),
        rd('fried_dumplings'),
        rd('spring_rolls'),
        rd('calamari_roll'),
        rd('fried_fish'),
        rd('cherry_blossom_roll'),
        cud('pickle'),
        cud('cut_pickle'),
        cud('smoked_eggplant'),
        cud('smoked_cut_eggplant'),
        cud('smoked_white_eggplant'),
        cud('smoked_tomato'),
        cud('popcorn'),
        cud('tortilla'),
        cud('tortilla_chips'),
        cud('elote'),
        cud('empanada'),
        cud('beef_burrito'),
        cud('mutton_sandwich'),
        cud('eggplant_burger'),
        cud('avocado_toast'),
        /^culturaldelights:.*roll.*/,
        cud('rice_ball'),
        cud('fish_taco'),
        cud('chicken_taco'),
        cud('pork_wrap'),
        kj('gravy_bucket'),
    ];
    snacksToTag.forEach((food) => {
        event.add(fd('snacks'), food);
        event.add(cr('upright_on_belt'), food);
    });

    // -- DRINKS TAGGING -- //
    const drinksToTag = [
        rd('coffee'),
        rd('dark_coffee'),
        rd('milk_coffee'),
        rd('chocolate_coffee'),
        rd('honey_coffee'),
        rd('syrup_coffee'),
        rd('pumpkin_coffee'),
        rd('cherry_blossom_coffee'),
        kj('gravy_bucket'),
    ];
    drinksToTag.forEach((food) => {
        event.add(fd('drinks'), food);
        event.add('c:drinks', food);
        event.add(cr('upright_on_belt'), food);
    });

    // -- PIES TAGGING -- //
    const piesToTag = [
        rd('syrup_cheesecake'),
        rd('coffee_cheesecake'),
        rd('cherry_blossom_cheesecake'),
    ];
    piesToTag.forEach((food) => {
        event.add(fd('pies'), food);
        event.add('c:foods/edible_when_placed', food);
        event.add(cr('upright_on_belt'), food);
    });

    // -- SWEETS TAGGING -- //
    const sweetsToTag = [
        rd('syrup_cheesecake_slice'),
        rd('coffee_cheesecake_slice'),
        rd('cherry_blossom_cheesecake_slice'),
        rd('fruit_beignet'),
        /^rusticdelight:.*cookie.*/,
        /^rusticdelight:.*pancake(?!s)$/,
    ];
    sweetsToTag.forEach((food) => {
        event.add(fd('sweets'), food);
        event.add(cr('upright_on_belt'), food);
    });

    // -- PANCAKES TAGGING -- //
    event.add('c:foods/edible_when_placed', /^rusticdelight:.*pancakes/);
    event.add(cr('upright_on_belt'), /^rusticdelight:.*pancakes/);

    // -- CRATES TAGGING -- //
    const cratesToTag = [
        nm('apple_crate'),
        nm('pear_crate'),
        cud('avocado_crate'),
        cud('cucumber_crate'),
        cud('pickle_crate'),
        cud('corn_cob_crate'),
        cud('eggplant_crate'),
        cud('white_eggplant_crate'),
    ];
    cratesToTag.forEach((crate) => {
        const cratesRegex = /:(\w+)_crate/g;
        let match;
        while ((match = cratesRegex.exec(crate)) !== null) {
            event.add('c:storage_blocks', crate);
            event.add(`c:storage_blocks/${match[1]}`, crate);
        }
    });

    // -- WILD CROPS TAGGING -- //
    const wildCropsToTag = [
        cud('wild_cucumbers'),
        cud('wild_corn'),
        cud('wild_eggplants'),
    ];
    wildCropsToTag.forEach((crops) => {
        event.add(fd('wild_crops'), crops);
        event.add(mc('bee_food'), crops);
        event.add(mc('flowers'), crops);
        event.add(mc('small_flowers'), crops);
        event.add('c:animal_foods', crops);
    });

    // -- SEEDS TAGGING -- //
    const seedsToTag = [
        cud('cucumber_seeds'),
        cud('corn_kernels'),
        cud('eggplant_seeds'),
    ];
    seedsToTag.forEach((seeds) => {
        const seedsRegex = /:(\w+)_.*/g;
        let match;
        while ((match = seedsRegex.exec(seeds)) !== null) {
            event.add('c:seeds', seeds);
            event.add('c:animal_foods', seeds);
            event.add(ei('farmer_plantable'), seeds);
            event.add(mc('chicken_food'), seeds);
            event.add(mc('parrot_food'), seeds);
            event.add(mc('villager_plantable_seeds'), seeds);
            event.add(`c:seeds/${match[1]}`, seeds);
        }
    });

    const DYE_COLORS = [
        'white',
        'orange',
        'yellow',
        'pink',
        'purple',
        'blue',
        'green',
        'red',
        'black',
    ];

    DYE_COLORS.forEach((DYE_COLORS) => {
        event.add(
            kj('bell_pepper_rolls'),
            rd(`bell_pepper_roll_${DYE_COLORS}`)
        );
        event.add(
            kj('stuffed_bell_peppers'),
            rd(`stuffed_bell_pepper_${DYE_COLORS}`)
        );
    });

    // -- SQUID TAGGING -- //
    const squidToTag = [cud('squid'), cud('glow_squid'), cud('raw_calamari')];
    squidToTag.forEach((squid) => {
        event.remove('c:foods/raw_calamari', squid);
        event.remove('c:foods/raw_fish', squid);
        event.remove('c:foods/safe_raw_fish', squid);
    });

    // -- CANNED FOOD BLACKLIST TAGGING -- //
    const cannedFoodBlacklist = [
        fd('wheat_dough'),
        bc('pizza'),
        bc('pizza_slice'),
        rd('syrup'),
        cud('squid'),
        cud('glow_squid'),
        cud('cooked_squid'),
        cud('raw_calamari'),
        cud('cooked_calamari'),
        cud('calamari_roll'),
    ];
    cannedFoodBlacklist.forEach((blacklist) => {
        event.add(ei('generated_recipes_blacklist/canning_food'), blacklist);
    });
});

ServerEvents.tags('block', (event) => {
    // -- FEAST TAGGING -- //
    const feastsToTag = [
        cud('exotic_roll_medley'),
        cud('eggplant_parmesan_block'),
        rd('rice_roll_royale'),
        rd('bell_pepper_medley'),
        rd('pale_bell_pepper_medley'),
        rd('dark_bell_pepper_medley'),
    ];
    feastsToTag.forEach((feast) => {
        event.add(fd('feasts'), feast);
        event.add(cr('brittle'), feast);
    });

    // -- PIES TAGGING -- //
    const piesToTag = [
        rd('syrup_cheesecake'),
        rd('coffee_cheesecake'),
        rd('cherry_blossom_cheesecake'),
    ];
    piesToTag.forEach((food) => {
        event.add(fd('pies'), food);
        event.add(fd('mineable/knife'), food);
        event.add(cr('brittle'), food);
    });

    // -- PANCAKES TAGGING -- //
    event.add(cr('brittle'), /^rusticdelight:.*pancakes/);

    // -- CRATES TAGGING -- //
    const cratesToTag = [
        nm('apple_crate'),
        nm('pear_crate'),
        cud('avocado_crate'),
        cud('cucumber_crate'),
        cud('pickle_crate'),
        cud('corn_cob_crate'),
        cud('eggplant_crate'),
        cud('white_eggplant_crate'),
    ];
    cratesToTag.forEach((crate) => {
        const cratesRegex = /:(\w+)_crate/g;
        let match;
        while ((match = cratesRegex.exec(crate)) !== null) {
            event.add('c:storage_blocks', crate);
            event.add(`c:storage_blocks/${match[1]}`, crate);
            event.add(mc('mineable/axe'), crate);
        }
    });

    // -- WILD CROPS TAGGING -- //
    const wildCropsToTag = [
        cud('wild_cucumbers'),
        cud('wild_corn'),
        cud('wild_eggplants'),
    ];
    wildCropsToTag.forEach((crops) => {
        event.add(fd('wild_crops'), crops);
        event.add(fd('unaffected_by_rich_soil'), crops);
        event.add(mc('flowers'), crops);
        event.add(mc('small_flowers'), crops);
        event.add(mc('enderman_holdable'), crops);
        event.add(mc('sword_efficient'), crops);
        event.add(nm('bonemealable_flowers'), crops);
        event.add(sp('deeper_down_feature_replaceables'), crops);
    });

    // -- SEEDS TAGGING -- //
    const seedToTag = [
        cud('cucumber_seeds'),
        cud('corn_kernels'),
        cud('eggplant_seeds'),
    ];
    seedToTag.forEach((seed) => {
        event.add(ae('growth_acceleratable'), seed);
        event.add(mc('bee_growables'), seed);
        event.add(mc('crops'), seed);
        event.add(mc('sword_efficient'), seed);
    });
});

ServerEvents.tags('fluid', (event) => {
    event.remove(mc('water'), cuc('creamed_corn'));
});
