/* ============================================
   KIRA BIRA - Landscape / Scene Generator
   Rich procedural SVG environments with
   interactive furniture and scene objects
   ============================================ */

const SceneManager = {
    currentSceneId: 'bedroom',
    sceneObjects: [],
    placedCharacters: new Map(),

    get scenes() {
        return {
            bedroom: {
                id: 'bedroom',
                name: 'Bedroom',
                icon: '🛏️',
                bgGradient: ['#FFE4F0', '#FFF0F5', '#FFDEE8'],
                floor: { color: '#F0D4C8', pattern: 'wood' },
                wall: { color: '#FFF0F5', trim: '#FFB3D1' },
                generate: (w, h) => this._generateBedroom(w, h),
                objects: ['bed', 'dresser', 'mirror', 'lamp', 'teddy', 'rug', 'bookshelf', 'pillow'],
            },
            kitchen: {
                id: 'kitchen',
                name: 'Kitchen',
                icon: '🍳',
                bgGradient: ['#FFF8DC', '#FAEBD7', '#FFE4C4'],
                floor: { color: '#D4A76A', pattern: 'tile' },
                wall: { color: '#FFF8DC', trim: '#DEB887' },
                generate: (w, h) => this._generateKitchen(w, h),
                objects: ['stove', 'fridge', 'table', 'chair', 'cake', 'pot', 'apple', 'cup'],
            },
            garden: {
                id: 'garden',
                name: 'Garden',
                icon: '🌸',
                bgGradient: ['#87CEEB', '#B0E0E6', '#98FB98'],
                floor: { color: '#7CCD7C', pattern: 'grass' },
                wall: null,
                generate: (w, h) => this._generateGarden(w, h),
                objects: ['tree', 'flower1', 'flower2', 'butterfly', 'bench', 'pond', 'birdhouse', 'watering_can'],
            },
            beach: {
                id: 'beach',
                name: 'Beach',
                icon: '🏖️',
                bgGradient: ['#87CEEB', '#B0E0E6', '#F0E68C'],
                floor: { color: '#F4D03F', pattern: 'sand' },
                wall: null,
                generate: (w, h) => this._generateBeach(w, h),
                objects: ['umbrella', 'sandcastle', 'surfboard', 'shell', 'crab', 'bucket', 'towel', 'starfish'],
            },
            castle: {
                id: 'castle',
                name: 'Castle',
                icon: '🏰',
                bgGradient: ['#DDA0DD', '#E6E6FA', '#F0E6FF'],
                floor: { color: '#C0C0C0', pattern: 'stone' },
                wall: { color: '#E6E6FA', trim: '#DDA0DD' },
                generate: (w, h) => this._generateCastle(w, h),
                objects: ['throne', 'banner', 'shield', 'candelabra', 'treasure', 'armor', 'crown_display', 'tapestry'],
            },
            space: {
                id: 'space',
                name: 'Space Station',
                icon: '🚀',
                bgGradient: ['#0D0221', '#1A0536', '#2D1B69'],
                floor: { color: '#2D2D4E', pattern: 'metal' },
                wall: { color: '#1A1A3E', trim: '#4A4AFF' },
                generate: (w, h) => this._generateSpace(w, h),
                objects: ['control_panel', 'window', 'plant_pod', 'robot', 'star_map', 'helmet', 'food_dispenser', 'ufo_model'],
            },
        };
    },

    getScene(id) {
        return this.scenes[id] || this.scenes.bedroom;
    },

    getAllScenes() {
        return Object.values(this.scenes);
    },

    // Generate full scene SVG
    renderScene(sceneId, width, height) {
        const scene = this.getScene(sceneId);
        this.currentSceneId = sceneId;
        return scene.generate(width, height);
    },

    // ========== SCENE GENERATORS ==========

    _generateBedroom(w, h) {
        const floorY = h * 0.55;
        return `
        <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
            <defs>
                ${this._woodPattern()}
                ${this._shadowFilter()}
            </defs>
            <!-- Wall -->
            <rect x="0" y="0" width="${w}" height="${floorY}" fill="#FFF0F5"/>
            <!-- Wallpaper pattern - subtle hearts -->
            ${this._wallpaperHearts(w, floorY)}
            <!-- Wall trim -->
            <rect x="0" y="${floorY - 8}" width="${w}" height="8" fill="#FFB3D1" rx="2"/>
            <!-- Floor -->
            <rect x="0" y="${floorY}" width="${w}" height="${h - floorY}" fill="url(#wood-pattern)"/>
            <!-- Baseboard -->
            <rect x="0" y="${floorY}" width="${w}" height="6" fill="#E8B4B8"/>

            <!-- Window -->
            ${this._drawWindow(w * 0.15, floorY * 0.1, 100, 120)}
            
            <!-- Rug -->
            <ellipse cx="${w * 0.5}" cy="${h * 0.78}" rx="${w * 0.28}" ry="${h * 0.08}" fill="#FFB3D1" opacity="0.5"/>
            <ellipse cx="${w * 0.5}" cy="${h * 0.78}" rx="${w * 0.24}" ry="${h * 0.06}" fill="#FF6B9D" opacity="0.3"/>
            
            <!-- Bed -->
            ${this._drawBed(w * 0.62, floorY - 8, 180, 130)}
            
            <!-- Dresser -->
            ${this._drawDresser(w * 0.02, floorY - 8, 80, 100)}
            
            <!-- Lamp -->
            ${this._drawLamp(w * 0.05, floorY - 108, 30)}
            
            <!-- Bookshelf -->
            ${this._drawBookshelf(w * 0.88, floorY * 0.15, 60, floorY * 0.78)}

            <!-- Teddy on bed -->
            ${this._drawTeddy(w * 0.72, floorY - 70, 30)}
            
            <!-- Picture frames on wall -->
            ${this._drawPictureFrame(w * 0.4, floorY * 0.15, 50, 40, '#C084FC')}
            ${this._drawPictureFrame(w * 0.55, floorY * 0.22, 35, 35, '#60A5FA')}
            
            <!-- Stars / fairy lights -->
            ${this._fairyLights(w * 0.3, floorY * 0.05, w * 0.4)}
        </svg>`;
    },

    _generateKitchen(w, h) {
        const floorY = h * 0.55;
        return `
        <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
            <defs>
                ${this._tilePattern()}
                ${this._shadowFilter()}
            </defs>
            <!-- Wall -->
            <rect x="0" y="0" width="${w}" height="${floorY}" fill="#FFF8DC"/>
            <!-- Tile backsplash -->
            <rect x="0" y="${floorY * 0.5}" width="${w}" height="${floorY * 0.5}" fill="#FAEBD7"/>
            ${this._backsplashTiles(w, floorY * 0.5, floorY)}
            <!-- Wall trim -->
            <rect x="0" y="${floorY - 6}" width="${w}" height="6" fill="#DEB887" rx="1"/>
            <!-- Floor -->
            <rect x="0" y="${floorY}" width="${w}" height="${h - floorY}" fill="url(#tile-pattern)"/>
            
            <!-- Counter/Cabinets -->
            ${this._drawCounter(0, floorY * 0.55, w * 0.4, floorY * 0.45)}
            ${this._drawCounter(w * 0.7, floorY * 0.55, w * 0.3, floorY * 0.45)}
            
            <!-- Stove -->
            ${this._drawStove(w * 0.08, floorY * 0.35, 80, floorY * 0.2)}
            
            <!-- Fridge -->
            ${this._drawFridge(w * 0.78, floorY * 0.08, 70, floorY * 0.9)}
            
            <!-- Table -->
            ${this._drawTable(w * 0.4, floorY + 10, 120, 80)}
            
            <!-- Window -->
            ${this._drawWindow(w * 0.45, floorY * 0.05, 80, 80)}
            
            <!-- Hanging pots -->
            ${this._drawHangingPot(w * 0.25, floorY * 0.12, 20, '#E74C3C')}
            ${this._drawHangingPot(w * 0.32, floorY * 0.08, 18, '#3498DB')}
            
            <!-- Cake on counter -->
            ${this._drawCake(w * 0.18, floorY * 0.45, 25)}
        </svg>`;
    },

    _generateGarden(w, h) {
        const groundY = h * 0.5;
        return `
        <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
            <defs>
                ${this._shadowFilter()}
            </defs>
            <!-- Sky -->
            <rect x="0" y="0" width="${w}" height="${groundY}" fill="url(#sky-grad)"/>
            <defs>
                <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#87CEEB"/>
                    <stop offset="100%" stop-color="#B8E8FF"/>
                </linearGradient>
                <linearGradient id="grass-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#7CCD7C"/>
                    <stop offset="100%" stop-color="#5BAD5B"/>
                </linearGradient>
            </defs>
            <!-- Clouds -->
            ${this._drawCloud(w * 0.15, h * 0.08, 60)}
            ${this._drawCloud(w * 0.6, h * 0.05, 80)}
            ${this._drawCloud(w * 0.85, h * 0.12, 50)}
            <!-- Sun -->
            <circle cx="${w * 0.88}" cy="${h * 0.1}" r="30" fill="#FDE047" opacity="0.9"/>
            <circle cx="${w * 0.88}" cy="${h * 0.1}" r="38" fill="#FDE047" opacity="0.2"/>
            
            <!-- Hills -->
            <ellipse cx="${w * 0.2}" cy="${groundY}" rx="${w * 0.35}" ry="${h * 0.12}" fill="#8FD88F"/>
            <ellipse cx="${w * 0.75}" cy="${groundY}" rx="${w * 0.4}" ry="${h * 0.1}" fill="#7CCD7C"/>
            
            <!-- Ground -->
            <rect x="0" y="${groundY}" width="${w}" height="${h - groundY}" fill="url(#grass-grad)"/>
            
            <!-- Path -->
            <path d="M${w * 0.45} ${groundY} Q${w * 0.5} ${h * 0.65} ${w * 0.48} ${h}" 
                  fill="none" stroke="#D4A76A" stroke-width="30" stroke-linecap="round" opacity="0.6"/>
            <path d="M${w * 0.45} ${groundY} Q${w * 0.5} ${h * 0.65} ${w * 0.48} ${h}" 
                  fill="none" stroke="#E8C9A0" stroke-width="20" stroke-linecap="round" opacity="0.4"/>
            
            <!-- Big tree -->
            ${this._drawTree(w * 0.12, groundY - 20, 120)}
            
            <!-- Flowers -->
            ${this._drawFlower(w * 0.3, groundY + 20, 15, '#FF69B4')}
            ${this._drawFlower(w * 0.35, groundY + 35, 12, '#FDE047')}
            ${this._drawFlower(w * 0.65, groundY + 15, 14, '#C084FC')}
            ${this._drawFlower(w * 0.72, groundY + 30, 11, '#FF6B9D')}
            ${this._drawFlower(w * 0.8, groundY + 18, 13, '#60A5FA')}
            
            <!-- Pond -->
            <ellipse cx="${w * 0.78}" cy="${h * 0.72}" rx="55" ry="25" fill="#87CEEB" opacity="0.6"/>
            <ellipse cx="${w * 0.78}" cy="${h * 0.72}" rx="45" ry="18" fill="#B0E0E6" opacity="0.5"/>
            
            <!-- Bench -->
            ${this._drawBench(w * 0.42, groundY + 50, 70)}
            
            <!-- Butterflies -->
            ${this._drawButterfly(w * 0.25, groundY - 40, '#FF69B4')}
            ${this._drawButterfly(w * 0.6, groundY - 60, '#C084FC')}
            
            <!-- Fence -->
            ${this._drawFence(0, groundY - 5, w, 35)}
        </svg>`;
    },

    _generateBeach(w, h) {
        const waterY = h * 0.35;
        const sandY = h * 0.5;
        return `
        <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
            <defs>
                ${this._shadowFilter()}
                <linearGradient id="ocean-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#2196F3"/>
                    <stop offset="100%" stop-color="#64B5F6"/>
                </linearGradient>
                <linearGradient id="sand-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#F4D03F"/>
                    <stop offset="100%" stop-color="#DEB887"/>
                </linearGradient>
            </defs>
            <!-- Sky -->
            <rect x="0" y="0" width="${w}" height="${waterY}" fill="#87CEEB"/>
            <!-- Sun -->
            <circle cx="${w * 0.8}" cy="${h * 0.1}" r="35" fill="#FDE047"/>
            <circle cx="${w * 0.8}" cy="${h * 0.1}" r="45" fill="#FDE047" opacity="0.2"/>
            <!-- Clouds -->
            ${this._drawCloud(w * 0.1, h * 0.06, 55)}
            ${this._drawCloud(w * 0.45, h * 0.03, 70)}
            
            <!-- Ocean -->
            <rect x="0" y="${waterY}" width="${w}" height="${sandY - waterY + 20}" fill="url(#ocean-grad)"/>
            <!-- Waves -->
            <path d="M0 ${sandY - 5} Q${w * 0.1} ${sandY - 15} ${w * 0.2} ${sandY - 5} Q${w * 0.3} ${sandY + 5} ${w * 0.4} ${sandY - 5} Q${w * 0.5} ${sandY - 15} ${w * 0.6} ${sandY - 5} Q${w * 0.7} ${sandY + 5} ${w * 0.8} ${sandY - 5} Q${w * 0.9} ${sandY - 15} ${w} ${sandY - 5}" 
                  fill="#B0E0E6" opacity="0.5"/>
            
            <!-- Sand -->
            <rect x="0" y="${sandY}" width="${w}" height="${h - sandY}" fill="url(#sand-grad)"/>
            
            <!-- Beach umbrella -->
            ${this._drawUmbrella(w * 0.25, sandY + 10, 80)}
            
            <!-- Sandcastle -->
            ${this._drawSandcastle(w * 0.6, sandY + h * 0.2, 50)}
            
            <!-- Surfboard -->
            ${this._drawSurfboard(w * 0.85, sandY + 20, 25, 80)}
            
            <!-- Shells -->
            <text x="${w * 0.4}" y="${sandY + 50}" font-size="16">🐚</text>
            <text x="${w * 0.52}" y="${sandY + 70}" font-size="12">🐚</text>
            
            <!-- Beach towel -->
            <rect x="${w * 0.15}" y="${sandY + 40}" width="60" height="30" rx="3" fill="#FF6B9D" opacity="0.7"/>
            <rect x="${w * 0.15}" y="${sandY + 48}" width="60" height="5" rx="1" fill="#FDE047" opacity="0.5"/>
            <rect x="${w * 0.15}" y="${sandY + 58}" width="60" height="5" rx="1" fill="#60A5FA" opacity="0.5"/>
            
            <!-- Palm tree -->
            ${this._drawPalmTree(w * 0.05, sandY - 20, 110)}
            
            <!-- Crab -->
            <text x="${w * 0.7}" y="${sandY + 55}" font-size="20" class="scene-object" data-object="crab">🦀</text>
            
            <!-- Starfish -->
            <text x="${w * 0.45}" y="${h * 0.88}" font-size="18">⭐</text>
        </svg>`;
    },

    _generateCastle(w, h) {
        const floorY = h * 0.52;
        return `
        <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
            <defs>
                ${this._stonePattern()}
                ${this._shadowFilter()}
            </defs>
            <!-- Wall -->
            <rect x="0" y="0" width="${w}" height="${floorY}" fill="#E6E6FA"/>
            <!-- Stone texture -->
            ${this._stoneWall(w, floorY)}
            <!-- Arched window -->
            ${this._drawArchWindow(w * 0.4, floorY * 0.08, 90, 130)}
            
            <!-- Floor -->
            <rect x="0" y="${floorY}" width="${w}" height="${h - floorY}" fill="url(#stone-pattern)"/>
            <!-- Red carpet -->
            <rect x="${w * 0.35}" y="${floorY}" width="${w * 0.3}" height="${h - floorY}" fill="#8B0000" opacity="0.5"/>
            <rect x="${w * 0.36}" y="${floorY}" width="${w * 0.28}" height="${h - floorY}" fill="#DC143C" opacity="0.3"/>
            
            <!-- Throne -->
            ${this._drawThrone(w * 0.4, floorY - 10, 90, 130)}

            <!-- Banners -->
            ${this._drawBanner(w * 0.08, floorY * 0.05, 35, 100, '#8B0000')}
            ${this._drawBanner(w * 0.88, floorY * 0.05, 35, 100, '#00008B')}
            
            <!-- Candelabra -->
            ${this._drawCandelabra(w * 0.15, floorY * 0.25, 30, 60)}
            ${this._drawCandelabra(w * 0.8, floorY * 0.25, 30, 60)}
            
            <!-- Treasure chest -->
            ${this._drawTreasure(w * 0.75, floorY + 30, 55, 40)}
            
            <!-- Shield on wall -->
            ${this._drawShield(w * 0.2, floorY * 0.3, 35)}
            ${this._drawShield(w * 0.75, floorY * 0.3, 35)}
            
            <!-- Torches -->
            <text x="${w * 0.03}" y="${floorY * 0.5}" font-size="28">🔥</text>
            <text x="${w * 0.92}" y="${floorY * 0.5}" font-size="28">🔥</text>
        </svg>`;
    },

    _generateSpace(w, h) {
        const floorY = h * 0.58;
        return `
        <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
            <defs>
                ${this._metalPattern()}
                ${this._shadowFilter()}
            </defs>
            <!-- Space background -->
            <rect x="0" y="0" width="${w}" height="${h}" fill="#0D0221"/>
            <!-- Stars through viewport -->
            ${this._starField(w, floorY)}
            
            <!-- Station walls -->
            <rect x="0" y="0" width="${w * 0.08}" height="${h}" fill="#2D2D4E"/>
            <rect x="${w * 0.92}" y="0" width="${w * 0.08}" height="${h}" fill="#2D2D4E"/>
            <rect x="0" y="0" width="${w}" height="${h * 0.06}" fill="#2D2D4E"/>
            
            <!-- LED strips -->
            <rect x="${w * 0.08}" y="${h * 0.058}" width="${w * 0.84}" height="3" fill="#4A4AFF" opacity="0.7"/>
            <rect x="${w * 0.08}" y="${floorY - 3}" width="${w * 0.84}" height="3" fill="#4A4AFF" opacity="0.5"/>
            
            <!-- Floor -->
            <rect x="0" y="${floorY}" width="${w}" height="${h - floorY}" fill="url(#metal-pattern)"/>
            
            <!-- Viewport/Window -->
            ${this._drawViewport(w * 0.3, h * 0.08, w * 0.4, floorY * 0.7)}
            
            <!-- Control panel -->
            ${this._drawControlPanel(w * 0.1, floorY * 0.65, w * 0.15, floorY * 0.3)}
            
            <!-- Plant pod -->
            ${this._drawPlantPod(w * 0.82, floorY - 60, 35, 55)}
            
            <!-- Robot -->
            <text x="${w * 0.78}" y="${floorY + 50}" font-size="36" class="scene-object" data-object="robot">🤖</text>
            
            <!-- Planet in viewport -->
            <circle cx="${w * 0.55}" cy="${h * 0.25}" r="25" fill="#FF6347" opacity="0.5"/>
            <circle cx="${w * 0.55}" cy="${h * 0.25}" r="25" fill="none" stroke="#FF8C69" stroke-width="1" opacity="0.5"/>
            <!-- Moon -->
            <circle cx="${w * 0.38}" cy="${h * 0.18}" r="8" fill="#F5F5DC" opacity="0.7"/>
            
            <!-- Floating items -->
            <text x="${w * 0.15}" y="${floorY + 60}" font-size="22">🧑‍🚀</text>
        </svg>`;
    },

    // ========== DRAWING HELPERS ==========

    _shadowFilter() {
        return `<filter id="shadow"><feDropShadow dx="2" dy="3" stdDeviation="2" flood-opacity="0.15"/></filter>`;
    },

    _woodPattern() {
        return `
        <pattern id="wood-pattern" patternUnits="userSpaceOnUse" width="40" height="20">
            <rect width="40" height="20" fill="#D4A76A"/>
            <rect x="0" y="0" width="40" height="1" fill="#C49B5F" opacity="0.3"/>
            <rect x="0" y="8" width="40" height="1" fill="#C49B5F" opacity="0.2"/>
            <rect x="0" y="16" width="40" height="1" fill="#C49B5F" opacity="0.3"/>
            <rect x="20" y="0" width="1" height="20" fill="#C49B5F" opacity="0.1"/>
        </pattern>`;
    },

    _tilePattern() {
        return `
        <pattern id="tile-pattern" patternUnits="userSpaceOnUse" width="30" height="30">
            <rect width="30" height="30" fill="#FAEBD7"/>
            <rect x="0" y="0" width="14" height="14" fill="#F5E6D3" rx="1"/>
            <rect x="16" y="16" width="14" height="14" fill="#F5E6D3" rx="1"/>
            <rect x="0" y="0" width="30" height="1" fill="#E8D5C4" opacity="0.3"/>
            <rect x="0" y="15" width="30" height="1" fill="#E8D5C4" opacity="0.3"/>
        </pattern>`;
    },

    _stonePattern() {
        return `
        <pattern id="stone-pattern" patternUnits="userSpaceOnUse" width="50" height="30">
            <rect width="50" height="30" fill="#C0C0C0"/>
            <rect x="2" y="2" width="22" height="12" rx="2" fill="#B0B0B0" stroke="#A0A0A0" stroke-width="0.5"/>
            <rect x="26" y="2" width="22" height="12" rx="2" fill="#B8B8B8" stroke="#A0A0A0" stroke-width="0.5"/>
            <rect x="14" y="16" width="22" height="12" rx="2" fill="#B0B0B0" stroke="#A0A0A0" stroke-width="0.5"/>
        </pattern>`;
    },

    _metalPattern() {
        return `
        <pattern id="metal-pattern" patternUnits="userSpaceOnUse" width="20" height="20">
            <rect width="20" height="20" fill="#3D3D5C"/>
            <rect x="0" y="0" width="20" height="1" fill="#4D4D6C" opacity="0.3"/>
            <rect x="0" y="10" width="20" height="1" fill="#2D2D4C" opacity="0.3"/>
            <circle cx="10" cy="5" r="0.5" fill="#5D5D7C" opacity="0.3"/>
        </pattern>`;
    },

    _wallpaperHearts(w, h) {
        let hearts = '';
        for (let x = 20; x < w; x += 50) {
            for (let y = 20; y < h; y += 50) {
                hearts += `<text x="${x}" y="${y}" font-size="8" fill="#FFB3D1" opacity="0.3">♥</text>`;
            }
        }
        return hearts;
    },

    _backsplashTiles(w, startY, endY) {
        let tiles = '';
        const tileSize = 20;
        for (let x = 0; x < w; x += tileSize + 2) {
            for (let y = startY; y < endY; y += tileSize + 2) {
                const colors = ['#FFFFFF', '#FFF8DC', '#FAEBD7'];
                const c = colors[Math.floor((x + y) / 22) % 3];
                tiles += `<rect x="${x}" y="${y}" width="${tileSize}" height="${tileSize}" rx="1" fill="${c}" stroke="#E8D5C4" stroke-width="0.5" opacity="0.5"/>`;
            }
        }
        return tiles;
    },

    _stoneWall(w, h) {
        let stones = '';
        for (let y = 10; y < h - 20; y += 35) {
            for (let x = (y % 70 === 10 ? 0 : 25); x < w; x += 55) {
                const sw = 45 + Math.random() * 10;
                const sh = 25 + Math.random() * 5;
                stones += `<rect x="${x}" y="${y}" width="${sw}" height="${sh}" rx="3" 
                           fill="none" stroke="#D0D0E8" stroke-width="0.8" opacity="0.4"/>`;
            }
        }
        return stones;
    },

    _starField(w, h) {
        let stars = '';
        for (let i = 0; i < 30; i++) {
            const x = w * 0.1 + Math.random() * w * 0.8;
            const y = h * 0.08 + Math.random() * (h * 0.45);
            const r = 0.5 + Math.random() * 1.5;
            const o = 0.3 + Math.random() * 0.7;
            stars += `<circle cx="${x}" cy="${y}" r="${r}" fill="white" opacity="${o}"/>`;
        }
        return stars;
    },

    _fairyLights(x, y, width) {
        let lights = '';
        const colors = ['#FF6B9D', '#FDE047', '#60A5FA', '#6EE7B7', '#C084FC'];
        for (let i = 0; i < 8; i++) {
            const lx = x + (width / 8) * i;
            const ly = y + Math.sin(i * 0.8) * 8;
            const c = colors[i % colors.length];
            lights += `<circle cx="${lx}" cy="${ly}" r="3" fill="${c}" opacity="0.8"/>`;
            if (i < 7) {
                const nlx = x + (width / 8) * (i + 1);
                const nly = y + Math.sin((i + 1) * 0.8) * 8;
                lights += `<line x1="${lx}" y1="${ly}" x2="${nlx}" y2="${nly}" stroke="#666" stroke-width="0.5" opacity="0.4"/>`;
            }
        }
        return lights;
    },

    // ---- Furniture / Objects drawing helpers ----

    _drawWindow(x, y, w, h) {
        return `
        <g filter="url(#shadow)">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#87CEEB"/>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="none" stroke="white" stroke-width="4"/>
            <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="white" stroke-width="3"/>
            <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="white" stroke-width="3"/>
            <!-- Curtains -->
            <path d="M${x - 8} ${y - 5} Q${x + w * 0.2} ${y + h * 0.3} ${x - 5} ${y + h + 5}" fill="#FFB3D1" opacity="0.6"/>
            <path d="M${x + w + 8} ${y - 5} Q${x + w * 0.8} ${y + h * 0.3} ${x + w + 5} ${y + h + 5}" fill="#FFB3D1" opacity="0.6"/>
            <!-- Curtain rod -->
            <line x1="${x - 12}" y1="${y - 5}" x2="${x + w + 12}" y2="${y - 5}" stroke="#C084FC" stroke-width="3" stroke-linecap="round"/>
        </g>`;
    },

    _drawArchWindow(x, y, w, h) {
        return `
        <g filter="url(#shadow)">
            <path d="M${x} ${y + h * 0.4} Q${x} ${y} ${x + w / 2} ${y} Q${x + w} ${y} ${x + w} ${y + h * 0.4} L${x + w} ${y + h} L${x} ${y + h} Z" 
                  fill="#87CEEB"/>
            <path d="M${x} ${y + h * 0.4} Q${x} ${y} ${x + w / 2} ${y} Q${x + w} ${y} ${x + w} ${y + h * 0.4} L${x + w} ${y + h} L${x} ${y + h} Z" 
                  fill="none" stroke="#DDA0DD" stroke-width="5"/>
            <line x1="${x + w / 2}" y1="${y + 5}" x2="${x + w / 2}" y2="${y + h}" stroke="#DDA0DD" stroke-width="3"/>
            <line x1="${x}" y1="${y + h * 0.5}" x2="${x + w}" y2="${y + h * 0.5}" stroke="#DDA0DD" stroke-width="3"/>
            <!-- Stars visible through window -->
            <circle cx="${x + w * 0.3}" cy="${y + h * 0.25}" r="2" fill="#FDE047" opacity="0.6"/>
            <circle cx="${x + w * 0.7}" cy="${y + h * 0.18}" r="1.5" fill="#FDE047" opacity="0.4"/>
        </g>`;
    },

    _drawBed(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="bed">
            <!-- Bed frame -->
            <rect x="${x}" y="${y - h + 20}" width="${w}" height="${h}" rx="8" fill="#E8B4B8" stroke="#D4A0A4" stroke-width="2"/>
            <!-- Mattress -->
            <rect x="${x + 5}" y="${y - h + 25}" width="${w - 10}" height="${h - 25}" rx="6" fill="white"/>
            <!-- Blanket -->
            <rect x="${x + 5}" y="${y - h * 0.4}" width="${w - 10}" height="${h * 0.4 - 5}" rx="6" fill="#FFB3D1"/>
            <rect x="${x + 5}" y="${y - h * 0.4}" width="${w - 10}" height="8" rx="3" fill="#FF6B9D" opacity="0.5"/>
            <!-- Pillow -->
            <ellipse cx="${x + 35}" cy="${y - h + 45}" rx="25" ry="12" fill="#FFF0F5" stroke="#FFB3D1" stroke-width="1"/>
            <ellipse cx="${x + w - 35}" cy="${y - h + 45}" rx="25" ry="12" fill="#FFF0F5" stroke="#FFB3D1" stroke-width="1"/>
            <!-- Headboard -->
            <rect x="${x - 3}" y="${y - h}" width="${w + 6}" height="25" rx="10" fill="#C084FC" stroke="#9333EA" stroke-width="1.5"/>
        </g>`;
    },

    _drawDresser(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="dresser">
            <rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="5" fill="#DDA0DD" stroke="#C084FC" stroke-width="1.5"/>
            <!-- Drawers -->
            <rect x="${x + 5}" y="${y - h + 8}" width="${w - 10}" height="${h * 0.28}" rx="3" fill="#E8C5E8" stroke="#C084FC" stroke-width="0.8"/>
            <circle cx="${x + w / 2}" cy="${y - h + 8 + h * 0.14}" r="3" fill="#C084FC"/>
            <rect x="${x + 5}" y="${y - h * 0.58}" width="${w - 10}" height="${h * 0.28}" rx="3" fill="#E8C5E8" stroke="#C084FC" stroke-width="0.8"/>
            <circle cx="${x + w / 2}" cy="${y - h * 0.58 + h * 0.14}" r="3" fill="#C084FC"/>
            <rect x="${x + 5}" y="${y - h * 0.25}" width="${w - 10}" height="${h * 0.22}" rx="3" fill="#E8C5E8" stroke="#C084FC" stroke-width="0.8"/>
            <circle cx="${x + w / 2}" cy="${y - h * 0.25 + h * 0.11}" r="3" fill="#C084FC"/>
        </g>`;
    },

    _drawLamp(x, y, size) {
        return `
        <g class="scene-furniture" data-furniture="lamp">
            <!-- Shade -->
            <path d="M${x - size * 0.6} ${y} L${x - size * 0.3} ${y - size} L${x + size * 0.3} ${y - size} L${x + size * 0.6} ${y} Z" 
                  fill="#FDE047" opacity="0.8" stroke="#D4AC0D" stroke-width="1"/>
            <!-- Base -->
            <rect x="${x - 4}" y="${y}" width="8" height="${size * 1.2}" fill="#C084FC" rx="2"/>
            <ellipse cx="${x}" cy="${y + size * 1.2}" rx="${size * 0.4}" ry="5" fill="#9333EA"/>
            <!-- Glow -->
            <ellipse cx="${x}" cy="${y - size * 0.3}" rx="${size * 0.8}" ry="${size * 0.6}" fill="#FDE047" opacity="0.1"/>
        </g>`;
    },

    _drawBookshelf(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="bookshelf">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#8B6914" stroke="#6B4F12" stroke-width="1.5"/>
            ${this._bookshelfBooks(x + 4, y + 5, w - 8, h)}
        </g>`;
    },

    _bookshelfBooks(x, y, w, h) {
        const colors = ['#E74C3C', '#3498DB', '#27AE60', '#F39C12', '#9B59B6', '#1ABC9C', '#E91E63'];
        let books = '';
        const shelfCount = 4;
        const shelfH = h / shelfCount;
        for (let s = 0; s < shelfCount; s++) {
            const sy = y + s * shelfH;
            // Shelf plank
            books += `<rect x="${x - 2}" y="${sy + shelfH - 4}" width="${w + 4}" height="4" fill="#6B4F12"/>`;
            let bx = x;
            while (bx < x + w - 5) {
                const bw = 5 + Math.random() * 8;
                const bh = shelfH * 0.6 + Math.random() * shelfH * 0.25;
                const c = colors[Math.floor(Math.random() * colors.length)];
                books += `<rect x="${bx}" y="${sy + shelfH - 4 - bh}" width="${bw}" height="${bh}" rx="1" fill="${c}" opacity="0.8"/>`;
                bx += bw + 1;
            }
        }
        return books;
    },

    _drawTeddy(x, y, size) {
        return `
        <g class="scene-object" data-object="teddy">
            <circle cx="${x}" cy="${y}" r="${size}" fill="#DEB887" stroke="#C49B5F" stroke-width="1.5"/>
            <circle cx="${x - size * 0.5}" cy="${y - size * 0.7}" r="${size * 0.35}" fill="#DEB887" stroke="#C49B5F" stroke-width="1"/>
            <circle cx="${x + size * 0.5}" cy="${y - size * 0.7}" r="${size * 0.35}" fill="#DEB887" stroke="#C49B5F" stroke-width="1"/>
            <circle cx="${x - size * 0.25}" cy="${y - size * 0.15}" r="2" fill="#1A1A2E"/>
            <circle cx="${x + size * 0.25}" cy="${y - size * 0.15}" r="2" fill="#1A1A2E"/>
            <ellipse cx="${x}" cy="${y + size * 0.15}" rx="4" ry="3" fill="#1A1A2E"/>
        </g>`;
    },

    _drawPictureFrame(x, y, w, h, color) {
        return `
        <g filter="url(#shadow)">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${color}" opacity="0.3"/>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${color}" stroke-width="3"/>
        </g>`;
    },

    _drawCloud(x, y, size) {
        const r = size * 0.3;
        return `
        <g opacity="0.8">
            <circle cx="${x}" cy="${y}" r="${r}" fill="white"/>
            <circle cx="${x + r}" cy="${y - r * 0.3}" r="${r * 1.2}" fill="white"/>
            <circle cx="${x + r * 2}" cy="${y}" r="${r}" fill="white"/>
            <circle cx="${x + r * 0.5}" cy="${y + r * 0.2}" r="${r * 0.8}" fill="white"/>
            <circle cx="${x + r * 1.5}" cy="${y + r * 0.2}" r="${r * 0.9}" fill="white"/>
        </g>`;
    },

    _drawTree(x, y, size) {
        const trunkW = size * 0.15;
        const trunkH = size * 0.4;
        return `
        <g class="scene-furniture" data-furniture="tree">
            <!-- Trunk -->
            <rect x="${x - trunkW / 2}" y="${y - trunkH}" width="${trunkW}" height="${trunkH + 10}" rx="4" fill="#8B6914" stroke="#6B4F12" stroke-width="1"/>
            <!-- Foliage -->
            <circle cx="${x}" cy="${y - trunkH - size * 0.2}" r="${size * 0.3}" fill="#27AE60"/>
            <circle cx="${x - size * 0.2}" cy="${y - trunkH - size * 0.1}" r="${size * 0.25}" fill="#2ECC71"/>
            <circle cx="${x + size * 0.2}" cy="${y - trunkH - size * 0.1}" r="${size * 0.25}" fill="#2ECC71"/>
            <circle cx="${x}" cy="${y - trunkH - size * 0.35}" r="${size * 0.22}" fill="#27AE60"/>
        </g>`;
    },

    _drawFlower(x, y, size, color) {
        return `
        <g class="scene-object" data-object="flower">
            <line x1="${x}" y1="${y}" x2="${x}" y2="${y + size * 1.5}" stroke="#27AE60" stroke-width="2"/>
            <circle cx="${x}" cy="${y}" r="${size * 0.4}" fill="${color}"/>
            <circle cx="${x - size * 0.35}" cy="${y - size * 0.1}" r="${size * 0.3}" fill="${color}" opacity="0.8"/>
            <circle cx="${x + size * 0.35}" cy="${y - size * 0.1}" r="${size * 0.3}" fill="${color}" opacity="0.8"/>
            <circle cx="${x - size * 0.2}" cy="${y + size * 0.3}" r="${size * 0.3}" fill="${color}" opacity="0.8"/>
            <circle cx="${x + size * 0.2}" cy="${y + size * 0.3}" r="${size * 0.3}" fill="${color}" opacity="0.8"/>
            <circle cx="${x}" cy="${y}" r="${size * 0.2}" fill="#FDE047"/>
        </g>`;
    },

    _drawBench(x, y, w) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="bench">
            <rect x="${x}" y="${y}" width="${w}" height="8" rx="3" fill="#8B6914" stroke="#6B4F12" stroke-width="1"/>
            <rect x="${x + 5}" y="${y + 8}" width="6" height="18" rx="2" fill="#6B4F12"/>
            <rect x="${x + w - 11}" y="${y + 8}" width="6" height="18" rx="2" fill="#6B4F12"/>
            <!-- Back -->
            <rect x="${x}" y="${y - 20}" width="${w}" height="6" rx="3" fill="#8B6914"/>
            <rect x="${x + 3}" y="${y - 14}" width="3" height="14" fill="#6B4F12"/>
            <rect x="${x + w - 6}" y="${y - 14}" width="3" height="14" fill="#6B4F12"/>
        </g>`;
    },

    _drawButterfly(x, y, color) {
        return `
        <g class="scene-object butterfly-float" data-object="butterfly">
            <ellipse cx="${x - 6}" cy="${y - 3}" rx="6" ry="8" fill="${color}" opacity="0.7" transform="rotate(-20 ${x - 6} ${y - 3})"/>
            <ellipse cx="${x + 6}" cy="${y - 3}" rx="6" ry="8" fill="${color}" opacity="0.7" transform="rotate(20 ${x + 6} ${y - 3})"/>
            <ellipse cx="${x - 4}" cy="${y + 4}" rx="4" ry="5" fill="${lighten(color)}" opacity="0.6" transform="rotate(-10 ${x - 4} ${y + 4})"/>
            <ellipse cx="${x + 4}" cy="${y + 4}" rx="4" ry="5" fill="${lighten(color)}" opacity="0.6" transform="rotate(10 ${x + 4} ${y + 4})"/>
            <ellipse cx="${x}" cy="${y}" rx="1.5" ry="6" fill="#333"/>
        </g>`;
    },

    _drawFence(x, y, w, h) {
        let fence = `<g opacity="0.4">`;
        // Horizontal rails
        fence += `<rect x="${x}" y="${y + 5}" width="${w}" height="4" rx="1" fill="white" stroke="#DDD" stroke-width="0.5"/>`;
        fence += `<rect x="${x}" y="${y + h - 8}" width="${w}" height="4" rx="1" fill="white" stroke="#DDD" stroke-width="0.5"/>`;
        // Vertical posts
        for (let px = x; px < x + w; px += 20) {
            fence += `<rect x="${px}" y="${y}" width="4" height="${h}" rx="1" fill="white" stroke="#DDD" stroke-width="0.5"/>`;
            fence += `<circle cx="${px + 2}" cy="${y}" r="3" fill="white"/>`;
        }
        fence += `</g>`;
        return fence;
    },

    _drawUmbrella(x, y, size) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="umbrella">
            <!-- Pole -->
            <line x1="${x}" y1="${y - size * 0.8}" x2="${x}" y2="${y + size * 0.4}" stroke="#8B6914" stroke-width="3"/>
            <!-- Canopy -->
            <path d="M${x - size * 0.6} ${y - size * 0.8} Q${x} ${y - size * 1.3} ${x + size * 0.6} ${y - size * 0.8}" 
                  fill="#FF6B9D" stroke="#E84580" stroke-width="1.5"/>
            <path d="M${x - size * 0.6} ${y - size * 0.8} Q${x - size * 0.2} ${y - size * 1.1} ${x} ${y - size * 0.8}" 
                  fill="#FDE047" opacity="0.5"/>
            <path d="M${x} ${y - size * 0.8} Q${x + size * 0.2} ${y - size * 1.1} ${x + size * 0.6} ${y - size * 0.8}" 
                  fill="#60A5FA" opacity="0.3"/>
        </g>`;
    },

    _drawSandcastle(x, y, size) {
        return `
        <g class="scene-object" data-object="sandcastle">
            <!-- Main tower -->
            <rect x="${x - size * 0.2}" y="${y - size * 0.6}" width="${size * 0.4}" height="${size * 0.6}" fill="#F4D03F" stroke="#D4AC0D" stroke-width="1"/>
            <!-- Battlements -->
            <rect x="${x - size * 0.22}" y="${y - size * 0.7}" width="${size * 0.12}" height="${size * 0.12}" fill="#F4D03F"/>
            <rect x="${x + size * 0.1}" y="${y - size * 0.7}" width="${size * 0.12}" height="${size * 0.12}" fill="#F4D03F"/>
            <!-- Side towers -->
            <rect x="${x - size * 0.5}" y="${y - size * 0.4}" width="${size * 0.3}" height="${size * 0.4}" fill="#F4D03F" stroke="#D4AC0D" stroke-width="1" rx="2"/>
            <rect x="${x + size * 0.2}" y="${y - size * 0.4}" width="${size * 0.3}" height="${size * 0.4}" fill="#F4D03F" stroke="#D4AC0D" stroke-width="1" rx="2"/>
            <!-- Door -->
            <path d="M${x - 5} ${y} Q${x} ${y - 15} ${x + 5} ${y}" fill="#C49B5F"/>
            <!-- Flag -->
            <line x1="${x}" y1="${y - size * 0.7}" x2="${x}" y2="${y - size * 0.9}" stroke="#8B4513" stroke-width="1"/>
            <polygon points="${x},${y - size * 0.9} ${x + 10},${y - size * 0.85} ${x},${y - size * 0.8}" fill="#FF6B9D"/>
        </g>`;
    },

    _drawSurfboard(x, y, w, h) {
        return `
        <g class="scene-object" data-object="surfboard" transform="rotate(-15 ${x} ${y + h / 2})">
            <ellipse cx="${x}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#60A5FA" stroke="#3B82F6" stroke-width="1.5"/>
            <line x1="${x}" y1="${y + 5}" x2="${x}" y2="${y + h - 5}" stroke="white" stroke-width="1.5" opacity="0.5"/>
            <ellipse cx="${x}" cy="${y + h * 0.3}" rx="${w * 0.3}" ry="${h * 0.15}" fill="#FF6B9D" opacity="0.5"/>
        </g>`;
    },

    _drawPalmTree(x, y, size) {
        return `
        <g class="scene-furniture" data-furniture="palm_tree">
            <!-- Trunk -->
            <path d="M${x} ${y} Q${x + 8} ${y - size * 0.5} ${x + 5} ${y - size * 0.8}" 
                  fill="none" stroke="#8B6914" stroke-width="12" stroke-linecap="round"/>
            <path d="M${x} ${y} Q${x + 8} ${y - size * 0.5} ${x + 5} ${y - size * 0.8}" 
                  fill="none" stroke="#A07828" stroke-width="8" stroke-linecap="round"/>
            <!-- Fronds -->
            <path d="M${x + 5} ${y - size * 0.8} Q${x + 40} ${y - size * 0.9} ${x + 60} ${y - size * 0.6}" 
                  fill="none" stroke="#27AE60" stroke-width="4" stroke-linecap="round"/>
            <path d="M${x + 5} ${y - size * 0.8} Q${x - 20} ${y - size * 0.95} ${x - 35} ${y - size * 0.65}" 
                  fill="none" stroke="#2ECC71" stroke-width="4" stroke-linecap="round"/>
            <path d="M${x + 5} ${y - size * 0.8} Q${x + 30} ${y - size * 1.0} ${x + 50} ${y - size * 0.85}" 
                  fill="none" stroke="#27AE60" stroke-width="3" stroke-linecap="round"/>
            <path d="M${x + 5} ${y - size * 0.8} Q${x - 10} ${y - size * 1.05} ${x - 20} ${y - size * 0.9}" 
                  fill="none" stroke="#2ECC71" stroke-width="3" stroke-linecap="round"/>
            <!-- Coconuts -->
            <circle cx="${x + 3}" cy="${y - size * 0.78}" r="5" fill="#8B4513"/>
            <circle cx="${x + 10}" cy="${y - size * 0.76}" r="4" fill="#6B3410"/>
        </g>`;
    },

    _drawThrone(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="throne">
            <!-- Back -->
            <path d="M${x + 5} ${y - h} Q${x + w / 2} ${y - h - 20} ${x + w - 5} ${y - h} L${x + w} ${y} L${x} ${y} Z" 
                  fill="#8B0000" stroke="#5C0000" stroke-width="2"/>
            <!-- Seat cushion -->
            <rect x="${x + 5}" y="${y - 20}" width="${w - 10}" height="20" rx="5" fill="#DC143C"/>
            <!-- Armrests -->
            <rect x="${x - 5}" y="${y - 35}" width="12" height="35" rx="4" fill="#DEB887" stroke="#C49B5F" stroke-width="1"/>
            <rect x="${x + w - 7}" y="${y - 35}" width="12" height="35" rx="4" fill="#DEB887" stroke="#C49B5F" stroke-width="1"/>
            <!-- Gold trim -->
            <rect x="${x + 5}" y="${y - h + 5}" width="${w - 10}" height="5" fill="#F4D03F" rx="2"/>
            <!-- Gem -->
            <circle cx="${x + w / 2}" cy="${y - h + 15}" r="6" fill="#E74C3C" stroke="#F4D03F" stroke-width="2"/>
        </g>`;
    },

    _drawBanner(x, y, w, h, color) {
        return `
        <g>
            <rect x="${x}" y="${y}" width="${w}" height="${h * 0.85}" fill="${color}" rx="2"/>
            <polygon points="${x},${y + h * 0.85} ${x + w / 2},${y + h} ${x + w},${y + h * 0.85}" fill="${color}"/>
            <!-- Emblem -->
            <circle cx="${x + w / 2}" cy="${y + h * 0.35}" r="${w * 0.25}" fill="#F4D03F" opacity="0.7"/>
            <!-- Rod -->
            <line x1="${x - 3}" y1="${y - 5}" x2="${x + w + 3}" y2="${y - 5}" stroke="#F4D03F" stroke-width="3" stroke-linecap="round"/>
        </g>`;
    },

    _drawCandelabra(x, y, w, h) {
        return `
        <g class="scene-object" data-object="candelabra">
            <!-- Base -->
            <ellipse cx="${x + w / 2}" cy="${y + h}" rx="${w * 0.4}" ry="5" fill="#C0C0C0"/>
            <!-- Stem -->
            <rect x="${x + w / 2 - 3}" y="${y + h * 0.3}" width="6" height="${h * 0.7}" fill="#C0C0C0" rx="2"/>
            <!-- Arms -->
            <path d="M${x + w / 2} ${y + h * 0.4} Q${x} ${y + h * 0.3} ${x + 3} ${y + h * 0.2}" fill="none" stroke="#C0C0C0" stroke-width="3"/>
            <path d="M${x + w / 2} ${y + h * 0.4} Q${x + w} ${y + h * 0.3} ${x + w - 3} ${y + h * 0.2}" fill="none" stroke="#C0C0C0" stroke-width="3"/>
            <!-- Candles -->
            <rect x="${x + w / 2 - 3}" y="${y}" width="6" height="${h * 0.3}" fill="#FFFDD0" rx="2"/>
            <rect x="${x}" y="${y + h * 0.1}" width="6" height="${h * 0.15}" fill="#FFFDD0" rx="2"/>
            <rect x="${x + w - 6}" y="${y + h * 0.1}" width="6" height="${h * 0.15}" fill="#FFFDD0" rx="2"/>
            <!-- Flames -->
            <ellipse cx="${x + w / 2}" cy="${y - 3}" rx="3" ry="5" fill="#FFA500" opacity="0.8"/>
            <ellipse cx="${x + 3}" cy="${y + h * 0.08}" rx="2" ry="4" fill="#FFA500" opacity="0.7"/>
            <ellipse cx="${x + w - 3}" cy="${y + h * 0.08}" rx="2" ry="4" fill="#FFA500" opacity="0.7"/>
        </g>`;
    },

    _drawTreasure(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-object" data-object="treasure">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#8B6914" stroke="#6B4F12" stroke-width="2"/>
            <!-- Lid -->
            <path d="M${x - 2} ${y} Q${x + w / 2} ${y - h * 0.4} ${x + w + 2} ${y}" fill="#A07828" stroke="#6B4F12" stroke-width="1.5"/>
            <!-- Lock -->
            <rect x="${x + w / 2 - 6}" y="${y - 5}" width="12" height="10" rx="2" fill="#F4D03F" stroke="#D4AC0D" stroke-width="1"/>
            <!-- Gold coins peeking -->
            <circle cx="${x + w * 0.3}" cy="${y + 3}" r="5" fill="#F4D03F" opacity="0.7"/>
            <circle cx="${x + w * 0.6}" cy="${y + 5}" r="4" fill="#F4D03F" opacity="0.5"/>
        </g>`;
    },

    _drawShield(x, y, size) {
        return `
        <g class="scene-object" data-object="shield">
            <path d="M${x} ${y - size * 0.3} Q${x} ${y - size * 0.8} ${x + size / 2} ${y - size} Q${x + size} ${y - size * 0.8} ${x + size} ${y - size * 0.3} Q${x + size / 2} ${y + size * 0.3} ${x} ${y - size * 0.3} Z" 
                  fill="#4169E1" stroke="#C0C0C0" stroke-width="3"/>
            <!-- Cross -->
            <line x1="${x + size / 2}" y1="${y - size * 0.8}" x2="${x + size / 2}" y2="${y}" stroke="#F4D03F" stroke-width="4"/>
            <line x1="${x + size * 0.15}" y1="${y - size * 0.4}" x2="${x + size * 0.85}" y2="${y - size * 0.4}" stroke="#F4D03F" stroke-width="4"/>
        </g>`;
    },

    _drawViewport(x, y, w, h) {
        return `
        <g>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#000020"/>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#4A4AFF" stroke-width="3"/>
            <!-- Stars through viewport -->
            ${(() => {
                let s = '';
                for (let i = 0; i < 15; i++) {
                    const sx = x + 10 + Math.random() * (w - 20);
                    const sy = y + 10 + Math.random() * (h - 20);
                    s += `<circle cx="${sx}" cy="${sy}" r="${0.5 + Math.random()}" fill="white" opacity="${0.4 + Math.random() * 0.6}"/>`;
                }
                return s;
            })()}
        </g>`;
    },

    _drawControlPanel(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="control_panel">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#3D3D5C" stroke="#4A4AFF" stroke-width="1"/>
            <!-- Screens -->
            <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h * 0.4}" rx="3" fill="#001100"/>
            <!-- Green lines on screen -->
            <line x1="${x + 8}" y1="${y + h * 0.15}" x2="${x + w * 0.3}" y2="${y + h * 0.1}" stroke="#00FF00" stroke-width="1" opacity="0.6"/>
            <line x1="${x + w * 0.3}" y1="${y + h * 0.1}" x2="${x + w * 0.5}" y2="${y + h * 0.2}" stroke="#00FF00" stroke-width="1" opacity="0.6"/>
            <line x1="${x + w * 0.5}" y1="${y + h * 0.2}" x2="${x + w * 0.7}" y2="${y + h * 0.12}" stroke="#00FF00" stroke-width="1" opacity="0.6"/>
            <!-- Buttons -->
            <circle cx="${x + w * 0.25}" cy="${y + h * 0.6}" r="4" fill="#FF0000"/>
            <circle cx="${x + w * 0.5}" cy="${y + h * 0.6}" r="4" fill="#00FF00"/>
            <circle cx="${x + w * 0.75}" cy="${y + h * 0.6}" r="4" fill="#0088FF"/>
            <!-- Slider -->
            <rect x="${x + 8}" y="${y + h * 0.75}" width="${w - 16}" height="4" rx="2" fill="#555"/>
            <circle cx="${x + w * 0.4}" cy="${y + h * 0.75 + 2}" r="5" fill="#DDD"/>
        </g>`;
    },

    _drawPlantPod(x, y, w, h) {
        return `
        <g class="scene-object" data-object="plant_pod">
            <!-- Pod -->
            <ellipse cx="${x + w / 2}" cy="${y + h * 0.7}" rx="${w / 2}" ry="${h * 0.35}" fill="#4A4AFF" opacity="0.3"/>
            <ellipse cx="${x + w / 2}" cy="${y + h * 0.7}" rx="${w / 2}" ry="${h * 0.35}" fill="none" stroke="#4A4AFF" stroke-width="1.5"/>
            <!-- Plant -->
            <line x1="${x + w / 2}" y1="${y + h * 0.5}" x2="${x + w / 2}" y2="${y + h * 0.2}" stroke="#27AE60" stroke-width="2"/>
            <ellipse cx="${x + w * 0.3}" cy="${y + h * 0.25}" rx="8" ry="5" fill="#2ECC71" transform="rotate(-25 ${x + w * 0.3} ${y + h * 0.25})"/>
            <ellipse cx="${x + w * 0.7}" cy="${y + h * 0.2}" rx="8" ry="5" fill="#27AE60" transform="rotate(25 ${x + w * 0.7} ${y + h * 0.2})"/>
            <ellipse cx="${x + w * 0.5}" cy="${y + h * 0.1}" rx="7" ry="4" fill="#2ECC71"/>
        </g>`;
    },

    _drawCounter(x, y, w, h) {
        return `
        <g filter="url(#shadow)">
            <!-- Cabinet body -->
            <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#F5CBA7" stroke="#D4A76A" stroke-width="1.5"/>
            <!-- Counter top -->
            <rect x="${x - 3}" y="${y - 5}" width="${w + 6}" height="8" rx="2" fill="#E8E8E8" stroke="#CCC" stroke-width="1"/>
            <!-- Cabinet doors -->
            ${(() => {
                let doors = '';
                const doorW = w / Math.max(2, Math.floor(w / 45));
                for (let dx = x + 5; dx < x + w - 5; dx += doorW) {
                    doors += `<rect x="${dx}" y="${y + 8}" width="${doorW - 8}" height="${h - 16}" rx="3" fill="#FAEBD7" stroke="#D4A76A" stroke-width="0.8"/>`;
                    doors += `<circle cx="${dx + doorW / 2 - 4}" cy="${y + h / 2}" r="2.5" fill="#C49B5F"/>`;
                }
                return doors;
            })()}
        </g>`;
    },

    _drawStove(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="stove">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#E8E8E8" stroke="#CCC" stroke-width="1.5"/>
            <!-- Burners -->
            <circle cx="${x + w * 0.3}" cy="${y + h * 0.3}" r="10" fill="#333" stroke="#555" stroke-width="1"/>
            <circle cx="${x + w * 0.7}" cy="${y + h * 0.3}" r="10" fill="#333" stroke="#555" stroke-width="1"/>
            <circle cx="${x + w * 0.3}" cy="${y + h * 0.7}" r="10" fill="#333" stroke="#555" stroke-width="1"/>
            <circle cx="${x + w * 0.7}" cy="${y + h * 0.7}" r="10" fill="#333" stroke="#555" stroke-width="1"/>
            <!-- Knobs -->
            <circle cx="${x + w + 8}" cy="${y + h * 0.25}" r="4" fill="#DDD" stroke="#999" stroke-width="1"/>
            <circle cx="${x + w + 8}" cy="${y + h * 0.5}" r="4" fill="#DDD" stroke="#999" stroke-width="1"/>
            <circle cx="${x + w + 8}" cy="${y + h * 0.75}" r="4" fill="#DDD" stroke="#999" stroke-width="1"/>
        </g>`;
    },

    _drawFridge(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="fridge">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#E8E8E8" stroke="#CCC" stroke-width="2"/>
            <!-- Top door (freezer) -->
            <rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h * 0.3}" rx="3" fill="#F5F5F5" stroke="#DDD" stroke-width="1"/>
            <rect x="${x + w - 12}" y="${y + h * 0.15}" width="5" height="12" rx="2" fill="#CCC"/>
            <!-- Bottom door -->
            <rect x="${x + 3}" y="${y + h * 0.35}" width="${w - 6}" height="${h * 0.62}" rx="3" fill="#F5F5F5" stroke="#DDD" stroke-width="1"/>
            <rect x="${x + w - 12}" y="${y + h * 0.6}" width="5" height="16" rx="2" fill="#CCC"/>
            <!-- Magnets -->
            <circle cx="${x + 15}" cy="${y + h * 0.12}" r="4" fill="#FF6B9D"/>
            <circle cx="${x + 28}" cy="${y + h * 0.1}" r="3" fill="#60A5FA"/>
        </g>`;
    },

    _drawTable(x, y, w, h) {
        return `
        <g filter="url(#shadow)" class="scene-furniture" data-furniture="table">
            <!-- Table top -->
            <rect x="${x}" y="${y}" width="${w}" height="8" rx="3" fill="#D4A76A" stroke="#C49B5F" stroke-width="1.5"/>
            <!-- Legs -->
            <rect x="${x + 8}" y="${y + 8}" width="6" height="${h - 8}" fill="#C49B5F"/>
            <rect x="${x + w - 14}" y="${y + 8}" width="6" height="${h - 8}" fill="#C49B5F"/>
        </g>`;
    },

    _drawHangingPot(x, y, size, color) {
        return `
        <g class="scene-object" data-object="pot">
            <line x1="${x}" y1="0" x2="${x}" y2="${y - size}" stroke="#666" stroke-width="1"/>
            <path d="M${x - size} ${y - size} Q${x} ${y + size * 0.5} ${x + size} ${y - size}" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
        </g>`;
    },

    _drawCake(x, y, size) {
        return `
        <g class="scene-object" data-object="cake">
            <!-- Bottom layer -->
            <ellipse cx="${x}" cy="${y + size * 0.3}" rx="${size}" ry="${size * 0.25}" fill="#FFB3D1"/>
            <rect x="${x - size}" y="${y - size * 0.1}" width="${size * 2}" height="${size * 0.4}" fill="#FFB3D1"/>
            <ellipse cx="${x}" cy="${y - size * 0.1}" rx="${size}" ry="${size * 0.25}" fill="#FF6B9D"/>
            <!-- Top layer -->
            <rect x="${x - size * 0.7}" y="${y - size * 0.5}" width="${size * 1.4}" height="${size * 0.4}" fill="#FFF0F5"/>
            <ellipse cx="${x}" cy="${y - size * 0.5}" rx="${size * 0.7}" ry="${size * 0.18}" fill="white"/>
            <!-- Cherry -->
            <circle cx="${x}" cy="${y - size * 0.6}" r="${size * 0.12}" fill="#E74C3C"/>
        </g>`;
    },

    // Expose scene thumbnail for room selector
    getSceneThumbnailCSS(sceneId) {
        const scene = this.getScene(sceneId);
        const grads = scene.bgGradient;
        return `linear-gradient(180deg, ${grads[0]} 0%, ${grads[1]} 50%, ${grads[2]} 100%)`;
    },
};
