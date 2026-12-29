// =========================================================
// maps/npc_db.js
// NPCの定義。新しいNPCは defineNPC を1つ足すだけで増やせる。
//   greeting: 話しかけた時のセリフ
//   healPercent: 指定するとHP/MPをその割合まで回復する（100で全回復）
//   shopItems: 売るアイテム（ID文字列、または {id, rarity}）
// =========================================================

window.NPC_DB = window.NPC_DB || {};

function defineNPC(id, def) {
    window.NPC_DB[id] = Object.assign({
        name: 'NPC', type: 'npc', color: '#ffffff', radius: 15, imageUrl: '',
        greeting: '', healPercent: 0, shopItems: []
    }, def);
    const npc = window.NPC_DB[id];
    npc.interact = function(npcObj, player) {
        if (npc.greeting && typeof window.addLog === 'function') {
            window.addLog(`<span class='color-sys'>${npc.name}: 「${npc.greeting}」</span>`, 'sys');
        }
        if (npc.healPercent > 0 && player) {
            player.hp = Math.max(player.hp, player.maxHp * npc.healPercent / 100);
            player.mp = Math.max(player.mp, player.maxMp * npc.healPercent / 100);
            if (typeof window.updateWidgetUI === 'function') window.updateWidgetUI();
            if (typeof window.addLog === 'function') {
                window.addLog(`<span class='color-sys'>HPとMPが回復した！</span>`, 'sys');
            }
        }
        if (npc.shopItems.length > 0 && typeof window.openShopWindow === 'function') {
            window.openShopWindow(npcObj);
        }
    };
}

defineNPC('town_merchant_1', {
    name: '商人', color: '#ffaa00',
    greeting: 'いらっしゃい！何か買っていくかい？',
    shopItems: [
        'hp_potion', 'mp_potion', 'sword_wood',
        { id: 'sword_fire', rarity: 'Uncommon' },
        { id: 'chip_enemy_single_str', rarity: 'Uncommon' },
        { id: 'chip_enemy_single_int', rarity: 'Uncommon' },
        { id: 'chip_self_str', rarity: 'Uncommon' },
        { id: 'chip_self_int', rarity: 'Uncommon' },
        'etc_atk_up', 'etc_heal'
    ]
});

defineNPC('forest_herbalist', {
    name: '薬師ミル', color: '#66cc88', radius: 17, imageUrl: 'maps/npc_pic/herbalist.png',
    greeting: '森へようこそ。疲れたら休んでいってね。',
    healPercent: 100,
    shopItems: [
        'hp_potion', 'mp_potion',
        { id: 'chip_self_int', rarity: 'Uncommon' },
        { id: 'chip_ally_single_int', rarity: 'Uncommon' },
        'etc_heal', 'mushroom_cap'
    ]
});

defineNPC('cave_miner', {
    name: '採掘師ガン', color: '#ffcc44', radius: 17, imageUrl: 'maps/npc_pic/miner.png',
    greeting: 'おう、洞窟はコウモリが多いから気をつけな！',
    shopItems: [
        'hp_potion', 'armor_leather', 'armor_iron',
        { id: 'chip_enemy_circle_str', rarity: 'Uncommon' },
        'etc_range_up', 'bat_wing', 'crystal_shard'
    ]
});
