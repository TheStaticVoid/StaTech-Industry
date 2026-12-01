// -----------------------------------------
// CREATED BY STATIC FOR USE IN
// STATECH INDUSTRY 2
// -----------------------------------------

ServerEvents.recipes((event) => {
    // -- MOD NAMESPACE UTILITY FUNCTIONS -- //
    let st = (id) => `statech:modern_industrialization/alloy_smelter/${id}`;

    // -- ALLOY SMELTER REMOVED RECIPES -- //
    const REMOVED_RECIPE = [
        ei('materials/brass/alloy_smelter/ingot'),
        ei('materials/brass/alloy_smelter/nugget'),
    ];
    REMOVED_RECIPE.forEach((id) => event.remove({ id: id }));

    // -- RED ALLOY INGOT -- //
    alloySmelter(
        event,
        st('red_alloy_ingot'),
        4,
        200,
        [
            { amount: 1, tag: 'morered:red_alloyable_ingots' },
            { amount: 4, tag: 'c:dusts/redstone' },
        ],
        [{ amount: 1, item: mr('red_alloy_ingot') }]
    );

    // -- BRASS INGOT -- //
    alloySmelter(
        event,
        st('brass_ingot'),
        4,
        200,
        [
            {
                type: 'neoforge:compound',
                amount: 1,
                children: [
                    { tag: 'c:dusts/copper' },
                    { tag: 'c:ingots/copper' },
                ],
            },
            {
                type: 'neoforge:compound',
                amount: 1,
                children: [{ tag: 'c:dusts/zinc' }, { tag: 'c:ingots/zinc' }],
            },
        ],
        [{ amount: 2, item: cr('brass_ingot') }]
    );

    // -- BRASS INGOT -- //
    alloySmelter(
        event,
        st('brass_ingot_from_nuggets'),
        4,
        200,
        [
            {
                type: 'neoforge:compound',
                amount: 9,
                children: [
                    { tag: 'c:tiny_dusts/copper' },
                    { tag: 'c:nuggets/copper' },
                ],
            },
            {
                type: 'neoforge:compound',
                amount: 9,
                children: [
                    { tag: 'c:tiny_dusts/zinc' },
                    { tag: 'c:nuggets/zinc' },
                ],
            },
        ],
        [{ amount: 2, item: cr('brass_ingot') }]
    );

    // -- NETHERITE INGOT -- //
    alloySmelter(
        event,
        st('netherite_ingot'),
        4,
        200,
        [
            {
                type: 'neoforge:compound',
                amount: 4,
                children: [
                    { item: mc('netherite_scrap') },
                ],
            },
            {
                type: 'neoforge:compound',
                amount: 4,
                children: [
                    { tag: 'c:dusts/gold' },
                    { tag: 'c:ingots/gold' },
                ],
            },
        ],
        [{ amount: 1, item: mc('netherite_ingot') }]
    );
});
