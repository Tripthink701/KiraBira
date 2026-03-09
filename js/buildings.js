/* ============================================
   KIRA BIRA - Building Interior Scenes
   Each building from the Bismarck map has
   multiple rooms with rich SVG interiors
   ============================================ */

const BuildingInteriors = {

    // Room definitions for every building
    rooms: {
        // === MY HOUSE ===
        living_room: {
            id: 'living_room', building: 'home_sweet',
            name: 'Living Room', icon: '🛋️',
            generate(w, h) { return BuildingInteriors._genLivingRoom(w, h); }
        },
        bedroom: {
            id: 'bedroom', building: 'home_sweet',
            name: 'Bedroom', icon: '🛏️',
            generate(w, h) { return BuildingInteriors._genBedroom(w, h); }
        },
        kitchen: {
            id: 'kitchen', building: 'home_sweet',
            name: 'Kitchen', icon: '🍳',
            generate(w, h) { return BuildingInteriors._genKitchen(w, h); }
        },
        yard: {
            id: 'yard', building: 'home_sweet',
            name: 'Backyard', icon: '🌿',
            generate(w, h) { return BuildingInteriors._genYard(w, h); }
        },

        // === KIRKWOOD MALL ===
        food_court: {
            id: 'food_court', building: 'kirkwood_mall',
            name: 'Food Court', icon: '🍕',
            generate(w, h) { return BuildingInteriors._genFoodCourt(w, h); }
        },
        clothing_store: {
            id: 'clothing_store', building: 'kirkwood_mall',
            name: 'Fashion Store', icon: '👗',
            generate(w, h) { return BuildingInteriors._genClothingStore(w, h); }
        },
        toy_store: {
            id: 'toy_store', building: 'kirkwood_mall',
            name: 'Toy Store', icon: '🧸',
            generate(w, h) { return BuildingInteriors._genToyStore(w, h); }
        },

        // === STATE CAPITOL ===
        lobby: {
            id: 'lobby', building: 'state_capitol',
            name: 'Capitol Lobby', icon: '🏛️',
            generate(w, h) { return BuildingInteriors._genCapitolLobby(w, h); }
        },
        office: {
            id: 'office', building: 'state_capitol',
            name: "Governor's Office", icon: '📋',
            generate(w, h) { return BuildingInteriors._genOffice(w, h); }
        },
        observation_deck: {
            id: 'observation_deck', building: 'state_capitol',
            name: 'Observation Deck', icon: '🔭',
            generate(w, h) { return BuildingInteriors._genObservation(w, h); }
        },

        // === CATHEDRAL ===
        nave: {
            id: 'nave', building: 'cathedral',
            name: 'Cathedral Nave', icon: '⛪',
            generate(w, h) { return BuildingInteriors._genNave(w, h); }
        },
        garden: {
            id: 'garden', building: 'cathedral',
            name: 'Cathedral Garden', icon: '🌸',
            generate(w, h) { return BuildingInteriors._genCathedralGarden(w, h); }
        },

        // === SERTOMA PARK ===
        playground: {
            id: 'playground', building: 'sertoma_park',
            name: 'Playground', icon: '🎠',
            generate(w, h) { return BuildingInteriors._genPlayground(w, h); }
        },
        splash_pad: {
            id: 'splash_pad', building: 'sertoma_park',
            name: 'Splash Pad', icon: '💦',
            generate(w, h) { return BuildingInteriors._genSplashPad(w, h); }
        },
        picnic_area: {
            id: 'picnic_area', building: 'sertoma_park',
            name: 'Picnic Area', icon: '🧺',
            generate(w, h) { return BuildingInteriors._genPicnicArea(w, h); }
        },

        // === HERITAGE CENTER ===
        dinosaur_hall: {
            id: 'dinosaur_hall', building: 'heritage_center',
            name: 'Dinosaur Hall', icon: '🦕',
            generate(w, h) { return BuildingInteriors._genDinoHall(w, h); }
        },
        history_gallery: {
            id: 'history_gallery', building: 'heritage_center',
            name: 'History Gallery', icon: '🖼️',
            generate(w, h) { return BuildingInteriors._genHistoryGallery(w, h); }
        },
        gift_shop: {
            id: 'gift_shop', building: 'heritage_center',
            name: 'Gift Shop', icon: '🎁',
            generate(w, h) { return BuildingInteriors._genGiftShop(w, h); }
        },

        // === SCHOOL ===
        classroom: {
            id: 'classroom', building: 'school',
            name: 'Classroom', icon: '📚',
            generate(w, h) { return BuildingInteriors._genClassroom(w, h); }
        },
        gym: {
            id: 'gym', building: 'school',
            name: 'Gym', icon: '🏀',
            generate(w, h) { return BuildingInteriors._genGym(w, h); }
        },
        cafeteria: {
            id: 'cafeteria', building: 'school',
            name: 'Cafeteria', icon: '🍽️',
            generate(w, h) { return BuildingInteriors._genCafeteria(w, h); }
        },
        playground_school: {
            id: 'playground_school', building: 'school',
            name: 'School Yard', icon: '⚽',
            generate(w, h) { return BuildingInteriors._genSchoolYard(w, h); }
        },

        // === HOSPITAL (locked by default) ===
        reception: {
            id: 'reception', building: 'hospital',
            name: 'Reception', icon: '🏥',
            generate(w, h) { return BuildingInteriors._genReception(w, h); }
        },
        patient_room: {
            id: 'patient_room', building: 'hospital',
            name: 'Patient Room', icon: '🛏️',
            generate(w, h) { return BuildingInteriors._genPatientRoom(w, h); }
        },
        nursery: {
            id: 'nursery', building: 'hospital',
            name: 'Nursery', icon: '👶',
            generate(w, h) { return BuildingInteriors._genNursery(w, h); }
        },

        // === DOWNTOWN CAFE ===
        cafe_inside: {
            id: 'cafe_inside', building: 'downtown_cafe',
            name: 'BisMarks Cafe', icon: '☕',
            generate(w, h) { return BuildingInteriors._genCafeInside(w, h); }
        },
        patio: {
            id: 'patio', building: 'downtown_cafe',
            name: 'Patio', icon: '☀️',
            generate(w, h) { return BuildingInteriors._genPatio(w, h); }
        },

        // === FIRE STATION ===
        truck_bay: {
            id: 'truck_bay', building: 'fire_station',
            name: 'Truck Bay', icon: '🚒',
            generate(w, h) { return BuildingInteriors._genTruckBay(w, h); }
        },
        living_quarters: {
            id: 'living_quarters', building: 'fire_station',
            name: 'Living Quarters', icon: '🛋️',
            generate(w, h) { return BuildingInteriors._genFireLiving(w, h); }
        },

        // === LIBRARY ===
        reading_room: {
            id: 'reading_room', building: 'library',
            name: 'Reading Room', icon: '📖',
            generate(w, h) { return BuildingInteriors._genReadingRoom(w, h); }
        },
        kids_section: {
            id: 'kids_section', building: 'library',
            name: 'Kids Section', icon: '🎨',
            generate(w, h) { return BuildingInteriors._genKidsSection(w, h); }
        },
        computer_lab: {
            id: 'computer_lab', building: 'library',
            name: 'Computer Lab', icon: '💻',
            generate(w, h) { return BuildingInteriors._genComputerLab(w, h); }
        },

        // === NEIGHBOR'S HOUSE ===
        living_room_nb: {
            id: 'living_room_nb', building: 'neighbor_house',
            name: 'Living Room', icon: '🛋️',
            generate(w, h) { return BuildingInteriors._genLivingRoomNB(w, h); }
        },
        backyard: {
            id: 'backyard', building: 'neighbor_house',
            name: 'Backyard', icon: '🌻',
            generate(w, h) { return BuildingInteriors._genBackyard(w, h); }
        },
    },

    // === GET ROOMS FOR A BUILDING ===
    getRoomsForBuilding(buildingId) {
        const building = WorldMap.buildings[buildingId];
        if (!building) return [];
        return building.rooms.map(roomId => this.rooms[roomId]).filter(Boolean);
    },

    // === RENDER A ROOM ===
    renderRoom(roomId, w, h) {
        const room = this.rooms[roomId];
        if (!room) return '<svg></svg>';
        return room.generate(w, h);
    },

    // =============================================
    // INTERIOR SCENE GENERATORS
    // =============================================

    // Shared helpers
    _wallAndFloor(w, h, wallColor, floorColor, trimColor) {
        const wallH = h * 0.6;
        return `
            <rect width="${w}" height="${wallH}" fill="${wallColor}"/>
            <rect y="${wallH}" width="${w}" height="${h - wallH}" fill="${floorColor}"/>
            <rect y="${wallH - 4}" width="${w}" height="8" fill="${trimColor}" opacity="0.5"/>
        `;
    },

    _window(x, y, w = 60, h = 70) {
        return `<g transform="translate(${x},${y})">
            <rect x="0" y="0" width="${w}" height="${h}" rx="4" fill="#87CEEB"/>
            <rect x="0" y="0" width="${w}" height="${h}" rx="4" fill="none" stroke="white" stroke-width="4"/>
            <line x1="${w/2}" y1="0" x2="${w/2}" y2="${h}" stroke="white" stroke-width="3"/>
            <line x1="0" y1="${h/2}" x2="${w}" y2="${h/2}" stroke="white" stroke-width="3"/>
            <!-- Curtains -->
            <path d="M-4 -4 Q${w/4} 15 -4 ${h/3}" fill="#FFB3D1" opacity="0.5"/>
            <path d="M${w+4} -4 Q${w*3/4} 15 ${w+4} ${h/3}" fill="#FFB3D1" opacity="0.5"/>
        </g>`;
    },

    _clock(x, y) {
        return `<g transform="translate(${x},${y})">
            <circle r="20" fill="white" stroke="#D1D5DB" stroke-width="2"/>
            <circle r="2" fill="#374151"/>
            <line x1="0" y1="0" x2="0" y2="-12" stroke="#374151" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="0" y1="0" x2="8" y2="-4" stroke="#374151" stroke-width="2" stroke-linecap="round"/>
        </g>`;
    },

    _picture(x, y, w = 50, h = 40, frameColor = '#8B6843') {
        return `<g transform="translate(${x},${y})">
            <rect width="${w}" height="${h}" rx="2" fill="${frameColor}"/>
            <rect x="4" y="4" width="${w-8}" height="${h-8}" fill="#87CEEB"/>
            <circle cx="${w/2}" cy="${h/3}" r="6" fill="#FDE68A"/>
            <path d="M4 ${h-10} L${w/3} ${h/3} L${w/2} ${h/2} L${w*2/3} ${h/4} L${w-4} ${h-10} Z" fill="#4ADE80" opacity="0.7"/>
        </g>`;
    },

    _rug(x, y, w = 180, h = 90, color = '#FFB3D1') {
        return `<g transform="translate(${x},${y})">
            <ellipse cx="${w/2}" cy="${h/2}" rx="${w/2}" ry="${h/2}" fill="${color}" opacity="0.4"/>
            <ellipse cx="${w/2}" cy="${h/2}" rx="${w/2-12}" ry="${h/2-8}" fill="${color}" opacity="0.3"/>
            <ellipse cx="${w/2}" cy="${h/2}" rx="${w/2-24}" ry="${h/2-16}" fill="${color}" opacity="0.2"/>
        </g>`;
    },

    // === HOUSE ROOMS ===
    _genLivingRoom(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF5F7', '#F0D4C8', '#FFB3D1');
        // Window
        s += this._window(w/2 - 30, 40);
        // Couch
        s += `<g transform="translate(${w*0.15}, ${h*0.55})">
            <rect x="0" y="0" width="200" height="70" rx="12" fill="#C084FC"/>
            <rect x="0" y="-20" width="200" height="30" rx="8" fill="#9333EA" opacity="0.7"/>
            <rect x="10" y="8" width="40" height="40" rx="8" fill="#DDB4FE"/>
            <rect x="150" y="8" width="40" height="40" rx="8" fill="#DDB4FE"/>
        </g>`;
        // Coffee table
        s += `<rect x="${w*0.25}" y="${h*0.72}" width="120" height="40" rx="6" fill="#D4A76A"/>`;
        s += `<rect x="${w*0.27}" y="${h*0.74}" width="30" height="20" rx="4" fill="#BFDBFE"/><!-- book -->`;
        s += `<circle cx="${w*0.4}" cy="${h*0.76}" r="8" fill="#FCA5A5"/><!-- mug -->`;
        // TV
        s += `<rect x="${w*0.65}" y="${h*0.3}" width="120" height="80" rx="4" fill="#1F1235"/>`;
        s += `<rect x="${w*0.66}" y="${h*0.31}" width="116" height="72" rx="2" fill="#60A5FA"/>`;
        // TV stand
        s += `<rect x="${w*0.65}" y="${h*0.55}" width="120" height="30" rx="4" fill="#8B6843"/>`;
        // Rug
        s += this._rug(w*0.2, h*0.72, 200, 80, '#FFB3D1');
        // Pictures
        s += this._picture(w*0.08, 50);
        s += this._picture(w*0.75, 30, 40, 50);
        // Clock
        s += this._clock(w*0.5, 30);
        // Lamp
        s += `<g transform="translate(${w*0.85}, ${h*0.42})">
            <rect x="-4" y="0" width="8" height="60" fill="#D1D5DB"/>
            <ellipse cx="0" cy="0" rx="20" ry="15" fill="#FDE68A" opacity="0.8"/>
        </g>`;
        s += '</svg>';
        return s;
    },

    _genBedroom(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF0F5', '#E8D5C8', '#FFB3D1');
        // Bed
        s += `<g transform="translate(${w*0.05}, ${h*0.45})">
            <rect x="0" y="0" width="200" height="100" rx="8" fill="#FF6B9D"/>
            <rect x="5" y="5" width="190" height="60" rx="6" fill="white"/>
            <rect x="10" y="10" width="60" height="40" rx="6" fill="#FFB3D1"/><!-- pillow -->
            <rect x="130" y="10" width="60" height="40" rx="6" fill="#FFB3D1"/><!-- pillow -->
            <rect x="0" y="-30" width="200" height="35" rx="6" fill="#E84580"/><!-- headboard -->
        </g>`;
        // Window
        s += this._window(w*0.6, 30);
        // Dresser
        s += `<g transform="translate(${w*0.65}, ${h*0.5})">
            <rect x="0" y="0" width="100" height="70" rx="6" fill="#F0D4C8"/>
            <rect x="10" y="8" width="80" height="20" rx="3" fill="#E8C8B8"/>
            <circle cx="50" cy="18" r="3" fill="#D4A76A"/>
            <rect x="10" y="34" width="80" height="20" rx="3" fill="#E8C8B8"/>
            <circle cx="50" cy="44" r="3" fill="#D4A76A"/>
        </g>`;
        // Mirror
        s += `<ellipse cx="${w*0.72}" cy="${h*0.32}" rx="25" ry="35" fill="#E0F2FE" stroke="#D4A76A" stroke-width="4"/>`;
        // Rug
        s += this._rug(w*0.15, h*0.75, 160, 70, '#C084FC');
        // Teddy bear
        s += `<g transform="translate(${w*0.35}, ${h*0.65})">
            <ellipse cx="0" cy="0" rx="14" ry="16" fill="#D4A76A"/>
            <circle cx="0" cy="-12" r="10" fill="#D4A76A"/>
            <circle cx="-4" cy="-14" r="2" fill="#1F1235"/>
            <circle cx="4" cy="-14" r="2" fill="#1F1235"/>
            <ellipse cx="0" cy="-10" rx="3" ry="2" fill="#8B6843"/>
            <circle cx="-8" cy="-20" r="5" fill="#D4A76A"/>
            <circle cx="8" cy="-20" r="5" fill="#D4A76A"/>
        </g>`;
        // Nightstand
        s += `<rect x="${w*0.02}" y="${h*0.55}" width="40" height="40" rx="4" fill="#E8C8B8"/>`;
        s += `<circle cx="${w*0.04+10}" cy="${h*0.55-10}" r="8" fill="#FDE68A"/><!-- lamp -->`;
        // Stars on wall
        s += `<text x="${w*0.4}" y="${h*0.15}" font-size="24" opacity="0.3">⭐</text>`;
        s += `<text x="${w*0.5}" y="${h*0.1}" font-size="18" opacity="0.2">✨</text>`;
        s += '</svg>';
        return s;
    },

    _genKitchen(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF8DC', '#D4A76A', '#DEB887');
        // Tile pattern on wall
        for (let tx = 0; tx < w; tx += 30) {
            for (let ty = 0; ty < h * 0.6; ty += 30) {
                s += `<rect x="${tx}" y="${ty}" width="28" height="28" rx="1" fill="white" opacity="0.15"/>`;
            }
        }
        // Counter
        s += `<rect x="0" y="${h*0.45}" width="${w*0.6}" height="20" rx="2" fill="#9CA3AF"/>`;
        s += `<rect x="0" y="${h*0.48}" width="${w*0.6}" height="${h*0.15}" rx="4" fill="#F5DEB3"/>`;
        // Stove
        s += `<rect x="${w*0.05}" y="${h*0.35}" width="80" height="60" rx="4" fill="#E5E7EB"/>`;
        s += `<circle cx="${w*0.08}" cy="${h*0.4}" r="10" fill="#4B5563"/>`;
        s += `<circle cx="${w*0.14}" cy="${h*0.4}" r="10" fill="#4B5563"/>`;
        // Fridge
        s += `<rect x="${w*0.7}" y="${h*0.2}" width="70" height="140" rx="6" fill="#E5E7EB"/>`;
        s += `<rect x="${w*0.7}" y="${h*0.2}" width="70" height="60" rx="6" fill="#D1D5DB"/>`;
        s += `<rect x="${w*0.78}" y="${h*0.28}" width="4" height="20" rx="2" fill="#9CA3AF"/>`;
        s += `<rect x="${w*0.78}" y="${h*0.55}" width="4" height="20" rx="2" fill="#9CA3AF"/>`;
        // Table
        s += `<rect x="${w*0.25}" y="${h*0.68}" width="160" height="60" rx="8" fill="#D4A76A"/>`;
        // Chairs
        s += `<rect x="${w*0.22}" y="${h*0.7}" width="30" height="50" rx="4" fill="#FB923C"/>`;
        s += `<rect x="${w*0.55}" y="${h*0.7}" width="30" height="50" rx="4" fill="#FB923C"/>`;
        // Food on table
        s += `<circle cx="${w*0.35}" cy="${h*0.72}" r="12" fill="white"/>`;
        s += `<circle cx="${w*0.35}" cy="${h*0.72}" r="8" fill="#FCA5A5"/><!-- cake -->`;
        s += `<rect x="${w*0.42}" y="${h*0.7}" width="15" height="10" rx="2" fill="#FDE68A"/><!-- butter -->`;
        // Window
        s += this._window(w*0.35, 30, 80, 60);
        // Clock
        s += this._clock(w*0.85, 40);
        s += '</svg>';
        return s;
    },

    _genYard(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        // Sky
        s += `<rect width="${w}" height="${h*0.4}" fill="#87CEEB"/>`;
        // Clouds
        s += `<ellipse cx="${w*0.2}" cy="${h*0.12}" rx="40" ry="18" fill="white" opacity="0.7"/>`;
        s += `<ellipse cx="${w*0.7}" cy="${h*0.08}" rx="50" ry="20" fill="white" opacity="0.6"/>`;
        // Grass
        s += `<rect y="${h*0.4}" width="${w}" height="${h*0.6}" fill="#86EFAC"/>`;
        // Fence
        for (let fx = 0; fx < w; fx += 30) {
            s += `<rect x="${fx}" y="${h*0.35}" width="6" height="40" rx="1" fill="white"/>`;
            s += `<polygon points="${fx+3},${h*0.35} ${fx},${h*0.35+4} ${fx+6},${h*0.35+4}" fill="white"/>`;
        }
        s += `<rect x="0" y="${h*0.42}" width="${w}" height="4" fill="white"/>`;
        s += `<rect x="0" y="${h*0.48}" width="${w}" height="4" fill="white"/>`;
        // Tree
        s += `<rect x="${w*0.75}" y="${h*0.35}" width="16" height="50" rx="3" fill="#8B6843"/>`;
        s += `<ellipse cx="${w*0.76}" cy="${h*0.28}" rx="40" ry="35" fill="#22C55E"/>`;
        s += `<ellipse cx="${w*0.72}" cy="${h*0.32}" rx="28" ry="25" fill="#4ADE80"/>`;
        // Flower bed
        const flowerColors = ['#FF6B9D', '#C084FC', '#FDE047', '#FB923C'];
        for (let i = 0; i < 8; i++) {
            const fx = w * 0.1 + i * 30;  
            s += `<line x1="${fx}" y1="${h*0.7}" x2="${fx}" y2="${h*0.65}" stroke="#22C55E" stroke-width="2"/>`;
            s += `<circle cx="${fx}" cy="${h*0.64}" r="5" fill="${flowerColors[i%4]}"/>`;
            s += `<circle cx="${fx}" cy="${h*0.64}" r="2" fill="#FDE68A"/>`;
        }
        // Grill
        s += `<g transform="translate(${w*0.5}, ${h*0.55})">
            <rect x="-15" y="0" width="30" height="30" rx="4" fill="#374151"/>
            <rect x="-18" y="-4" width="36" height="8" rx="2" fill="#4B5563"/>
            <rect x="-2" y="-20" width="4" height="18" fill="#6B7280"/>
        </g>`;
        // Swing set
        s += `<g transform="translate(${w*0.25}, ${h*0.55})">
            <rect x="0" y="0" width="4" height="-60" fill="#6B7280"/>
            <rect x="50" y="0" width="4" height="-60" fill="#6B7280"/>
            <rect x="-2" y="-60" width="58" height="4" rx="2" fill="#6B7280"/>
            <line x1="20" y1="-56" x2="20" y2="-10" stroke="#374151" stroke-width="2"/>
            <rect x="14" y="-10" width="12" height="4" rx="2" fill="#C084FC"/>
            <line x1="36" y1="-56" x2="36" y2="-14" stroke="#374151" stroke-width="2"/>
            <rect x="30" y="-14" width="12" height="4" rx="2" fill="#FF6B9D"/>
        </g>`;
        // Sun
        s += `<circle cx="${w*0.85}" cy="${h*0.08}" r="30" fill="#FDE68A"/>`;
        s += '</svg>';
        return s;
    },

    // === MALL ROOMS ===
    _genFoodCourt(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF5F7', '#E5E7EB', '#C084FC');
        // Tables
        for (let i = 0; i < 3; i++) {
            const tx = w * 0.15 + i * w * 0.3;
            s += `<circle cx="${tx}" cy="${h*0.65}" r="30" fill="#FFB3D1"/>`;
            s += `<circle cx="${tx-18}" cy="${h*0.72}" r="10" fill="#C084FC"/>`;
            s += `<circle cx="${tx+18}" cy="${h*0.72}" r="10" fill="#C084FC"/>`;
            // Food items
            s += `<circle cx="${tx}" cy="${h*0.62}" r="8" fill="white"/>`;
            s += `<circle cx="${tx}" cy="${h*0.62}" r="5" fill="${['#FCA5A5','#FDE68A','#86EFAC'][i]}"/>`;
        }
        // Food counters at back
        s += `<rect x="${w*0.05}" y="${h*0.25}" width="${w*0.25}" height="60" rx="6" fill="#FB923C"/>`;
        s += `<text x="${w*0.17}" y="${h*0.28}" text-anchor="middle" font-size="14" fill="white" font-weight="bold">PIZZA</text>`;
        s += `<rect x="${w*0.35}" y="${h*0.25}" width="${w*0.25}" height="60" rx="6" fill="#22C55E"/>`;
        s += `<text x="${w*0.47}" y="${h*0.28}" text-anchor="middle" font-size="14" fill="white" font-weight="bold">SALAD</text>`;
        s += `<rect x="${w*0.65}" y="${h*0.25}" width="${w*0.25}" height="60" rx="6" fill="#60A5FA"/>`;
        s += `<text x="${w*0.77}" y="${h*0.28}" text-anchor="middle" font-size="14" fill="white" font-weight="bold">ICE CREAM</text>`;
        s += '</svg>';
        return s;
    },

    _genClothingStore(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF0F5', '#F3F4F6', '#FFB3D1');
        // Clothing racks
        for (let i = 0; i < 3; i++) {
            const rx = w * 0.1 + i * w * 0.3;
            s += `<rect x="${rx}" y="${h*0.35}" width="4" height="60" fill="#D1D5DB"/>`;
            s += `<rect x="${rx+60}" y="${h*0.35}" width="4" height="60" fill="#D1D5DB"/>`;
            s += `<rect x="${rx}" y="${h*0.35}" width="64" height="4" rx="2" fill="#D1D5DB"/>`;
            // Hanging clothes
            const colors = ['#FF6B9D', '#C084FC', '#60A5FA', '#FDE68A', '#FB923C'];
            for (let j = 0; j < 4; j++) {
                s += `<rect x="${rx+8+j*14}" y="${h*0.37}" width="10" height="30" rx="3" fill="${colors[(i*4+j)%5]}"/>`;
            }
        }
        // Mirror
        s += `<rect x="${w*0.8}" y="${h*0.25}" width="60" height="120" rx="8" fill="#E0F2FE" stroke="#D4A76A" stroke-width="3"/>`;
        // Mannequin
        s += `<g transform="translate(${w*0.5}, ${h*0.7})">
            <circle cx="0" cy="-35" r="10" fill="#E5E7EB"/>
            <rect x="-12" y="-25" width="24" height="35" rx="4" fill="#FF6B9D"/>
            <rect x="-8" y="10" width="16" height="25" rx="3" fill="#C084FC"/>
        </g>`;
        s += '</svg>';
        return s;
    },

    _genToyStore(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF8DC', '#F0D4C8', '#FDE68A');
        // Shelves with toys
        for (let sy = 0; sy < 2; sy++) {
            const shelfY = h * 0.25 + sy * h * 0.25;
            s += `<rect x="${w*0.05}" y="${shelfY}" width="${w*0.4}" height="8" rx="2" fill="#D4A76A"/>`;
            // Toys on shelf
            s += `<circle cx="${w*0.1}" cy="${shelfY-10}" r="10" fill="#FF6B9D"/><!-- ball -->`;
            s += `<rect x="${w*0.18}" y="${shelfY-20}" width="14" height="20" rx="3" fill="#60A5FA"/><!-- robot -->`;
            s += `<polygon points="${w*0.28},${shelfY} ${w*0.28-8},${shelfY} ${w*0.28-4},${shelfY-16}" fill="#FDE68A"/><!-- block -->`;
            s += `<circle cx="${w*0.35}" cy="${shelfY-8}" r="8" fill="#C084FC"/><!-- doll -->`;
        }
        // Train set on floor
        s += `<ellipse cx="${w*0.65}" cy="${h*0.7}" rx="80" ry="40" fill="none" stroke="#6B7280" stroke-width="3"/>`;
        s += `<rect x="${w*0.6}" y="${h*0.66}" width="20" height="12" rx="3" fill="#DC2626"/>`;
        s += `<rect x="${w*0.63}" y="${h*0.66}" width="14" height="12" rx="2" fill="#60A5FA"/>`;
        // Big stuffed bear
        s += `<g transform="translate(${w*0.82}, ${h*0.6})">
            <ellipse cx="0" cy="0" rx="25" ry="30" fill="#D4A76A"/>
            <circle cx="0" cy="-25" r="18" fill="#D4A76A"/>
            <circle cx="-6" cy="-28" r="3" fill="#1F1235"/>
            <circle cx="6" cy="-28" r="3" fill="#1F1235"/>
            <ellipse cx="0" cy="-22" rx="5" ry="3" fill="#8B6843"/>
            <circle cx="-14" cy="-38" r="8" fill="#D4A76A"/>
            <circle cx="14" cy="-38" r="8" fill="#D4A76A"/>
        </g>`;
        s += '</svg>';
        return s;
    },

    // === CAPITOL ROOMS ===
    _genCapitolLobby(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        // Grand marble interior
        s += `<rect width="${w}" height="${h*0.65}" fill="#F3F0E8"/>`;
        s += `<rect y="${h*0.65}" width="${w}" height="${h*0.35}" fill="#E8E0D0"/>`;
        // Columns
        for (let cx = w * 0.15; cx < w * 0.9; cx += w * 0.2) {
            s += `<rect x="${cx-10}" y="${h*0.15}" width="20" height="${h*0.5}" fill="#D4C5A9"/>`;
            s += `<rect x="${cx-14}" y="${h*0.15}" width="28" height="12" fill="#C0B090"/>`;
            s += `<rect x="${cx-14}" y="${h*0.62}" width="28" height="8" fill="#C0B090"/>`;
        }
        // Grand staircase
        for (let step = 0; step < 5; step++) {
            const sy = h * 0.65 + step * 12;
            const sx = w * 0.3 + step * 10;
            const sw = w * 0.4 - step * 20;
            s += `<rect x="${sx}" y="${sy}" width="${sw}" height="14" rx="2" fill="#D1C4B0"/>`;
        }
        // ND State Seal (simplified)
        s += `<circle cx="${w*0.5}" cy="${h*0.25}" r="35" fill="#FDE68A" stroke="#D4A76A" stroke-width="3"/>`;
        s += `<text x="${w*0.5}" y="${h*0.27}" text-anchor="middle" font-size="12" font-weight="bold" fill="#8B6843">ND</text>`;
        // Info desk
        s += `<rect x="${w*0.35}" y="${h*0.7}" width="${w*0.3}" height="30" rx="6" fill="#8B6843"/>`;
        s += '</svg>';
        return s;
    },

    _genOffice(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#F3F0E8', '#8B6843', '#C0B090');
        // Big desk
        s += `<rect x="${w*0.25}" y="${h*0.5}" width="${w*0.5}" height="50" rx="6" fill="#6B4423"/>`;
        // Chair behind desk
        s += `<rect x="${w*0.43}" y="${h*0.4}" width="50" height="50" rx="8" fill="#1F1235"/>`;
        s += `<rect x="${w*0.43}" y="${h*0.35}" width="50" height="30" rx="6" fill="#374151"/>`;
        // ND flag
        s += `<rect x="${w*0.1}" y="${h*0.1}" width="30" height="50" rx="1" fill="#2563EB"/>`;
        s += `<rect x="${w*0.12}" y="${h*0.08}" width="2" height="60" fill="#6B7280"/>`;
        // US flag
        s += `<rect x="${w*0.8}" y="${h*0.1}" width="30" height="50" rx="1" fill="#DC2626"/>`;
        s += `<rect x="${w*0.82}" y="${h*0.08}" width="2" height="60" fill="#6B7280"/>`;
        // Windows
        s += this._window(w*0.4, 30, 80, 60);
        // Bookshelf
        s += `<rect x="${w*0.02}" y="${h*0.25}" width="60" height="100" rx="4" fill="#8B6843"/>`;
        for (let i = 0; i < 4; i++) {
            s += `<rect x="${w*0.03+i*12}" y="${h*0.28}" width="10" height="25" rx="1" fill="${['#DC2626','#2563EB','#22C55E','#FDE68A'][i]}"/>`;
        }
        s += '</svg>';
        return s;
    },

    _genObservation(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        // Panoramic view
        s += `<rect width="${w}" height="${h}" fill="#87CEEB"/>`;
        // Distant landscape (Bismarck from above)
        s += `<rect y="${h*0.6}" width="${w}" height="${h*0.4}" fill="#86EFAC"/>`;
        // Tiny buildings below
        for (let i = 0; i < 15; i++) {
            const bx = Math.random() * w;
            const bHeight = 10 + Math.random() * 20;
            s += `<rect x="${bx}" y="${h*0.6-bHeight}" width="12" height="${bHeight}" fill="${['#FCA5A5','#BFDBFE','#FDE68A','#BBF7D0','#DDB4FE'][i%5]}" opacity="0.7"/>`;
        }
        // Missouri River (far below)
        s += `<path d="M0 ${h*0.7} Q${w*0.3} ${h*0.65} ${w*0.5} ${h*0.72} Q${w*0.7} ${h*0.79} ${w} ${h*0.7}" fill="#60A5FA" opacity="0.5"/>`;
        // Railing
        s += `<rect x="0" y="${h*0.85}" width="${w}" height="8" rx="2" fill="#6B7280"/>`;
        for (let rx = 20; rx < w; rx += 30) {
            s += `<rect x="${rx}" y="${h*0.75}" width="4" height="${h*0.1+4}" fill="#6B7280"/>`;
        }
        // Telescope
        s += `<g transform="translate(${w*0.3}, ${h*0.72})">
            <rect x="-3" y="0" width="6" height="30" fill="#6B7280"/>
            <rect x="-15" y="-6" width="30" height="10" rx="4" fill="#374151" transform="rotate(-20)"/>
        </g>`;
        // Clouds
        s += `<ellipse cx="${w*0.2}" cy="${h*0.15}" rx="50" ry="20" fill="white" opacity="0.6"/>`;
        s += `<ellipse cx="${w*0.7}" cy="${h*0.1}" rx="60" ry="22" fill="white" opacity="0.5"/>`;
        s += '</svg>';
        return s;
    },

    // === STUB GENERATORS (shorter for space) ===
    _genNave(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.7}" fill="#F5E6D3"/>`;
        s += `<rect y="${h*0.7}" width="${w}" height="${h*0.3}" fill="#D4A76A"/>`;
        // Arched ceiling
        s += `<path d="M0 ${h*0.15} Q${w/2} ${-h*0.1} ${w} ${h*0.15}" fill="#E8D5B7"/>`;
        // Stained glass window
        s += `<ellipse cx="${w/2}" cy="${h*0.18}" rx="40" ry="55" fill="#C084FC" opacity="0.3"/>`;
        s += `<ellipse cx="${w/2}" cy="${h*0.18}" rx="30" ry="42" fill="#60A5FA" opacity="0.3"/>`;
        s += `<ellipse cx="${w/2}" cy="${h*0.18}" rx="18" ry="28" fill="#FDE68A" opacity="0.4"/>`;
        // Pews
        for (let py = h*0.5; py < h*0.85; py += 30) {
            s += `<rect x="${w*0.15}" y="${py}" width="${w*0.3}" height="12" rx="3" fill="#8B6843"/>`;
            s += `<rect x="${w*0.55}" y="${py}" width="${w*0.3}" height="12" rx="3" fill="#8B6843"/>`;
        }
        // Aisle
        s += `<rect x="${w*0.46}" y="${h*0.4}" width="${w*0.08}" height="${h*0.5}" fill="#C0B090"/>`;
        // Altar
        s += `<rect x="${w*0.35}" y="${h*0.35}" width="${w*0.3}" height="25" rx="4" fill="white"/>`;
        // Candles
        s += `<rect x="${w*0.38}" y="${h*0.3}" width="4" height="16" fill="#FDE68A"/>`;
        s += `<circle cx="${w*0.38+2}" cy="${h*0.29}" r="3" fill="#FB923C"/>`;
        s += `<rect x="${w*0.6}" y="${h*0.3}" width="4" height="16" fill="#FDE68A"/>`;
        s += `<circle cx="${w*0.6+2}" cy="${h*0.29}" r="3" fill="#FB923C"/>`;
        s += '</svg>';
        return s;
    },

    _genCathedralGarden(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.35}" fill="#87CEEB"/>`;
        s += `<rect y="${h*0.35}" width="${w}" height="${h*0.65}" fill="#86EFAC"/>`;
        // Flower beds
        const colors = ['#FF6B9D', '#C084FC', '#FDE047', '#FB923C', '#60A5FA'];
        for (let i = 0; i < 20; i++) {
            const fx = w*0.1 + Math.random()*w*0.8;
            const fy = h*0.5 + Math.random()*h*0.3;
            s += `<line x1="${fx}" y1="${fy}" x2="${fx}" y2="${fy-10}" stroke="#22C55E" stroke-width="2"/>`;
            s += `<circle cx="${fx}" cy="${fy-12}" r="5" fill="${colors[i%5]}"/>`;
        }
        // Stone path
        for (let px = w*0.3; px < w*0.7; px += 25) {
            s += `<ellipse cx="${px}" cy="${h*0.75}" rx="10" ry="6" fill="#D1D5DB" opacity="0.6"/>`;
        }
        // Fountain
        s += `<ellipse cx="${w*0.5}" cy="${h*0.55}" rx="35" ry="18" fill="#93C5FD"/>`;
        s += `<rect x="${w*0.5-5}" y="${h*0.45}" width="10" height="20" fill="#D1D5DB"/>`;
        s += `<ellipse cx="${w*0.5}" cy="${h*0.44}" rx="15" ry="6" fill="#D1D5DB"/>`;
        // Bench
        s += `<rect x="${w*0.15}" y="${h*0.6}" width="40" height="12" rx="3" fill="#8B6843"/>`;
        // Sun
        s += `<circle cx="${w*0.85}" cy="${h*0.1}" r="25" fill="#FDE68A"/>`;
        s += '</svg>';
        return s;
    },

    _genPlayground(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.35}" fill="#87CEEB"/>`;
        s += `<rect y="${h*0.35}" width="${w}" height="${h*0.65}" fill="#86EFAC"/>`;
        // Play structure
        s += `<rect x="${w*0.2}" y="${h*0.35}" width="8" height="${h*0.35}" fill="#FB923C"/>`;
        s += `<rect x="${w*0.5}" y="${h*0.35}" width="8" height="${h*0.35}" fill="#FB923C"/>`;
        s += `<rect x="${w*0.2}" y="${h*0.35}" width="${w*0.32}" height="8" fill="#FB923C"/>`;
        s += `<rect x="${w*0.2}" y="${h*0.45}" width="${w*0.32}" height="6" fill="#FDE68A"/>`;
        // Slide
        s += `<path d="M${w*0.52} ${h*0.4} L${w*0.62} ${h*0.68}" stroke="#FF6B9D" stroke-width="8" stroke-linecap="round"/>`;
        // Swings
        s += `<g transform="translate(${w*0.7}, ${h*0.35})">
            <rect x="0" y="0" width="4" height="${h*0.35}" fill="#6B7280"/>
            <rect x="60" y="0" width="4" height="${h*0.35}" fill="#6B7280"/>
            <rect x="-2" y="0" width="68" height="4" fill="#6B7280"/>
            <line x1="20" y1="4" x2="20" y2="${h*0.25}" stroke="#374151" stroke-width="2"/>
            <rect x="14" y="${h*0.25}" width="12" height="4" rx="2" fill="#C084FC"/>
            <line x1="44" y1="4" x2="44" y2="${h*0.25}" stroke="#374151" stroke-width="2"/>
            <rect x="38" y="${h*0.25}" width="12" height="4" rx="2" fill="#60A5FA"/>
        </g>`;
        // Sandbox
        s += `<rect x="${w*0.05}" y="${h*0.7}" width="100" height="60" rx="6" fill="#F5DEB3"/>`;
        s += `<rect x="${w*0.05}" y="${h*0.7}" width="100" height="6" rx="3" fill="#D4A76A"/>`;
        // Sun
        s += `<circle cx="${w*0.9}" cy="${h*0.08}" r="25" fill="#FDE68A"/>`;
        s += '</svg>';
        return s;
    },

    _genSplashPad(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.3}" fill="#87CEEB"/>`;
        s += `<rect y="${h*0.3}" width="${w}" height="${h*0.7}" fill="#86EFAC"/>`;
        // Splash pad surface
        s += `<ellipse cx="${w*0.5}" cy="${h*0.6}" rx="${w*0.35}" ry="${h*0.2}" fill="#93C5FD" opacity="0.6"/>`;
        // Water jets
        for (let i = 0; i < 6; i++) {
            const jx = w*0.25 + i * w*0.1;
            s += `<line x1="${jx}" y1="${h*0.6}" x2="${jx}" y2="${h*0.35}" stroke="#60A5FA" stroke-width="3" opacity="0.6"/>`;
            s += `<circle cx="${jx}" cy="${h*0.34}" r="5" fill="#93C5FD" opacity="0.5"/>`;
        }
        // Central mushroom fountain
        s += `<rect x="${w*0.48}" y="${h*0.4}" width="12" height="30" fill="#C084FC"/>`;
        s += `<ellipse cx="${w*0.49+6}" cy="${h*0.4}" rx="30" ry="10" fill="#FF6B9D" opacity="0.7"/>`;
        // Benches around
        s += `<rect x="${w*0.1}" y="${h*0.8}" width="50" height="14" rx="4" fill="#8B6843"/>`;
        s += `<rect x="${w*0.75}" y="${h*0.8}" width="50" height="14" rx="4" fill="#8B6843"/>`;
        s += '</svg>';
        return s;
    },

    _genPicnicArea(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.3}" fill="#87CEEB"/>`;
        s += `<rect y="${h*0.3}" width="${w}" height="${h*0.7}" fill="#86EFAC"/>`;
        // Picnic tables
        for (let i = 0; i < 2; i++) {
            const tx = w*0.15 + i*w*0.5;
            s += `<rect x="${tx}" y="${h*0.55}" width="80" height="8" rx="2" fill="#8B6843"/>`;
            s += `<rect x="${tx+5}" y="${h*0.65}" width="70" height="6" rx="2" fill="#6B4423"/>`;// bench
            s += `<rect x="${tx+5}" y="${h*0.5}" width="70" height="6" rx="2" fill="#6B4423"/>`;// bench
            // Food
            s += `<rect x="${tx+20}" y="${h*0.5}" width="20" height="12" rx="4" fill="#FCA5A5"/>`;
            s += `<circle cx="${tx+55}" cy="${h*0.52}" r="6" fill="#FDE68A"/>`;
        }
        // Grill
        s += `<rect x="${w*0.45}" y="${h*0.4}" width="24" height="20" rx="4" fill="#374151"/>`;
        // Trees
        s += `<rect x="${w*0.85}" y="${h*0.2}" width="12" height="40" fill="#8B6843"/>`;
        s += `<ellipse cx="${w*0.86}" cy="${h*0.15}" rx="30" ry="25" fill="#22C55E"/>`;
        // Sun
        s += `<circle cx="${w*0.1}" cy="${h*0.08}" r="25" fill="#FDE68A"/>`;
        // Blanket on grass
        s += `<rect x="${w*0.6}" y="${h*0.75}" width="70" height="50" rx="4" fill="#FF6B9D" opacity="0.5" transform="rotate(-5 ${w*0.63} ${h*0.78})"/>`;
        s += '</svg>';
        return s;
    },

    // === HERITAGE CENTER ===
    _genDinoHall(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#2D1B69', '#1A1A3E', '#4A4AFF');
        // Dramatic lighting 
        s += `<radialGradient id="spotlight1"><stop offset="0%" stop-color="#FDE68A" stop-opacity="0.3"/><stop offset="100%" stop-color="transparent"/></radialGradient>`;
        s += `<circle cx="${w*0.5}" cy="${h*0.4}" r="200" fill="url(#spotlight1)"/>`;
        // T-Rex skeleton (simplified kawaii)
        s += `<g transform="translate(${w*0.3}, ${h*0.5})" opacity="0.9">
            <!-- Body -->
            <ellipse cx="60" cy="0" rx="60" ry="30" fill="none" stroke="#F5DEB3" stroke-width="4"/>
            <!-- Tail -->
            <path d="M120 0 Q160 -10 190 10 Q210 25 220 15" fill="none" stroke="#F5DEB3" stroke-width="4"/>
            <!-- Neck -->
            <path d="M0 -10 Q-20 -40 -10 -60" fill="none" stroke="#F5DEB3" stroke-width="4"/>
            <!-- Head -->
            <ellipse cx="-10" cy="-70" rx="25" ry="15" fill="none" stroke="#F5DEB3" stroke-width="4"/>
            <circle cx="-20" cy="-75" r="3" fill="#F5DEB3"/>
            <!-- Legs -->
            <line x1="40" y1="25" x2="35" y2="70" stroke="#F5DEB3" stroke-width="4"/>
            <line x1="80" y1="25" x2="85" y2="70" stroke="#F5DEB3" stroke-width="4"/>
            <!-- Teeth -->
            <path d="M-30 -62 L-28 -56 L-24 -62 L-20 -56 L-16 -62" fill="none" stroke="#F5DEB3" stroke-width="2"/>
        </g>`;
        // Info placard
        s += `<rect x="${w*0.35}" y="${h*0.85}" width="120" height="30" rx="4" fill="#374151"/>`;
        s += `<text x="${w*0.5-5}" y="${h*0.9}" text-anchor="middle" font-size="10" fill="white" font-weight="bold">Tyrannosaurus Rex</text>`;
        // Rope barrier
        for (let rx = w*0.15; rx < w*0.85; rx += 40) {
            s += `<circle cx="${rx}" cy="${h*0.78}" r="3" fill="#D4A76A"/>`;
        }
        s += `<line x1="${w*0.15}" y1="${h*0.78}" x2="${w*0.85}" y2="${h*0.78}" stroke="#D4A76A" stroke-width="2"/>`;
        s += '</svg>';
        return s;
    },

    _genHistoryGallery(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#F5F0E8', '#E8D5B7', '#C0B090');
        // Paintings on walls
        const frames = [
            { x: w*0.05, y: h*0.1, w: 80, h: 60, title: 'Lewis & Clark' },
            { x: w*0.35, y: h*0.08, w: 100, h: 70, title: 'Prairie Life' },
            { x: w*0.7, y: h*0.1, w: 80, h: 60, title: 'Capitol Build' },
        ];
        frames.forEach(f => {
            s += `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="#8B6843" rx="2"/>`;
            s += `<rect x="${f.x+5}" y="${f.y+5}" width="${f.w-10}" height="${f.h-10}" fill="#87CEEB"/>`;
            s += `<rect x="${f.x+5}" y="${f.y+f.h-15}" width="${f.w-10}" height="10" fill="#86EFAC" opacity="0.6"/>`;
            s += `<text x="${f.x+f.w/2}" y="${f.y+f.h+14}" text-anchor="middle" font-size="9" fill="#6B4423">${f.title}</text>`;
        });
        // Display case
        s += `<rect x="${w*0.3}" y="${h*0.6}" width="${w*0.4}" height="40" rx="4" fill="#E5E7EB" opacity="0.8"/>`;
        s += `<rect x="${w*0.32}" y="${h*0.62}" width="20" height="20" rx="2" fill="#FDE68A"/>`;
        s += `<circle cx="${w*0.52}" cy="${h*0.68}" r="8" fill="#D4A76A"/>`;
        // Bench
        s += `<rect x="${w*0.35}" y="${h*0.8}" width="100" height="14" rx="4" fill="#6B4423"/>`;
        s += '</svg>';
        return s;
    },

    _genGiftShop(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF5F7', '#F3F4F6', '#FFB3D1');
        // Shelves
        for (let sy = h*0.2; sy < h*0.55; sy += h*0.15) {
            s += `<rect x="${w*0.05}" y="${sy}" width="${w*0.4}" height="6" rx="2" fill="#D4A76A"/>`;
        }
        // Items on shelves (postcards, keychains, etc)
        s += `<rect x="${w*0.08}" y="${h*0.14}" width="12" height="18" fill="#FF6B9D"/>`;
        s += `<rect x="${w*0.15}" y="${h*0.12}" width="12" height="20" fill="#60A5FA"/>`;
        s += `<rect x="${w*0.22}" y="${h*0.15}" width="12" height="17" fill="#FDE68A"/>`;
        s += `<circle cx="${w*0.35}" cy="${h*0.16}" r="8" fill="#C084FC"/>`;
        // Cash register
        s += `<rect x="${w*0.6}" y="${h*0.5}" width="80" height="40" rx="4" fill="#6B7280"/>`;
        s += `<rect x="${w*0.63}" y="${h*0.45}" width="40" height="20" rx="3" fill="#374151"/>`;
        s += `<rect x="${w*0.65}" y="${h*0.47}" width="30" height="12" rx="2" fill="#22C55E"/>`;
        s += '</svg>';
        return s;
    },

    // === SCHOOL ===
    _genClassroom(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF8DC', '#E8D5C8', '#DEB887');
        // Chalkboard
        s += `<rect x="${w*0.2}" y="${h*0.08}" width="${w*0.6}" height="${h*0.25}" rx="4" fill="#2D5016"/>`;
        s += `<text x="${w*0.5}" y="${h*0.2}" text-anchor="middle" font-size="16" fill="#FDE68A" font-family="cursive">Hello Class!</text>`;
        // Desks
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 3; col++) {
                const dx = w*0.12 + col*w*0.28;
                const dy = h*0.55 + row*h*0.18;
                s += `<rect x="${dx}" y="${dy}" width="55" height="30" rx="3" fill="#D4A76A"/>`;
                s += `<rect x="${dx+10}" y="${dy-8}" width="35" height="12" rx="3" fill="#60A5FA"/>`;
            }
        }
        // Teacher's desk
        s += `<rect x="${w*0.35}" y="${h*0.38}" width="100" height="35" rx="4" fill="#8B6843"/>`;
        // Apple on desk
        s += `<circle cx="${w*0.55}" cy="${h*0.36}" r="8" fill="#DC2626"/>`;
        s += `<rect x="${w*0.55-1}" y="${h*0.33}" width="3" height="6" fill="#22C55E"/>`;
        // Clock
        s += this._clock(w*0.85, h*0.1);
        s += '</svg>';
        return s;
    },

    _genGym(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        // Gym walls and floor (wood)
        s += `<rect width="${w}" height="${h*0.5}" fill="#FFF5F7"/>`;
        s += `<rect y="${h*0.5}" width="${w}" height="${h*0.5}" fill="#D4A76A"/>`;
        // Wood floor lines
        for (let fx = 0; fx < w; fx += 40) {
            s += `<line x1="${fx}" y1="${h*0.5}" x2="${fx}" y2="${h}" stroke="#C0A070" stroke-width="1" opacity="0.3"/>`;
        }
        // Basketball hoop
        s += `<rect x="${w*0.45}" y="${h*0.1}" width="40" height="30" rx="2" fill="white" stroke="#DC2626" stroke-width="2"/>`;
        s += `<circle cx="${w*0.465+20}" cy="${h*0.25}" r="15" fill="none" stroke="#FB923C" stroke-width="3"/>`;
        // Basketball
        s += `<circle cx="${w*0.5}" cy="${h*0.7}" r="12" fill="#FB923C"/>`;
        s += `<line x1="${w*0.5-12}" y1="${h*0.7}" x2="${w*0.5+12}" y2="${h*0.7}" stroke="#D97706" stroke-width="1.5"/>`;
        // Bleachers
        for (let i = 0; i < 3; i++) {
            s += `<rect x="${w*0.02}" y="${h*0.4+i*18}" width="60" height="14" rx="2" fill="#DC2626"/>`;
        }
        // Score board
        s += `<rect x="${w*0.7}" y="${h*0.05}" width="80" height="40" rx="4" fill="#1F1235"/>`;
        s += `<text x="${w*0.71+40}" y="${h*0.08+20}" text-anchor="middle" font-size="18" fill="#22C55E" font-family="monospace">00 - 00</text>`;
        s += '</svg>';
        return s;
    },

    _genCafeteria(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF8DC', '#E5E7EB', '#FDE68A');
        // Serving counter
        s += `<rect x="0" y="${h*0.35}" width="${w*0.8}" height="30" rx="4" fill="#9CA3AF"/>`;
        s += `<rect x="${w*0.05}" y="${h*0.3}" width="40" height="20" rx="4" fill="#FCA5A5"/>`;
        s += `<rect x="${w*0.2}" y="${h*0.3}" width="40" height="20" rx="4" fill="#86EFAC"/>`;
        s += `<rect x="${w*0.35}" y="${h*0.3}" width="40" height="20" rx="4" fill="#FDE68A"/>`;
        // Tables
        for (let i = 0; i < 3; i++) {
            const tx = w*0.1+i*w*0.3;
            s += `<rect x="${tx}" y="${h*0.6}" width="70" height="12" rx="4" fill="#60A5FA"/>`;
            s += `<rect x="${tx+5}" y="${h*0.55}" width="24" height="8" rx="2" fill="#C084FC"/>`;
            s += `<rect x="${tx+40}" y="${h*0.55}" width="24" height="8" rx="2" fill="#C084FC"/>`;
        }
        // Milk cartons
        s += `<rect x="${w*0.7}" y="${h*0.3}" width="15" height="22" rx="2" fill="white" stroke="#D1D5DB" stroke-width="1"/>`;
        s += `<rect x="${w*0.72}" y="${h*0.3}" width="11" height="8" fill="#DC2626"/>`;
        s += '</svg>';
        return s;
    },

    _genSchoolYard(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.3}" fill="#87CEEB"/>`;
        s += `<rect y="${h*0.3}" width="${w}" height="${h*0.7}" fill="#86EFAC"/>`;
        // Soccer field markings
        s += `<ellipse cx="${w*0.5}" cy="${h*0.6}" rx="50" ry="30" fill="none" stroke="white" stroke-width="2"/>`;
        s += `<line x1="${w*0.5}" y1="${h*0.35}" x2="${w*0.5}" y2="${h*0.85}" stroke="white" stroke-width="2"/>`;
        // Goals
        s += `<rect x="${w*0.05}" y="${h*0.5}" width="8" height="40" rx="2" fill="white" stroke="#D1D5DB"/>`;
        s += `<rect x="${w*0.87}" y="${h*0.5}" width="8" height="40" rx="2" fill="white" stroke="#D1D5DB"/>`;
        // Soccer ball
        s += `<circle cx="${w*0.45}" cy="${h*0.6}" r="8" fill="white" stroke="#374151" stroke-width="1.5"/>`;
        // Jump rope on ground
        s += `<path d="M${w*0.6} ${h*0.8} Q${w*0.65} ${h*0.75} ${w*0.75} ${h*0.82}" fill="none" stroke="#FF6B9D" stroke-width="3"/>`;
        s += '</svg>';
        return s;
    },

    // === REMAINING STUBS (quick but valid) ===
    _genReception(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#EFF6FF', '#F3F4F6', '#BFDBFE');
        s += `<rect x="${w*0.2}" y="${h*0.45}" width="${w*0.6}" height="40" rx="6" fill="#BFDBFE"/>`;
        s += `<rect x="${w*0.35}" y="${h*0.35}" width="30" height="20" rx="3" fill="#E5E7EB"/>`;
        s += `<text x="${w*0.5}" y="${h*0.2}" text-anchor="middle" font-size="14" fill="#2563EB" font-weight="bold">WELCOME</text>`;
        // Chairs
        s += `<rect x="${w*0.1}" y="${h*0.7}" width="60" height="20" rx="4" fill="#93C5FD"/>`;
        s += `<rect x="${w*0.7}" y="${h*0.7}" width="60" height="20" rx="4" fill="#93C5FD"/>`;
        s += '</svg>';
        return s;
    },

    _genPatientRoom(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#EFF6FF', '#F3F4F6', '#BFDBFE');
        // Hospital bed
        s += `<rect x="${w*0.1}" y="${h*0.45}" width="180" height="60" rx="4" fill="white" stroke="#D1D5DB" stroke-width="2"/>`;
        s += `<rect x="${w*0.12}" y="${h*0.47}" width="50" height="30" rx="4" fill="#BFDBFE"/>`;
        // IV stand
        s += `<line x1="${w*0.55}" y1="${h*0.2}" x2="${w*0.55}" y2="${h*0.6}" stroke="#D1D5DB" stroke-width="3"/>`;
        s += `<rect x="${w*0.53}" y="${h*0.2}" width="12" height="18" rx="2" fill="#BFDBFE"/>`;
        // Heart monitor
        s += `<rect x="${w*0.65}" y="${h*0.35}" width="60" height="40" rx="4" fill="#1F1235"/>`;
        s += `<path d="M${w*0.67} ${h*0.44} l5 0 l3 -8 l4 16 l3 -8 l5 0" stroke="#22C55E" stroke-width="2" fill="none"/>`;
        s += this._window(w*0.7, h*0.05);
        s += '</svg>';
        return s;
    },

    _genNursery(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF0F5', '#FFF5F7', '#FFB3D1');
        // Cribs
        for (let i = 0; i < 3; i++) {
            const cx = w*0.1+i*w*0.3;
            s += `<rect x="${cx}" y="${h*0.5}" width="65" height="35" rx="4" fill="white" stroke="#FFB3D1" stroke-width="2"/>`;
            s += `<rect x="${cx+10}" y="${h*0.53}" width="45" height="20" rx="3" fill="#BFDBFE"/>`;
        }
        // Mobile
        s += `<g transform="translate(${w*0.25}, ${h*0.2})">
            <line x1="0" y1="0" x2="0" y2="25" stroke="#D1D5DB" stroke-width="1.5"/>
            <rect x="-20" y="0" width="40" height="3" fill="#D1D5DB"/>
            <circle cx="-15" cy="10" r="5" fill="#FF6B9D"/>
            <circle cx="0" cy="15" r="5" fill="#FDE68A"/>
            <circle cx="15" cy="10" r="5" fill="#60A5FA"/>
        </g>`;
        s += '</svg>';
        return s;
    },

    _genCafeInside(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF8DC', '#D4A76A', '#DEB887');
        // Counter
        s += `<rect x="0" y="${h*0.4}" width="${w*0.4}" height="50" rx="6" fill="#8B6843"/>`;
        // Coffee machine
        s += `<rect x="${w*0.05}" y="${h*0.25}" width="40" height="40" rx="4" fill="#6B7280"/>`;
        s += `<circle cx="${w*0.065+10}" cy="${h*0.3}" r="6" fill="#374151"/>`;
        // Menu board
        s += `<rect x="${w*0.02}" y="${h*0.05}" width="80" height="50" rx="4" fill="#1F1235"/>`;
        s += `<text x="${w*0.02+40}" y="${h*0.08+15}" text-anchor="middle" font-size="10" fill="#FDE68A">MENU</text>`;
        s += `<text x="${w*0.02+40}" y="${h*0.08+28}" text-anchor="middle" font-size="8" fill="white">Coffee $3 • Tea $2</text>`;
        // Tables
        s += `<circle cx="${w*0.55}" cy="${h*0.55}" r="25" fill="#D4A76A"/>`;
        s += `<rect x="${w*0.52}" y="${h*0.62}" width="25" height="30" rx="4" fill="#8B6843"/>`;
        s += `<circle cx="${w*0.8}" cy="${h*0.5}" r="25" fill="#D4A76A"/>`;
        // Coffee cups
        s += `<rect x="${w*0.52}" y="${h*0.5}" width="10" height="12" rx="2" fill="white"/>`;
        s += `<rect x="${w*0.77}" y="${h*0.45}" width="10" height="12" rx="2" fill="white"/>`;
        // Pastry display
        s += `<rect x="${w*0.22}" y="${h*0.35}" width="40" height="25" rx="3" fill="#E5E7EB" opacity="0.7"/>`;
        s += `<circle cx="${w*0.27}" cy="${h*0.4}" r="5" fill="#FB923C"/>`;
        s += `<circle cx="${w*0.35}" cy="${h*0.4}" r="5" fill="#FCA5A5"/>`;
        s += '</svg>';
        return s;
    },

    _genPatio(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.3}" fill="#87CEEB"/>`;
        s += `<rect y="${h*0.3}" width="${w}" height="${h*0.7}" fill="#E8D5C8"/>`;
        // Patio tiles
        for (let tx = 0; tx < w; tx += 40) for (let ty = h*0.3; ty < h; ty += 40) {
            s += `<rect x="${tx}" y="${ty}" width="38" height="38" fill="${(tx+ty)%80===0?'#D4C5A9':'#E8D5C8'}" rx="1"/>`;
        }
        // Tables with umbrellas
        for (let i = 0; i < 2; i++) {
            const ux = w*0.25+i*w*0.4;
            s += `<circle cx="${ux}" cy="${h*0.6}" r="25" fill="#D4A76A"/>`;
            s += `<rect x="${ux-2}" y="${h*0.3}" width="4" height="${h*0.3}" fill="#6B7280"/>`;
            s += `<ellipse cx="${ux}" cy="${h*0.32}" rx="35" ry="12" fill="${i===0?'#FF6B9D':'#60A5FA'}"/>`;
        }
        // Fence
        s += `<rect x="0" y="${h*0.28}" width="${w}" height="6" fill="white"/>`;
        // Hanging lights
        for (let lx = w*0.1; lx < w*0.9; lx += 30) {
            s += `<circle cx="${lx}" cy="${h*0.35}" r="4" fill="#FDE68A" opacity="0.7"/>`;
        }
        s += '</svg>';
        return s;
    },

    _genTruckBay(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h}" fill="#E5E7EB"/>`;
        s += `<rect y="${h*0.85}" width="${w}" height="${h*0.15}" fill="#9CA3AF"/>`;
        // Big garage door
        s += `<rect x="${w*0.05}" y="${h*0.05}" width="${w*0.6}" height="${h*0.8}" fill="#D1D5DB" stroke="#9CA3AF" stroke-width="3"/>`;
        for (let gy = h*0.05; gy < h*0.85; gy += 20) {
            s += `<line x1="${w*0.05}" y1="${gy}" x2="${w*0.65}" y2="${gy}" stroke="#B0B8C4" stroke-width="1"/>`;
        }
        // Fire truck (simplified)
        s += `<rect x="${w*0.1}" y="${h*0.5}" width="180" height="60" rx="6" fill="#DC2626"/>`;
        s += `<rect x="${w*0.1}" y="${h*0.45}" width="60" height="40" rx="4" fill="#DC2626"/>`;
        s += `<rect x="${w*0.12}" y="${h*0.47}" width="30" height="25" rx="3" fill="#BFDBFE"/>`;
        s += `<circle cx="${w*0.16}" cy="${h*0.6+20}" r="12" fill="#374151"/>`;
        s += `<circle cx="${w*0.4}" cy="${h*0.6+20}" r="12" fill="#374151"/>`;
        // Ladder on truck
        s += `<rect x="${w*0.22}" y="${h*0.45}" width="100" height="6" rx="2" fill="#FDE68A"/>`;
        // Equipment wall
        s += `<rect x="${w*0.72}" y="${h*0.1}" width="80" height="50" rx="4" fill="#6B7280"/>`;
        s += `<circle cx="${w*0.78}" cy="${h*0.2}" r="8" fill="#FDE68A"/>`;
        s += `<rect x="${w*0.82}" y="${h*0.15}" width="8" height="30" rx="2" fill="#DC2626"/>`;
        s += '</svg>';
        return s;
    },

    _genFireLiving(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF5F7', '#F0D4C8', '#DC2626');
        // Couch
        s += `<rect x="${w*0.1}" y="${h*0.5}" width="150" height="55" rx="8" fill="#DC2626"/>`;
        s += `<rect x="${w*0.12}" y="${h*0.52}" width="40" height="35" rx="4" fill="#FCA5A5"/>`;
        s += `<rect x="${w*0.3}" y="${h*0.52}" width="40" height="35" rx="4" fill="#FCA5A5"/>`;
        // TV
        s += `<rect x="${w*0.6}" y="${h*0.25}" width="100" height="60" rx="4" fill="#1F1235"/>`;
        s += `<rect x="${w*0.61}" y="${h*0.26}" width="96" height="54" rx="2" fill="#60A5FA"/>`;
        // Pole
        s += `<circle cx="${w*0.85}" cy="${h*0.3}" r="12" fill="#FDE68A" opacity="0.5"/>`;
        s += `<rect x="${w*0.84}" y="${h*0.05}" width="4" height="${h*0.9}" fill="#D4A76A"/>`;
        // Dalmatian spot pattern on rug
        s += `<ellipse cx="${w*0.35}" cy="${h*0.82}" rx="100" ry="30" fill="white" opacity="0.3"/>`;
        s += `<circle cx="${w*0.3}" cy="${h*0.8}" r="6" fill="#374151" opacity="0.3"/>`;
        s += `<circle cx="${w*0.4}" cy="${h*0.83}" r="5" fill="#374151" opacity="0.3"/>`;
        s += `<circle cx="${w*0.35}" cy="${h*0.78}" r="4" fill="#374151" opacity="0.3"/>`;
        s += '</svg>';
        return s;
    },

    _genReadingRoom(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#F5F0E8', '#D4A76A', '#8B6843');
        // Bookshelves
        for (let bx = 0; bx < 2; bx++) {
            const sx = w*0.02 + bx*w*0.7;
            s += `<rect x="${sx}" y="${h*0.1}" width="80" height="${h*0.5}" rx="4" fill="#8B6843"/>`;
            for (let shelf = 0; shelf < 4; shelf++) {
                const sy = h*0.12 + shelf * h*0.12;
                s += `<rect x="${sx}" y="${sy+h*0.08}" width="80" height="4" fill="#6B4423"/>`;
                for (let book = 0; book < 5; book++) {
                    const bColor = ['#DC2626','#2563EB','#22C55E','#FDE68A','#C084FC'][book];
                    s += `<rect x="${sx+5+book*14}" y="${sy}" width="10" height="${h*0.08}" rx="1" fill="${bColor}"/>`;
                }
            }
        }
        // Reading table
        s += `<rect x="${w*0.3}" y="${h*0.65}" width="160" height="40" rx="6" fill="#D4A76A"/>`;
        // Reading lamp
        s += `<g transform="translate(${w*0.55}, ${h*0.55})">
            <rect x="-3" y="0" width="6" height="25" fill="#6B7280"/>
            <ellipse cx="0" cy="0" rx="15" ry="10" fill="#FDE68A" opacity="0.8"/>
        </g>`;
        // Armchairs
        s += `<rect x="${w*0.25}" y="${h*0.72}" width="40" height="35" rx="8" fill="#22C55E"/>`;
        s += `<rect x="${w*0.58}" y="${h*0.72}" width="40" height="35" rx="8" fill="#C084FC"/>`;
        s += '</svg>';
        return s;
    },

    _genKidsSection(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#FFF0F5', '#FFF5F7', '#FF6B9D');
        // Colorful wall mural
        s += `<circle cx="${w*0.2}" cy="${h*0.12}" r="20" fill="#FDE68A"/>`;
        s += `<circle cx="${w*0.4}" cy="${h*0.15}" r="15" fill="#FF6B9D"/>`;
        s += `<circle cx="${w*0.6}" cy="${h*0.1}" r="18" fill="#60A5FA"/>`;
        s += `<circle cx="${w*0.8}" cy="${h*0.14}" r="16" fill="#22C55E"/>`;
        // Low bookshelves
        s += `<rect x="${w*0.05}" y="${h*0.55}" width="${w*0.35}" height="30" rx="4" fill="#FB923C"/>`;
        s += `<rect x="${w*0.55}" y="${h*0.55}" width="${w*0.35}" height="30" rx="4" fill="#C084FC"/>`;
        // Bean bags
        s += `<ellipse cx="${w*0.25}" cy="${h*0.82}" rx="25" ry="18" fill="#FF6B9D"/>`;
        s += `<ellipse cx="${w*0.55}" cy="${h*0.8}" rx="25" ry="18" fill="#60A5FA"/>`;
        s += `<ellipse cx="${w*0.8}" cy="${h*0.83}" rx="25" ry="18" fill="#22C55E"/>`;
        // Carpet with ABC
        s += `<rect x="${w*0.2}" y="${h*0.7}" width="${w*0.6}" height="10" rx="2" fill="#FDE68A" opacity="0.3"/>`;
        s += '</svg>';
        return s;
    },

    _genComputerLab(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#F3F4F6', '#E5E7EB', '#60A5FA');
        // Computer desks
        for (let i = 0; i < 4; i++) {
            const cx = w*0.05 + i*w*0.24;
            s += `<rect x="${cx}" y="${h*0.45}" width="70" height="35" rx="3" fill="#D4A76A"/>`;
            // Monitor
            s += `<rect x="${cx+15}" y="${h*0.3}" width="40" height="30" rx="3" fill="#374151"/>`;
            s += `<rect x="${cx+17}" y="${h*0.32}" width="36" height="22" rx="2" fill="#60A5FA"/>`;
            // Keyboard
            s += `<rect x="${cx+12}" y="${h*0.47}" width="46" height="10" rx="2" fill="#E5E7EB"/>`;
            // Chair
            s += `<rect x="${cx+20}" y="${h*0.65}" width="30" height="20" rx="4" fill="#374151"/>`;
        }
        // Printer
        s += `<rect x="${w*0.8}" y="${h*0.4}" width="50" height="30" rx="4" fill="#6B7280"/>`;
        s += `<rect x="${w*0.82}" y="${h*0.35}" width="20" height="8" rx="2" fill="white"/>`;
        s += '</svg>';
        return s;
    },

    _genLivingRoomNB(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += this._wallAndFloor(w, h, '#F0FDF4', '#E8D5C8', '#22C55E');
        // Green couch
        s += `<rect x="${w*0.15}" y="${h*0.5}" width="160" height="55" rx="10" fill="#22C55E"/>`;
        s += `<rect x="${w*0.18}" y="${h*0.4}" width="150" height="25" rx="6" fill="#16A34A"/>`;
        // Coffee table
        s += `<rect x="${w*0.25}" y="${h*0.7}" width="100" height="30" rx="4" fill="#8B6843"/>`;
        // Window
        s += this._window(w*0.55, 30, 70, 60);
        // Plant
        s += `<rect x="${w*0.8}" y="${h*0.55}" width="20" height="25" rx="4" fill="#8B6843"/>`;
        s += `<ellipse cx="${w*0.81}" cy="${h*0.48}" rx="18" ry="20" fill="#22C55E"/>`;
        // Pictures
        s += this._picture(w*0.1, h*0.1, 40, 30, '#22C55E');
        s += this._picture(w*0.78, h*0.1, 40, 30, '#22C55E');
        s += '</svg>';
        return s;
    },

    _genBackyard(w, h) {
        let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="scene-svg">`;
        s += `<rect width="${w}" height="${h*0.3}" fill="#87CEEB"/>`;
        s += `<rect y="${h*0.3}" width="${w}" height="${h*0.7}" fill="#86EFAC"/>`;
        // Garden beds
        for (let i = 0; i < 4; i++) {
            s += `<rect x="${w*0.1+i*w*0.2}" y="${h*0.5}" width="50" height="30" rx="4" fill="#8B6843"/>`;
            const flowers = ['#FF6B9D', '#FDE047', '#C084FC', '#FB923C'];
            for (let f = 0; f < 3; f++) {
                const fx = w*0.12+i*w*0.2+f*16;
                s += `<line x1="${fx}" y1="${h*0.5}" x2="${fx}" y2="${h*0.44}" stroke="#22C55E" stroke-width="2"/>`;
                s += `<circle cx="${fx}" cy="${h*0.43}" r="4" fill="${flowers[i]}"/>`;
            }
        }
        // Treehouse
        s += `<rect x="${w*0.75}" y="${h*0.35}" width="12" height="${h*0.45}" fill="#8B6843"/>`;
        s += `<rect x="${w*0.7}" y="${h*0.25}" width="60" height="40" rx="4" fill="#D4A76A"/>`;
        s += `<polygon points="${w*0.7},${h*0.25} ${w*0.7+30},${h*0.15} ${w*0.7+60},${h*0.25}" fill="#DC2626"/>`;
        // Dog house
        s += `<rect x="${w*0.05}" y="${h*0.7}" width="40" height="30" rx="2" fill="#DC2626"/>`;
        s += `<polygon points="${w*0.05},${h*0.7} ${w*0.05+20},${h*0.62} ${w*0.05+40},${h*0.7}" fill="#B91C1C"/>`;
        s += `<ellipse cx="${w*0.05+20}" cy="${h*0.82}" rx="8" ry="10" fill="#1F1235"/>`;
        // Sun
        s += `<circle cx="${w*0.88}" cy="${h*0.08}" r="25" fill="#FDE68A"/>`;
        s += '</svg>';
        return s;
    },
};
