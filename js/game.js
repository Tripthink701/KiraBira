/* ============================================
   KIRA BIRA - Main Game Engine
   Toca Boca-style: rich scenes, multi-character,
   free movement, clothing snap
   ============================================ */

class Game {
    constructor() {
        this.characterManager = new CharacterManager();
        this.aiDesigner = new AIDesigner();
        this.dragSystem = new DragSystem(document.getElementById('game-area'));
        this.ui = null; // Set after construction
        this.navigation = null; // Set after construction
        this.currentScene = 'bedroom';
        this.isInitialized = false;
    }

    async init() {
        console.log('🌟 Kira Bira initializing...');

        // Initialize character system
        this.characterManager.init();
        this.characterManager.load();

        // Load saved scene
        const savedScene = localStorage.getItem('kirabira_scene');
        if (savedScene) this.currentScene = savedScene;

        // Initialize drag system
        this.dragSystem.init();

        // Clothing drop: snap to the character it was dropped on
        this.dragSystem.onClothingDrop = (itemData, charId) => {
            const char = this.characterManager.get(charId);
            if (char) {
                char.equip(itemData);
                this.renderCharacterInScene(charId);
                // Snap animation
                const el = document.querySelector(`.scene-character[data-char-id="${charId}"]`);
                if (el) {
                    el.classList.add('snap-anim');
                    setTimeout(() => el.classList.remove('snap-anim'), 400);
                }
                this.ui?.showWardrobe(this.ui.currentCategory);
                this.showToast(`${char.name} equipped ${itemData.name}! 👗`);
            }
        };

        // When character is moved in scene
        this.dragSystem.onCharacterMoved = (charId, x, y) => {
            const char = this.characterManager.get(charId);
            if (char) {
                char.x = x;
                char.y = y;
            }
        };

        // When character is tapped (not dragged)
        this.dragSystem.onCharacterTap = (charId) => {
            this._onCharacterTap(charId);
        };

        // Initialize UI
        this.ui = new UIController(this);
        this.ui.init();

        // Initialize navigation (map ↔ building)
        this.navigation = new Navigation(this);
        this.navigation.init();

        // Render initial scene and characters
        this.switchScene(this.currentScene);
        this.renderAllCharacters();

        this.isInitialized = true;
        console.log('✨ Kira Bira ready!');
    }

    // === SCENE RENDERING ===
    switchScene(sceneId) {
        this.currentScene = sceneId;
        const sceneBg = document.getElementById('scene-bg');
        const roomNameEl = document.getElementById('room-name');

        const scene = SceneManager.getScene(sceneId);
        if (!scene) return;

        // Get game area dimensions for scene generation
        const gameArea = document.getElementById('game-area');
        const w = gameArea.offsetWidth || 800;
        const h = gameArea.offsetHeight || 600;

        // Generate rich SVG landscape
        sceneBg.innerHTML = SceneManager.renderScene(sceneId, w, h);

        // Update room name
        if (roomNameEl) {
            roomNameEl.textContent = scene.name;
        }

        localStorage.setItem('kirabira_scene', sceneId);

        // Re-render characters after scene change
        this.renderAllCharacters();
    }

    // === MULTI-CHARACTER RENDERING ===
    renderAllCharacters() {
        const layer = document.getElementById('characters-layer');
        if (!layer) return;
        layer.innerHTML = '';

        const charsInScene = this.characterManager.getInScene();
        charsInScene.forEach(char => {
            this._createCharacterElement(char, layer);
        });
    }

    _createCharacterElement(char, layer) {
        const el = document.createElement('div');
        el.className = 'scene-character';
        el.dataset.charId = char.id;
        el.dataset.age = char.ageGroup || 'adult';

        // Position
        el.style.left = char.x + '%';
        el.style.top = char.y + '%';
        el.style.transform = 'translate(-50%, -50%)';

        // Mark active
        if (char.id === this.characterManager.activeCharId) {
            el.classList.add('selected');
        }

        // Render SVG
        const svgContent = this._buildCharacterSVG(char);
        el.innerHTML = `
            <svg viewBox="0 0 300 425" xmlns="http://www.w3.org/2000/svg">
                ${svgContent}
            </svg>
            <div class="char-name-tag">${char.name}</div>
        `;

        layer.appendChild(el);

        // Make movable in scene
        this.dragSystem.makeCharacterMovable(el, char.id);
    }

    renderCharacterInScene(charId) {
        const el = document.querySelector(`.scene-character[data-char-id="${charId}"]`);
        if (!el) return;

        const char = this.characterManager.get(charId);
        if (!char) return;

        const svgContent = this._buildCharacterSVG(char);
        const svg = el.querySelector('svg');
        if (svg) {
            svg.innerHTML = svgContent;
        }
    }

    // Build character SVG with patterns and effects
    _buildCharacterSVG(char) {
        let svgContent = char.render();

        // Pattern defs
        let patternDefs = '';
        Object.entries(char.equipped).forEach(([category, item]) => {
            if (item && item.pattern) {
                patternDefs += this.aiDesigner.generatePatternSVG(item.pattern, item.color || '#FF6B9D');
            }
        });

        // Sparkle effects
        let effectOverlays = '';
        Object.entries(char.equipped).forEach(([category, item]) => {
            if (item && item.effect === 'sparkle') {
                const bounds = this._getItemBounds(category);
                effectOverlays += this.aiDesigner.generateSparkles(bounds);
            }
        });

        // Other effects (glow, rainbow, galaxy)
        Object.entries(char.equipped).forEach(([category, item]) => {
            if (item && item.effect && item.effect !== 'sparkle') {
                const effectCSS = this.aiDesigner.getEffectCSS(item.effect);
                if (effectCSS) {
                    svgContent = svgContent.replace(
                        `class="clothing ${category}"`,
                        `class="clothing ${category}" style="${effectCSS}"`
                    );
                }
            }
            if (item && item.pattern) {
                const bounds = this._getItemBounds(category);
                svgContent += `
                    <rect x="${bounds.x}" y="${bounds.y}" width="${bounds.width}" height="${bounds.height}" 
                          fill="url(#pattern-${item.pattern})" opacity="0.6" 
                          clip-path="inset(0)" pointer-events="none"/>`;
            }
        });

        return patternDefs + svgContent + effectOverlays;
    }

    _getItemBounds(category) {
        // Bounds for sparkle/effect overlays — match Toca Boca body proportions
        const bounds = {
            tops: { x: 90, y: 195, width: 120, height: 115 },
            bottoms: { x: 95, y: 300, width: 110, height: 100 },
            dresses: { x: 80, y: 195, width: 140, height: 200 },
            shoes: { x: 85, y: 380, width: 130, height: 35 },
            accessories: { x: 90, y: 0, width: 120, height: 200 },
            hair: { x: 80, y: 20, width: 140, height: 60 },
        };
        return bounds[category] || { x: 100, y: 100, width: 100, height: 100 };
    }

    // === CHARACTER INTERACTION ===
    _onCharacterTap(charId) {
        // Select this character as active
        const prevActive = this.characterManager.activeCharId;
        this.characterManager.setActive(charId);

        // Update visual selections
        document.querySelectorAll('.scene-character').forEach(el => {
            el.classList.toggle('selected', el.dataset.charId === charId);
        });

        // Cycle expression on tap
        const char = this.characterManager.getActive();
        const expressions = ['happy', 'surprised', 'sad'];
        const currentIdx = expressions.indexOf(char.expression);
        char.setExpression(expressions[(currentIdx + 1) % expressions.length]);
        this.renderCharacterInScene(charId);

        // Update UI for new active character
        this.ui?.showWardrobe(this.ui?.currentCategory || 'tops');

        if (prevActive !== charId) {
            this.showToast(`Playing as ${char.name}! 🌟`);
        }
    }

    // Render only the active character (for quick updates from designer)
    renderCharacter() {
        const charId = this.characterManager.activeCharId;
        this.renderCharacterInScene(charId);
    }

    // === SAVE / LOAD ===
    save() {
        this.characterManager.save();
        localStorage.setItem('kirabira_scene', this.currentScene);
    }

    load() {
        this.characterManager.load();
        const scene = localStorage.getItem('kirabira_scene');
        if (scene) this.currentScene = scene;
        this.switchScene(this.currentScene);
        this.ui?.refresh();
    }

    // === SCREENSHOT ===
    async takeScreenshot() {
        try {
            const gameArea = document.getElementById('game-area');
            const sceneBg = document.getElementById('scene-bg');
            const sceneSvg = sceneBg?.querySelector('svg');

            if (sceneSvg) {
                // Clone the scene SVG and overlay characters onto it
                const clone = sceneSvg.cloneNode(true);
                // Basic screenshot of scene
                const svgData = new XMLSerializer().serializeToString(clone);
                const blob = new Blob([svgData], { type: 'image/svg+xml' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `kirabira_${Date.now()}.svg`;
                a.click();
                URL.revokeObjectURL(url);
                this.showToast('Screenshot saved! 📸');
            }
        } catch (e) {
            console.error('Screenshot failed:', e);
            this.showToast('Screenshot failed 😅');
        }
    }

    // === TOAST ===
    showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

// === APP STARTUP ===
document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();

    const btnPlay = document.getElementById('btn-play');
    if (btnPlay) {
        btnPlay.addEventListener('click', () => {
            const splash = document.getElementById('splash-screen');
            const mapScreen = document.getElementById('map-screen');

            splash.style.transition = 'opacity 0.5s ease';
            splash.style.opacity = '0';

            setTimeout(() => {
                splash.classList.remove('active');
                // Go to Map first (not directly to game)
                mapScreen.classList.add('active');
                game.init();
            }, 500);
        });
    }

    // Map menu button → open side menu
    document.getElementById('btn-map-menu')?.addEventListener('click', () => {
        document.getElementById('side-menu')?.classList.remove('hidden');
    });

    // Force clear old service worker caches, then register fresh
    if ('serviceWorker' in navigator) {
        // Clear ALL caches first to bust stale content
        caches.keys().then(keys => {
            keys.forEach(key => caches.delete(key));
        });
        // Unregister old SWs, then register fresh
        navigator.serviceWorker.getRegistrations().then(regs => {
            regs.forEach(reg => reg.unregister());
            // Small delay to let unregister complete
            setTimeout(() => {
                navigator.serviceWorker.register('sw.js?v=4').catch(err => {
                    console.log('SW registration failed:', err);
                });
            }, 200);
        });
    }

    window.kiraBiraGame = game;
});
