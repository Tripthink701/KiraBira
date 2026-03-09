/* ============================================
   KIRA BIRA - Navigation System
   Handles Map ↔ Building transitions,
   room switching, back button, pan/zoom
   ============================================ */

class Navigation {
    constructor(game) {
        this.game = game;
        this.currentView = 'map';       // 'map' | 'building'
        this.currentBuilding = null;     // building object
        this.currentRoom = null;         // room id
        this._mapContainer = null;
        this._mapSvgEl = null;
        this._animating = false;

        // Touch/pan state
        this._pointerDown = false;
        this._startX = 0;
        this._startY = 0;
        this._startViewX = 0;
        this._startViewY = 0;
        this._hasMoved = false;
        this._pinchStartDist = 0;
        this._pinchStartScale = 1;
    }

    init() {
        this._mapContainer = document.getElementById('map-container');
        this._bindBackButton();
        this._bindRoomTabs();
        this.renderMap();
        this._bindMapInteraction();
    }

    // === RENDER THE WORLD MAP ===
    renderMap() {
        if (!this._mapContainer) return;
        const w = this._mapContainer.offsetWidth || window.innerWidth;
        const h = this._mapContainer.offsetHeight || window.innerHeight;

        const svgString = WorldMap.renderMap(w, h);
        this._mapContainer.innerHTML = svgString;
        this._mapSvgEl = this._mapContainer.querySelector('svg');

        // Adjust viewBox for current viewport state
        this._updateViewBox();
    }

    _updateViewBox() {
        if (!this._mapSvgEl) return;
        const vw = 2400 / WorldMap.viewport.scale;
        const vh = 1600 / WorldMap.viewport.scale;
        const vx = WorldMap.viewport.viewX;
        const vy = WorldMap.viewport.viewY;
        this._mapSvgEl.setAttribute('viewBox', `${vx} ${vy} ${vw} ${vh}`);
    }

    // === MAP INTERACTION (pan, zoom, tap) ===
    _bindMapInteraction() {
        const el = this._mapContainer;
        if (!el) return;

        // Pointer events for pan + tap
        el.addEventListener('pointerdown', (e) => this._onMapPointerDown(e));
        el.addEventListener('pointermove', (e) => this._onMapPointerMove(e));
        el.addEventListener('pointerup', (e) => this._onMapPointerUp(e));
        el.addEventListener('pointercancel', (e) => this._onMapPointerUp(e));

        // Wheel for zoom
        el.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            WorldMap.viewport.scale = Math.max(0.5, Math.min(3, WorldMap.viewport.scale + delta));
            this._updateViewBox();
        }, { passive: false });

        // Pinch zoom (touch)
        el.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                this._pinchStartDist = Math.sqrt(dx * dx + dy * dy);
                this._pinchStartScale = WorldMap.viewport.scale;
            }
        }, { passive: true });

        el.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2) {
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const ratio = dist / this._pinchStartDist;
                WorldMap.viewport.scale = Math.max(0.5, Math.min(3, this._pinchStartScale * ratio));
                this._updateViewBox();
            }
        }, { passive: true });
    }

    _onMapPointerDown(e) {
        if (this.currentView !== 'map') return;
        this._pointerDown = true;
        this._hasMoved = false;
        this._startX = e.clientX;
        this._startY = e.clientY;
        this._startViewX = WorldMap.viewport.viewX;
        this._startViewY = WorldMap.viewport.viewY;
        this._mapContainer.setPointerCapture(e.pointerId);
    }

    _onMapPointerMove(e) {
        if (!this._pointerDown) return;
        const dx = e.clientX - this._startX;
        const dy = e.clientY - this._startY;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) this._hasMoved = true;

        // Convert screen px to SVG units based on current scale
        const containerW = this._mapContainer.offsetWidth || 800;
        const svgViewW = 2400 / WorldMap.viewport.scale;
        const ratio = svgViewW / containerW;

        WorldMap.viewport.viewX = this._startViewX - dx * ratio;
        WorldMap.viewport.viewY = this._startViewY - dy * ratio;

        // Clamp
        WorldMap.viewport.viewX = Math.max(-200, Math.min(2400, WorldMap.viewport.viewX));
        WorldMap.viewport.viewY = Math.max(-200, Math.min(1600, WorldMap.viewport.viewY));

        this._updateViewBox();
    }

    _onMapPointerUp(e) {
        if (!this._pointerDown) return;
        this._pointerDown = false;
        this._mapContainer.releasePointerCapture(e.pointerId);

        // If it was a tap (not a drag), check for building hit
        if (!this._hasMoved) {
            this._onMapTap(e);
        }
    }

    _onMapTap(e) {
        // Convert screen coordinates to SVG map coordinates
        const rect = this._mapContainer.getBoundingClientRect();
        const svgViewW = 2400 / WorldMap.viewport.scale;
        const svgViewH = 1600 / WorldMap.viewport.scale;

        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;

        const mapX = WorldMap.viewport.viewX + relX * svgViewW;
        const mapY = WorldMap.viewport.viewY + relY * svgViewH;

        const building = WorldMap.getBuildingAt(mapX, mapY);
        if (building) {
            if (!building.unlocked) {
                this.game.showToast(`🔒 ${building.name} is locked!`);
                return;
            }
            this.enterBuilding(building.id);
        }
    }

    // === ENTER A BUILDING ===
    enterBuilding(buildingId) {
        if (this._animating) return;
        this._animating = true;

        const building = WorldMap.buildings[buildingId];
        if (!building) { this._animating = false; return; }

        this.currentBuilding = building;
        const rooms = BuildingInteriors.getRoomsForBuilding(buildingId);
        if (rooms.length === 0) { this._animating = false; return; }

        // Default to first room
        this.currentRoom = rooms[0].id;

        // Show building name toast
        this.game.showToast(`Entering ${building.name}! ${building.icon}`);

        // Animate map out, game screen in
        const mapScreen = document.getElementById('map-screen');
        const gameScreen = document.getElementById('game-screen');

        mapScreen.classList.add('slide-out');
        setTimeout(() => {
            mapScreen.classList.remove('active');
            mapScreen.classList.remove('slide-out');
            gameScreen.classList.add('active');
            gameScreen.classList.add('slide-in');

            // Set up room
            this._switchRoom(this.currentRoom);
            this._updateRoomTabs();
            this._showBackButton(true);
            this._showRoomName(building.name + ' — ' + rooms[0].name);

            this.currentView = 'building';
            this._animating = false;

            setTimeout(() => gameScreen.classList.remove('slide-in'), 400);
        }, 350);
    }

    // === LEAVE BUILDING → BACK TO MAP ===
    exitBuilding() {
        if (this._animating) return;
        this._animating = true;

        const mapScreen = document.getElementById('map-screen');
        const gameScreen = document.getElementById('game-screen');

        gameScreen.classList.add('slide-out');
        setTimeout(() => {
            gameScreen.classList.remove('active');
            gameScreen.classList.remove('slide-out');
            mapScreen.classList.add('active');
            mapScreen.classList.add('slide-in');

            this.currentView = 'map';
            this.currentBuilding = null;
            this.currentRoom = null;
            this._showBackButton(false);
            this._animating = false;

            // Re-render map in case of unlocks
            this.renderMap();

            setTimeout(() => mapScreen.classList.remove('slide-in'), 400);
        }, 350);
    }

    // === ROOM SWITCHING ===
    _switchRoom(roomId) {
        this.currentRoom = roomId;
        const sceneBg = document.getElementById('scene-bg');
        const gameArea = document.getElementById('game-area');
        const w = gameArea?.offsetWidth || 800;
        const h = gameArea?.offsetHeight || 600;

        const svgString = BuildingInteriors.renderRoom(roomId, w, h);
        if (sceneBg) sceneBg.innerHTML = svgString;

        // Update room name display
        const room = BuildingInteriors.rooms[roomId];
        if (room && this.currentBuilding) {
            this._showRoomName(this.currentBuilding.name + ' — ' + room.name);
        }

        // Re-render characters
        this.game.renderAllCharacters();
    }

    _updateRoomTabs() {
        const tabsEl = document.getElementById('room-tabs');
        if (!tabsEl || !this.currentBuilding) return;

        const rooms = BuildingInteriors.getRoomsForBuilding(this.currentBuilding.id);
        tabsEl.innerHTML = '';

        rooms.forEach(room => {
            const btn = document.createElement('button');
            btn.className = 'room-tab-btn' + (room.id === this.currentRoom ? ' active' : '');
            btn.innerHTML = `<span class="room-tab-icon">${room.icon}</span><span class="room-tab-name">${room.name}</span>`;
            btn.addEventListener('click', () => {
                this._switchRoom(room.id);
                tabsEl.querySelectorAll('.room-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
            tabsEl.appendChild(btn);
        });

        tabsEl.style.display = rooms.length > 1 ? 'flex' : 'none';
    }

    _bindRoomTabs() {
        // Room tabs container exists in HTML, populated dynamically
    }

    // === BACK BUTTON ===
    _bindBackButton() {
        const btn = document.getElementById('btn-back-map');
        if (btn) {
            btn.addEventListener('click', () => this.exitBuilding());
        }
    }

    _showBackButton(show) {
        const btn = document.getElementById('btn-back-map');
        if (btn) btn.style.display = show ? 'flex' : 'none';
    }

    _showRoomName(text) {
        const el = document.getElementById('room-name');
        if (el) el.textContent = text;
    }

    // === PUBLIC HELPERS ===
    isOnMap() {
        return this.currentView === 'map';
    }

    getCurrentBuildingId() {
        return this.currentBuilding?.id || null;
    }

    getCurrentRoomId() {
        return this.currentRoom;
    }
}
