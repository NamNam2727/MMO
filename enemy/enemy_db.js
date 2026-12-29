// =========================================================
// enemy/enemy_db.js
// 敵の定義。新しい敵は defineEnemy を1つ足すだけで増やせる。
// 省略した項目は下の既定値が入る。
//   type: 'passive'(攻撃されるまで襲わない) / 'active'(近づくと襲う)
//   dropTable: [{ id: アイテムID, chance: 0〜1 }]
// =========================================================

window.ENEMY_DB = window.ENEMY_DB || {};

function defineEnemy(id, def) {
    window.ENEMY_DB[id] = Object.assign({
        name: 'モンスター', type: 'passive', color: '#ff6666', imageUrl: '',
        radius: 15, speed: 30, attackRange: 40, attackRate: 2.0,
        baseHp: 30, baseAtk: 4, baseArmor: 0, baseExp: 10,
        dropTable: [], customUpdate: null
    }, def);
}

defineEnemy('grime_01', {
    name: 'グライム', color: '#33ccff', imageUrl: 'enemy/pic/grime.PNG',
    dropTable: [{ id: 'grime_jelly', chance: 0.75 }]
});

defineEnemy('mushroom_01', {
    name: 'ねむりキノコ', color: '#ff6655', imageUrl: 'enemy/pic/mushroom.png',
    radius: 16, speed: 22, attackRate: 2.4,
    baseHp: 55, baseAtk: 6, baseExp: 22,
    dropTable: [{ id: 'mushroom_cap', chance: 0.6 }]
});

defineEnemy('bat_01', {
    name: '星屑コウモリ', type: 'active', color: '#aa77dd', imageUrl: 'enemy/pic/bat.png',
    radius: 14, speed: 55, attackRate: 1.4, isFlying: true, element: 'wind', resists: ['wind'],
    baseHp: 45, baseAtk: 8, baseExp: 30,
    dropTable: [{ id: 'bat_wing', chance: 0.55 }]
});

defineEnemy('golem_01', {
    name: '結晶ゴーレム', type: 'active', color: '#8899aa', imageUrl: 'enemy/pic/golem.png',
    radius: 26, speed: 20, attackRange: 55, attackRate: 2.6, element: 'earth', resists: ['earth'],
    baseHp: 260, baseAtk: 16, baseArmor: 30, baseExp: 160,
    dropTable: [{ id: 'crystal_shard', chance: 1.0 }, { id: 'crystal_shard', chance: 0.5 }]
});

// --- 属性エリアの敵（街から遠いほど強い） ---
// 機械都市: 雷属性 Lv18〜24
defineEnemy('gear_grime', {
    name: '歯車グライム', type: 'active', color: '#ffcc33', imageUrl: 'enemy/pic/gear_grime.png',
    element: 'lightning', resists: ['lightning'],
    baseHp: 70, baseAtk: 9, baseExp: 55,
    dropTable: [{ id: 'gear_part', chance: 0.6 }]
});
defineEnemy('rogue_robot', {
    name: '暴走ロボ', type: 'active', color: '#6688aa', imageUrl: 'enemy/pic/rogue_robot.png',
    radius: 26, speed: 24, attackRange: 55, attackRate: 2.2,
    element: 'lightning', resists: ['lightning'],
    baseHp: 320, baseAtk: 18, baseArmor: 40, baseExp: 300,
    dropTable: [{ id: 'gear_part', chance: 1.0 }, { id: 'etc_area_up', chance: 0.4 }]
});
// 火山地帯: 火属性 Lv26〜34
defineEnemy('lava_grime', {
    name: '溶岩グライム', type: 'active', color: '#ff5522', imageUrl: 'enemy/pic/lava_grime.png',
    element: 'fire', resists: ['fire'],
    baseHp: 85, baseAtk: 11, baseExp: 85,
    dropTable: [{ id: 'magma_stone', chance: 0.6 }]
});
defineEnemy('flame_mushroom', {
    name: '炎キノコ', color: '#ff8833', imageUrl: 'enemy/pic/flame_mushroom.png',
    radius: 16, speed: 24, attackRate: 2.2,
    element: 'fire', resists: ['fire'],
    baseHp: 100, baseAtk: 12, baseExp: 100,
    dropTable: [{ id: 'magma_stone', chance: 0.5 }]
});
defineEnemy('magma_golem', {
    name: 'マグマゴーレム', type: 'active', color: '#aa3322', imageUrl: 'enemy/pic/magma_golem.png',
    radius: 28, speed: 20, attackRange: 58, attackRate: 2.6,
    element: 'fire', resists: ['fire'],
    baseHp: 420, baseAtk: 22, baseArmor: 50, baseExp: 520,
    dropTable: [{ id: 'magma_stone', chance: 1.0 }, { id: 'etc_atk_up', chance: 0.5 }]
});
// 岩塔の峡谷: 風属性 Lv36〜44
defineEnemy('wind_bat', {
    name: '疾風コウモリ', type: 'active', color: '#33ccaa', imageUrl: 'enemy/pic/wind_bat.png',
    radius: 14, speed: 70, attackRate: 1.2, isFlying: true,
    element: 'wind', resists: ['wind'],
    baseHp: 95, baseAtk: 13, baseExp: 130,
    dropTable: [{ id: 'wind_feather', chance: 0.6 }]
});
defineEnemy('rock_golem', {
    name: '岩塔ゴーレム', type: 'active', color: '#cc9955', imageUrl: 'enemy/pic/rock_golem.png',
    radius: 28, speed: 20, attackRange: 58, attackRate: 2.6,
    element: 'wind', resists: ['wind'],
    baseHp: 520, baseAtk: 26, baseArmor: 70, baseExp: 760,
    dropTable: [{ id: 'wind_feather', chance: 1.0 }, { id: 'etc_range_up', chance: 0.5 }]
});
// 雪山: 氷属性 Lv46〜56
defineEnemy('ice_grime', {
    name: '氷グライム', type: 'active', color: '#aaddff', imageUrl: 'enemy/pic/ice_grime.png',
    element: 'ice', resists: ['ice'],
    baseHp: 120, baseAtk: 15, baseExp: 190,
    dropTable: [{ id: 'ice_crystal', chance: 0.6 }]
});
defineEnemy('snow_mushroom', {
    name: '雪キノコ', color: '#ddeeff', imageUrl: 'enemy/pic/snow_mushroom.png',
    radius: 16, speed: 24, attackRate: 2.2,
    element: 'ice', resists: ['ice'],
    baseHp: 140, baseAtk: 16, baseExp: 220,
    dropTable: [{ id: 'ice_crystal', chance: 0.5 }]
});
defineEnemy('frost_golem', {
    name: '氷結ゴーレム', type: 'active', color: '#99ccee', imageUrl: 'enemy/pic/frost_golem.png',
    radius: 30, speed: 20, attackRange: 60, attackRate: 2.6,
    element: 'ice', resists: ['ice'],
    baseHp: 680, baseAtk: 32, baseArmor: 90, baseExp: 1100,
    dropTable: [{ id: 'ice_crystal', chance: 1.0 }, { id: 'etc_heal', chance: 0.5 }]
});
