/* ============================================
   KIRA BIRA - Main Game Engine
   Initializes all systems, manages game state
   ============================================ */

class Game {
    constructor() {
        this.characterManager = new CharacterManager();
        this.aiDesigner = new AIDesigner();
        this.dragSystem = new DragSystem(document.getElementById('game-area'));
        this.ui = new UIController(this);
        this.currentRoom = 'bedroom';
        this.isInitialized = false;
    }

    async init() {
        console.log('🌟 Kira Bira initializing...');

        // Initialize character system
        this.characterManager.init();

        // Try to load saved state
        this.characterManager.load();

        // Load saved room
        const savedRoom = localStorage.getItem('kirabira_room');
        if (savedRoom) this.currentRoom = savedRoom;

        // Initialize drag system
        this.dragSystem.init();
        this.dragSystem.onDrop = (itemData, target) => {
            if (target === 'character') {
                const char = this.characterManager.getActive();
                char.equip(itemData);
                this.renderCharacter();
                this.ui.showWardrobe(this.ui.currentCategory);
                this.showToast(`Equipped ${itemData.name}! 👗`);
            }
        };

        // Initialize UI
        this.ui.init();

        // Render initial state
        this.switchRoom(this.currentRoom);
        this.renderCharacter();

        // Setup expression cycling on character tap
        this._bindCharacterTap();

        this.isInitialized = true;
        console.log('✨ Kira Bira ready!');
    }

    // === CHARACTER RENDERING ===
    renderCharacter() {
        const svgEl = document.getElementById('character-svg');
        if (!svgEl) return;

        const char = this.characterManager.getActive();
        if (!char) return;

        let svgContent = char.render();

        // Add pattern overlays for equipped items with patterns
        let patternDefs = '';
        Object.entries(char.equipped).forEach(([category, item]) => {
            if (item && item.pattern) {
                patternDefs += this.aiDesigner.generatePatternSVG(item.pattern, item.color || '#FF6B9D');
            }
        });

        // Add sparkle effects
        let effectOverlays = '';
        Object.entries(char.equipped).forEach(([category, item]) => {
            if (item && item.effect === 'sparkle') {
                const bounds = this._getItemBounds(category);
                effectOverlays += this.aiDesigner.generateSparkles(bounds);
            }
        });

        // Add effect classes/styles to clothing groups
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
            // Add pattern overlay rectangle
            if (item && item.pattern) {
                const bounds = this._getItemBounds(category);
                svgContent += `
                    <rect x="${bounds.x}" y="${bounds.y}" width="${bounds.width}" height="${bounds.height}" 
                          fill="url(#pattern-${item.pattern})" opacity="0.6" 
                          clip-path="inset(0)" pointer-events="none"/>`;
            }
        });

        svgEl.innerHTML = patternDefs + svgContent + effectOverlays;
    }

    _getItemBounds(category) {
        const bounds = {
            tops: { x: 95, y: 165, width: 110, height: 100 },
            bottoms: { x: 100, y: 275, width: 100, height: 165 },
            dresses: { x: 85, y: 165, width: 130, height: 225 },
            shoes: { x: 85, y: 430, width: 130, height: 30 },
            accessories: { x: 100, y: 0, width: 100, height: 170 },
            hair: { x: 90, y: 15, width: 120, height: 50 },
        };
        return bounds[category] || { x: 100, y: 100, width: 100, height: 100 };
    }

    // === ROOM MANAGEMENT ===
    switchRoom(roomId) {
        this.currentRoom = roomId;
        const roomBg = document.getElementById('room-bg');
        const roomNameEl = document.getElementById('room-name');
        const roomObjects = document.getElementById('room-objects');

        const room = AssetLibrary.rooms.find(r => r.id === roomId);
        if (!room) return;

        // Update background
        roomBg.className = room.cssClass;

        // Update name
        if (roomNameEl) {
            roomNameEl.textContent = room.name;
        }

        // Add room decorations
        if (roomObjects) {
            roomObjects.innerHTML = '';
            const decorations = AssetLibrary.getRoomDecorations(roomId);
            decorations.forEach(deco => {
                const el = document.createElement('div');
                el.style.position = 'absolute';
                el.style.left = deco.x;
                el.style.top = deco.y;
                el.style.pointerEvents = 'none';
                if (deco.type === 'emoji') {
                    el.style.fontSize = (deco.size || 24) + 'px';
                    el.textContent = deco.content;
                }
                roomObjects.appendChild(el);
            });
        }

        localStorage.setItem('kirabira_room', roomId);
    }

    // === EXPRESSION CYCLING ===
    _bindCharacterTap() {
        const charContainer = document.getElementById('character-container');
        if (!charContainer) return;

        const expressions = ['happy', 'surprised', 'sad'];
        let exprIndex = 0;

        charContainer.addEventListener('click', (e) => {
            // Don't cycle during drag
            if (this.dragSystem.isDragging) return;
            
            exprIndex = (exprIndex + 1) % expressions.length;
            const char = this.characterManager.getActive();
            char.setExpression(expressions[exprIndex]);
            this.renderCharacter();

            // Small bounce animation
            charContainer.style.transition = 'transform 0.2s ease';
            charContainer.style.transform = 'translateX(-50%) scale(1.05)';
            setTimeout(() => {
                charContainer.style.transform = 'translateX(-50%) scale(1)';
            }, 200);
        });
    }

    // === SAVE / LOAD ===
    save() {
        this.characterManager.save();
        localStorage.setItem('kirabira_room', this.currentRoom);
    }

    load() {
        this.characterManager.load();
        const room = localStorage.getItem('kirabira_room');
        if (room) this.switchRoom(room);
        this.renderCharacter();
        this.ui.refresh();
    }

    // === SCREENSHOT ===
    async takeScreenshot() {
        try {
            const gameArea = document.getElementById('game-area');
            // Use the SVG character as a basic screenshot approach
            const svgEl = document.getElementById('character-svg');
            const svgData = new XMLSerializer().serializeToString(svgEl);
            const blob = new Blob([svgData], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);

            // Create download link
            const a = document.createElement('a');
            a.href = url;
            a.download = `kirabira_${Date.now()}.svg`;
            a.click();
            URL.revokeObjectURL(url);

            this.showToast('Screenshot saved! 📸');
        } catch (e) {
            console.error('Screenshot failed:', e);
            this.showToast('Screenshot failed 😅');
        }
    }

    // === TOAST NOTIFICATIONS ===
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

    // Splash screen play button
    const btnPlay = document.getElementById('btn-play');
    if (btnPlay) {
        btnPlay.addEventListener('click', () => {
            const splash = document.getElementById('splash-screen');
            const gameScreen = document.getElementById('game-screen');

            splash.style.transition = 'opacity 0.5s ease';
            splash.style.opacity = '0';

            setTimeout(() => {
                splash.classList.remove('active');
                gameScreen.classList.add('active');
                game.init();
            }, 500);
        });
    }

    // Register service worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(err => {
            console.log('SW registration failed:', err);
        });
    }

    // Make game globally available for debugging
    window.kiraBiraGame = game;
});
