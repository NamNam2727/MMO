// =========================================================
// save.js
// クラウド保存。GRAVITYのユーザーIDごとに、レベル・持ち物・
// 星粒・現在マップなどをオンラインに保存する。
// 重要な変更があった時だけ送る（変化を検知して少し待ってまとめる）。
// ブラウザ版（シングルプレイ用フォールバック）では保存しない。
// =========================================================

window.CloudSave = (function() {
    const API = 'https://game-save-api.namnam2727.workers.dev';
    let saveKey = null;
    let lastSentJson = '';
    let pendingJson = '';
    let timer = null;
    let seq = 0;

    function userKey() {
        const st = window.GameState;
        if (!st || st.isLocalMode || !st.userInfo || st.userInfo.user_id === undefined) return null;
        return 'mmo:' + st.userInfo.user_id;
    }

    function snapshot() {
        const p = window.player;
        if (!p) return null;
        const equipped = {};
        for (const slot in p.equipped) {
            equipped[slot] = p.equipped[slot] ? (p.equipped[slot].uid || p.equipped[slot].id) : null;
        }
        return {
            v: 1, seq: seq,
            level: p.level, exp: p.exp, nextExp: p.nextExp,
            stats: p.stats, statPoints: p.statPoints,
            hpPercent: p.maxHp ? Math.round(p.hp / p.maxHp * 100) : 100,
            mpPercent: p.maxMp ? Math.round(p.mp / p.maxMp * 100) : 100,
            gold: p.gold,
            inventory: p.inventory,
            equipped: equipped,
            shortcuts: p.shortcuts || [],
            mapId: (window.MapManager && window.MapManager.currentMapId) || 'town'
        };
    }

    function apply(data) {
        const p = window.player;
        if (!p || !data || data.v !== 1) return false;
        seq = data.seq || 0;
        p.level = data.level || 1;
        p.exp = data.exp || 0;
        p.nextExp = data.nextExp || p.level * 100;
        p.stats = data.stats || { str: 0, int: 0, vit: 0 };
        p.statPoints = data.statPoints || 0;
        p.gold = data.gold || 0;
        if (data.inventory) p.inventory = data.inventory;
        p.shortcuts = (data.shortcuts && data.shortcuts.length) ? data.shortcuts : Array(100).fill(null);
        if (typeof window.ensureUIDs === 'function') window.ensureUIDs();
        // 装備は持ち物の中の実物へ結び直す
        p.equipped = { weapon: null, armor: null, accessory: null };
        if (data.equipped) {
            for (const slot in data.equipped) {
                const key = data.equipped[slot];
                if (!key) continue;
                for (const tab in p.inventory) {
                    const item = p.inventory[tab].items.find(i => i.uid === key || i.id === key);
                    if (item) { item.isEquipped = true; p.equipped[slot] = item; break; }
                }
            }
        }
        if (typeof window.updatePlayerStats === 'function') window.updatePlayerStats();
        p.hp = Math.max(1, p.maxHp * (data.hpPercent === undefined ? 100 : data.hpPercent) / 100);
        p.mp = p.maxMp * (data.mpPercent === undefined ? 100 : data.mpPercent) / 100;
        if (typeof window.updateWidgetUI === 'function') window.updateWidgetUI();
        return true;
    }

    async function load() {
        saveKey = userKey();
        if (!saveKey) return null;
        try {
            const res = await fetch(API + '/load?userId=' + encodeURIComponent(saveKey));
            const json = await res.json();
            if (json && json.ok && json.data) {
                const restored = apply(json.data);
                if (restored) {
                    const snap = snapshot(); lastSentJson = JSON.stringify(Object.assign({}, snap, { hpPercent: 0, mpPercent: 0, seq: 0 }));
                    if (typeof window.addLog === 'function') {
                        window.addLog("<span class='color-sys'>セーブデータを読み込んだよ。</span>", 'sys');
                    }
                    return json.data.mapId || 'town';
                }
            }
        } catch (e) { /* 読めなくても新規で遊べる */ }
        return null;
    }

    async function send(json) {
        try {
            const res = await fetch(API + '/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: saveKey, data: JSON.parse(json) })
            });
            const result = await res.json();
            if (result && result.ok) { const d = JSON.parse(json); lastSentJson = JSON.stringify(Object.assign({}, d, { hpPercent: 0, mpPercent: 0, seq: 0 })); pendingJson = ''; return true; }
        } catch (e) { /* 次の変更時に送り直す */ }
        return false;
    }

    function check() {
        if (!saveKey) return;
        const data = snapshot();
        if (!data) return;
        // HP/MPの細かい変化だけでは送らない（節目で一緒に保存される）
        const keyData = Object.assign({}, data, { hpPercent: 0, mpPercent: 0, seq: 0 });
        const json = JSON.stringify(keyData);
        if (json === lastSentJson || json === pendingJson) return;
        pendingJson = json;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            seq++;
            const fresh = snapshot();
            if (fresh) send(JSON.stringify(fresh));
        }, 3000);
    }

    function startWatching() {
        saveKey = userKey();
        if (!saveKey) return;
        setInterval(check, 5000);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') check();
        });
    }

    return { load: load, startWatching: startWatching, check: check };
})();
