/* ============================================
   KIRA BIRA - UI Controller
   Handles all UI events, panel management,
   wardrobe display, designer interface
   ============================================ */

class UIController {
    constructor(game) {
        this.game = game;
        this.currentPanel = 'wardrobe';
        this.currentCategory = 'tops';
        this.selectedDesignerItem = null;
        this.panelExpanded = false;
    }

    init() {
        this._bindPanelTabs();
        this._bindWardrobeCategories();
        this._bindDesigner();
        this._bindTopBar();
        this._bindMenu();
        this._bindPanelDrag();
        this._populateColors();
        this._populatePatterns();
        this._populateScenes();
        this._populateCharacters();

        // Initial wardrobe load
        this.showWardrobe('tops');
    }

    // === PANEL TABS ===
    _bindPanelTabs() {
        document.querySelectorAll('.panel-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const panelId = tab.dataset.panel;
                this._switchPanel(panelId);
            });
        });
    }

    _switchPanel(panelId) {
        // Update tab buttons
        document.querySelectorAll('.panel-tab').forEach(t => t.classList.remove('active'));
        document.querySelector(`.panel-tab[data-panel="${panelId}"]`)?.classList.add('active');

        // Update panel sections
        document.querySelectorAll('.panel-section').forEach(s => s.classList.remove('active'));
        document.getElementById(`${panelId}-panel`)?.classList.add('active');

        this.currentPanel = panelId;
    }

    // === WARDROBE ===
    _bindWardrobeCategories() {
        document.querySelectorAll('.cat-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.dataset.category;
                document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.showWardrobe(cat);
            });
        });
    }

    showWardrobe(category) {
        this.currentCategory = category;
        const container = document.getElementById('wardrobe-items');
        container.innerHTML = '';

        const items = AssetLibrary.getItemsByCategory(category);
        const char = this.game.characterManager.getActive();

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'item-card';
            if (char.isEquipped(item.id)) {
                card.classList.add('equipped');
            }

            // Generate thumbnail SVG
            card.innerHTML = AssetLibrary.generateItemThumbnail(item);

            // Add label
            const label = document.createElement('div');
            label.className = 'item-label';
            label.textContent = item.name;
            card.appendChild(label);

            // Click to equip/unequip
            card.addEventListener('click', () => {
                this._onItemClick(item, card);
            });

            // Make draggable
            this.game.dragSystem.makeDraggable(card, item);

            container.appendChild(card);
        });
    }

    _onItemClick(item, card) {
        const char = this.game.characterManager.getActive();
        char.toggleEquip(item);
        this.game.renderCharacter();
        this.showWardrobe(this.currentCategory);

        // Select for designer
        this.selectedDesignerItem = char.isEquipped(item.id) ? item : null;
        this._updateDesignerPreview();

        // Toast feedback
        if (char.isEquipped(item.id)) {
            this.game.showToast(`Equipped ${item.name}! 👗`);
        } else {
            this.game.showToast(`Removed ${item.name}`);
        }
    }

    // === AI DESIGNER ===
    _bindDesigner() {
        // AI Prompt
        const generateBtn = document.getElementById('btn-ai-generate');
        const promptInput = document.getElementById('ai-prompt');

        if (generateBtn) {
            generateBtn.addEventListener('click', () => this._onAIGenerate());
        }
        if (promptInput) {
            promptInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') this._onAIGenerate();
            });
        }

        // Effect buttons
        document.querySelectorAll('.effect-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const effect = btn.dataset.effect;
                this._applyEffect(effect);
                document.querySelectorAll('.effect-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    _populateColors() {
        const grid = document.getElementById('color-palette');
        if (!grid) return;

        this.game.aiDesigner.colorPalette.forEach(color => {
            const swatch = document.createElement('div');
            swatch.className = 'color-swatch';
            swatch.style.backgroundColor = color;
            swatch.dataset.color = color;
            swatch.addEventListener('click', () => this._applyColor(color));
            grid.appendChild(swatch);
        });
    }

    _populatePatterns() {
        const grid = document.getElementById('pattern-options');
        if (!grid) return;

        this.game.aiDesigner.patterns.forEach(pattern => {
            const btn = document.createElement('button');
            btn.className = 'pattern-btn';
            btn.dataset.pattern = pattern.id;
            btn.textContent = pattern.name;
            btn.addEventListener('click', () => {
                this._applyPattern(pattern.id);
                document.querySelectorAll('.pattern-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
            grid.appendChild(btn);
        });
    }

    _updateDesignerPreview() {
        const preview = document.getElementById('selected-item-preview');
        if (!preview) return;

        if (this.selectedDesignerItem) {
            preview.innerHTML = `
                <span style="font-size: 14px; font-weight: 700; color: var(--purple-dark);">
                    ${this.selectedDesignerItem.name}
                </span>`;
        } else {
            preview.innerHTML = '<span class="placeholder">Tap an item to customize</span>';
        }
    }

    _applyColor(color) {
        const char = this.game.characterManager.getActive();
        
        if (this.selectedDesignerItem) {
            // Apply to specific equipped item
            const cat = this.selectedDesignerItem.category;
            if (char.equipped[cat]) {
                char.recolorItem(cat, color);
                this.game.renderCharacter();
                this.game.showToast('Color applied! 🎨');
            }
        } else {
            // Find first equipped item and recolor it
            const equippedCat = Object.keys(char.equipped).find(k => char.equipped[k]);
            if (equippedCat) {
                char.recolorItem(equippedCat, color);
                this.game.renderCharacter();
                this.game.showToast('Color applied! 🎨');
            } else {
                this.game.showToast('Equip an item first!');
            }
        }

        // Update swatches
        document.querySelectorAll('.color-swatch').forEach(s => {
            s.classList.toggle('selected', s.dataset.color === color);
        });
    }

    _applyPattern(patternId) {
        const char = this.game.characterManager.getActive();
        const cat = this.selectedDesignerItem?.category || Object.keys(char.equipped).find(k => char.equipped[k]);
        
        if (cat && char.equipped[cat]) {
            char.applyPattern(cat, patternId === 'none' ? null : patternId);
            this.game.renderCharacter();
            this.game.showToast(patternId === 'none' ? 'Pattern removed' : `${patternId} pattern applied! ✨`);
        } else {
            this.game.showToast('Equip an item first!');
        }
    }

    _applyEffect(effectId) {
        const char = this.game.characterManager.getActive();
        const cat = this.selectedDesignerItem?.category || Object.keys(char.equipped).find(k => char.equipped[k]);
        
        if (cat && char.equipped[cat]) {
            // Toggle effect
            const current = char.equipped[cat].effect;
            char.applyEffect(cat, current === effectId ? null : effectId);
            this.game.renderCharacter();
            this.game.showToast(`${effectId} effect! ✨`);
        } else {
            this.game.showToast('Equip an item first!');
        }
    }

    _onAIGenerate() {
        const input = document.getElementById('ai-prompt');
        const prompt = input.value.trim();
        if (!prompt) {
            this.game.showToast('Type a design description! 🪄');
            return;
        }

        const char = this.game.characterManager.getActive();
        const cat = this.selectedDesignerItem?.category || Object.keys(char.equipped).find(k => char.equipped[k]);

        if (!cat || !char.equipped[cat]) {
            this.game.showToast('Equip an item first!');
            return;
        }

        // Process the prompt
        const btn = document.getElementById('btn-ai-generate');
        btn.disabled = true;
        btn.textContent = '🪄 Creating...';

        // Simulate a brief "thinking" delay for effect
        setTimeout(() => {
            const design = this.game.aiDesigner.processPrompt(prompt);
            this.game.aiDesigner.applyDesign(char, cat, design);
            this.game.renderCharacter();
            
            btn.disabled = false;
            btn.textContent = '🪄 Create!';
            input.value = '';

            this.game.showToast(`${design.description}🪄`);
        }, 600);
    }

    // === SCENES (replacing old Rooms) ===
    _populateScenes() {
        const grid = document.getElementById('rooms-grid');
        if (!grid) return;
        grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(130px, 1fr))';

        SceneManager.getAllScenes().forEach(scene => {
            const card = document.createElement('div');
            card.className = 'room-card';
            if (scene.id === this.game.currentScene) {
                card.classList.add('active');
            }

            const bgCSS = SceneManager.getSceneThumbnailCSS(scene.id);

            card.innerHTML = `
                <div class="room-preview" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:${bgCSS};">
                    <span style="font-size: 36px;">${scene.icon}</span>
                </div>
                <div class="room-label">${scene.name}</div>
            `;

            card.addEventListener('click', () => {
                this.game.switchScene(scene.id);
                document.querySelectorAll('.room-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            });

            grid.appendChild(card);
        });
    }

    // === CHARACTERS ===
    _populateCharacters() {
        const grid = document.getElementById('characters-grid');
        if (!grid) return;
        grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(90px, 1fr))';
        grid.innerHTML = '';

        this.game.characterManager.getAll().forEach(char => {
            const card = document.createElement('div');
            card.className = 'char-card';
            if (char.id === this.game.characterManager.activeCharId) {
                card.classList.add('active');
            }

            // Mini character preview
            const miniSvg = `<svg viewBox="40 10 220 220" xmlns="http://www.w3.org/2000/svg">
                ${AssetLibrary.generateCharacterSVG(char, {})}
            </svg>`;

            card.innerHTML = `
                ${miniSvg}
                <div class="char-name">${char.name}</div>
            `;

            card.addEventListener('click', () => {
                this.game.characterManager.setActive(char.id);
                // Ensure character is in scene
                char.inScene = true;
                this.game.renderAllCharacters();
                this.showWardrobe(this.currentCategory);
                document.querySelectorAll('.char-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                // Update scene selections
                document.querySelectorAll('.scene-character').forEach(el => {
                    el.classList.toggle('selected', el.dataset.charId === char.id);
                });
                this.game.showToast(`Playing as ${char.name}! 🌟`);
            });

            grid.appendChild(card);
        });
    }

    // === TOP BAR ===
    _bindTopBar() {
        document.getElementById('btn-screenshot')?.addEventListener('click', () => {
            this.game.takeScreenshot();
        });

        document.getElementById('btn-save')?.addEventListener('click', () => {
            this.game.save();
            this.game.showToast('Outfit saved! 💾');
        });
    }

    // === MENU ===
    _bindMenu() {
        const menu = document.getElementById('side-menu');
        
        document.getElementById('btn-menu')?.addEventListener('click', () => {
            menu?.classList.remove('hidden');
        });

        document.getElementById('btn-close-menu')?.addEventListener('click', () => {
            menu?.classList.add('hidden');
        });

        menu?.querySelector('.menu-overlay')?.addEventListener('click', () => {
            menu.classList.add('hidden');
        });

        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.dataset.action;
                this._handleMenuAction(action);
                menu?.classList.add('hidden');
            });
        });
    }

    _handleMenuAction(action) {
        switch (action) {
            case 'new': {
                const char = this.game.characterManager.getActive();
                if (!char) break;
                Object.keys(char.equipped).forEach(k => char.equipped[k] = null);
                this.game.renderCharacter();
                this.showWardrobe(this.currentCategory);
                this.game.showToast('Fresh start! ✨');
                break;
            }
            case 'saved':
                this.game.load();
                this.game.showToast('Outfit loaded! 💫');
                break;
            case 'gallery':
                this.game.showToast('Gallery coming soon! 🖼️');
                break;
            case 'settings':
                this.game.showToast('Settings coming soon! ⚙️');
                break;
        }
    }

    // === PANEL DRAG ===
    _bindPanelDrag() {
        const handle = document.getElementById('panel-drag-handle');
        const panel = document.getElementById('bottom-panel');
        if (!handle || !panel) return;

        let startY = 0;
        let startHeight = 0;

        handle.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            startY = e.clientY;
            startHeight = panel.offsetHeight;
            handle.setPointerCapture(e.pointerId);
        });

        handle.addEventListener('pointermove', (e) => {
            if (!handle.hasPointerCapture(e.pointerId)) return;
            const delta = startY - e.clientY;
            const newHeight = Math.max(60, Math.min(window.innerHeight * 0.7, startHeight + delta));
            panel.style.height = newHeight + 'px';
        });

        handle.addEventListener('pointerup', (e) => {
            handle.releasePointerCapture(e.pointerId);
            // Snap to states
            const h = panel.offsetHeight;
            const vh = window.innerHeight;
            if (h < 100) {
                panel.style.height = '60px';
                panel.classList.add('collapsed');
                panel.classList.remove('expanded');
            } else if (h > vh * 0.5) {
                panel.style.height = '60vh';
                panel.classList.add('expanded');
                panel.classList.remove('collapsed');
            } else {
                panel.style.height = 'var(--panel-height)';
                panel.classList.remove('collapsed', 'expanded');
            }
        });
    }

    // Refresh all displays
    refresh() {
        this.showWardrobe(this.currentCategory);
        this._updateDesignerPreview();
    }
}
