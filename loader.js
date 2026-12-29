// =========================================================
// loader.js
// 外部JSファイルを順番に読み込み、ゲームを初期化・起動する
// =========================================================

(function() {
    const baseURL = window.GAME_BASE_URL || 'https://namnam2727.github.io/MMO/';
    
    // 依存関係を考慮したファイルの読み込み順序
    const scriptsToLoad = [
        'config.js',
        'audio.js',        
        'skill_db.js',     
        'itemDB.js',
        'utils.js',
        'mapManager.js',   
        'entities.js',
        'enemy/enemy_db.js',
        'maps/npc_db.js',
        'save.js',
        'inventory_ui.js',     
        'inventory_action.js', 
        'shop_ui.js',
        'shop_integration.js', // ★追加: 既存UIを安全に拡張するパッチファイル
        'shortcut.js',     
        'status_ui.js',    
        'chat_system.js',  
        'ui.js',           
        'skill_create.js', 
        'skill.js',        
        'multiplayer.js',  
        'renderer.js',     
        'main.js'          
    ];

    let loadedCount = 0;

    function loadScript(src, callback) {
        const script = document.createElement('script');
        script.type = 'text/javascript';
        // キャッシュ回避
        script.src = baseURL + src + '?v=' + new Date().getTime(); 
        
        script.onload = () => {
            console.log(`Loaded: ${src}`);
            callback();
        };
        
        script.onerror = () => {
            console.error(`Failed to load: ${src}`);
            const msg = document.getElementById('loading-msg') || document.getElementById('boot-msg');
            if (msg) msg.textContent = '読み込みに失敗しました。通信環境を確認して、もう一度開いてね。';
            if (typeof window.addLog === 'function') {
                window.addLog("<span class='color-sys'>読み込みに失敗しました。通信環境を確認してね。</span>", 'sys');
            }
        };

        document.head.appendChild(script);
    }

    function loadNext() {
        if (loadedCount < scriptsToLoad.length) {
            loadScript(scriptsToLoad[loadedCount], () => {
                loadedCount++;
                loadNext();
            });
        } else {
            console.log('All scripts loaded. Initializing game...');
            startGame();
        }
    }

    async function startGame() {
        if (typeof window.gameLoop !== 'function') {
            console.error('Game initialization functions are missing.');
            return;
        }

        // UI関連の初期化を実行
        if (typeof window.initUI === 'function') window.initUI();
        if (typeof window.initInventoryUI === 'function') window.initInventoryUI(); 
        if (typeof window.initSkillCreateUI === 'function') window.initSkillCreateUI();
        if (typeof window.initShopUI === 'function') window.initShopUI();

        // クラウド保存があれば読み込んで、前回のマップから始める
        let startMap = 'town';
        if (window.CloudSave) {
            const savedMap = await window.CloudSave.load();
            if (savedMap && window.MapManager && window.MapManager.mapList[savedMap]) startMap = savedMap;
            window.CloudSave.startWatching();
        }

        // メインループの開始
        requestAnimationFrame(window.gameLoop);

        if (window.MapManager) {
            window.MapManager.changeMap(startMap);
        }
    }

    // 読み込み開始
    loadNext();
})();
