/* ============================================
   KIRA BIRA - World Map: Cartoon Bismarck, ND
   A cute kawaii top-down map of Bismarck with
   tappable buildings, the Missouri River,
   streets, parks, and landmarks
   ============================================ */

const WorldMap = {
    // Map viewport state (accessed as WorldMap.viewport by navigation.js)
    viewport: {
        viewX: 0,
        viewY: 0,
        scale: 1,
    },
    isDragging: false,
    dragStart: { x: 0, y: 0 },
    viewStart: { x: 0, y: 0 },
    mapWidth: 2400,
    mapHeight: 1600,

    // All buildings/locations on the map
    buildings: {
        state_capitol: {
            id: 'state_capitol',
            name: 'State Capitol',
            icon: '🏛️',
            description: 'The famous 19-story Art Deco tower',
            x: 830, y: 640,
            width: 320, height: 420,
            color: '#E8D5B7',
            roofColor: '#8B7355',
            type: 'landmark',
            rooms: ['lobby', 'office', 'observation_deck'],
            unlocked: true
        },
        home_sweet: {
            id: 'home_sweet',
            name: 'My House',
            icon: '🏠',
            description: 'Your cozy family home',
            x: 400, y: 350,
            width: 110, height: 100,
            color: '#FFB3D1',
            roofColor: '#E84580',
            type: 'house',
            rooms: ['living_room', 'bedroom', 'kitchen', 'yard'],
            unlocked: true
        },
        kirkwood_mall: {
            id: 'kirkwood_mall',
            name: 'Kirkwood Mall',
            icon: '🛍️',
            description: 'Shop til you drop!',
            x: 1200, y: 300,
            width: 180, height: 120,
            color: '#C084FC',
            roofColor: '#9333EA',
            type: 'shop',
            rooms: ['food_court', 'clothing_store', 'toy_store'],
            unlocked: true
        },
        cathedral: {
            id: 'cathedral',
            name: 'Cathedral',
            icon: '⛪',
            description: 'Cathedral of the Holy Spirit',
            x: 600, y: 550,
            width: 100, height: 140,
            color: '#FDE8D0',
            roofColor: '#B8860B',
            type: 'landmark',
            rooms: ['nave', 'garden'],
            unlocked: true
        },
        sertoma_park: {
            id: 'sertoma_park',
            name: 'Sertoma Park',
            icon: '🌳',
            description: 'Playground, splash pad & trails!',
            x: 300, y: 800,
            width: 200, height: 160,
            color: '#86EFAC',
            roofColor: '#22C55E',
            type: 'park',
            rooms: ['playground', 'splash_pad', 'picnic_area'],
            unlocked: true
        },
        heritage_center: {
            id: 'heritage_center',
            name: 'Heritage Center',
            icon: '🏛️',
            description: 'ND Heritage Center & State Museum',
            x: 1220, y: 640,
            width: 150, height: 110,
            color: '#FED7AA',
            roofColor: '#EA580C',
            type: 'landmark',
            rooms: ['dinosaur_hall', 'history_gallery', 'gift_shop'],
            unlocked: true
        },
        school: {
            id: 'school',
            name: 'Bismarck School',
            icon: '🏫',
            description: 'Time to learn!',
            x: 1400, y: 550,
            width: 140, height: 100,
            color: '#FCA5A5',
            roofColor: '#DC2626',
            type: 'school',
            rooms: ['classroom', 'gym', 'cafeteria', 'playground_school'],
            unlocked: true
        },
        hospital: {
            id: 'hospital',
            name: 'Bismarck Hospital',
            icon: '🏥',
            description: 'Taking care of everyone!',
            x: 1600, y: 400,
            width: 140, height: 120,
            color: '#BFDBFE',
            roofColor: '#2563EB',
            type: 'hospital',
            rooms: ['reception', 'patient_room', 'nursery'],
            unlocked: false
        },
        downtown_cafe: {
            id: 'downtown_cafe',
            name: 'BisMarks Cafe',
            icon: '☕',
            description: 'Best coffee on Main Street!',
            x: 700, y: 280,
            width: 90, height: 80,
            color: '#FDE68A',
            roofColor: '#D97706',
            type: 'shop',
            rooms: ['cafe_inside', 'patio'],
            unlocked: true
        },
        fire_station: {
            id: 'fire_station',
            name: 'Fire Station',
            icon: '🚒',
            description: 'Bismarck Fire Department',
            x: 1100, y: 780,
            width: 120, height: 100,
            color: '#FCA5A5',
            roofColor: '#B91C1C',
            type: 'service',
            rooms: ['truck_bay', 'living_quarters'],
            unlocked: true
        },
        library: {
            id: 'library',
            name: 'Public Library',
            icon: '📚',
            description: 'Bismarck Public Library',
            x: 550, y: 180,
            width: 110, height: 90,
            color: '#A5B4FC',
            roofColor: '#4338CA',
            type: 'landmark',
            rooms: ['reading_room', 'kids_section', 'computer_lab'],
            unlocked: true
        },
        neighbor_house: {
            id: 'neighbor_house',
            name: "Neighbor's House",
            icon: '🏡',
            description: 'Your friendly neighbor!',
            x: 250, y: 380,
            width: 100, height: 90,
            color: '#BBF7D0',
            roofColor: '#16A34A',
            type: 'house',
            rooms: ['living_room_nb', 'backyard'],
            unlocked: true
        },
        apartment: {
            id: 'apartment',
            name: 'River Apartments',
            icon: '🏢',
            description: 'Apartments with a river view',
            x: 180, y: 600,
            width: 100, height: 130,
            color: '#D4C5A9', 
            roofColor: '#78716C',
            type: 'house',
            rooms: ['apt_1', 'apt_2', 'rooftop'],
            unlocked: false
        },
        pet_shop: {
            id: 'pet_shop',
            name: 'Paws & Claws',
            icon: '🐾',
            description: 'Pet store & grooming',
            x: 1350, y: 280,
            width: 90, height: 80,
            color: '#FBCFE8',
            roofColor: '#DB2777',
            type: 'shop',
            rooms: ['pet_store', 'grooming_salon'],
            unlocked: false
        }
    },

    // === RENDER THE FULL MAP SVG ===
    renderMap(containerWidth, containerHeight) {
        const w = this.mapWidth;
        const h = this.mapHeight;

        let svg = `<svg class="world-map-svg" viewBox="0 0 ${w} ${h}" 
            xmlns="http://www.w3.org/2000/svg" 
            preserveAspectRatio="xMidYMid meet">`;

        // Defs (patterns, gradients)
        svg += this._renderDefs(w, h);

        // Sky / ground background
        svg += this._renderBackground(w, h);

        // Roads
        svg += this._renderRoads(w, h);

        // Missouri River
        svg += this._renderRiver(w, h);

        // Liberty Memorial Bridge
        svg += this._renderBridge(w, h);

        // Railroad tracks
        svg += this._renderRailroad(w, h);

        // Parks / green areas
        svg += this._renderParks(w, h);

        // Trees and decorations
        svg += this._renderDecorations(w, h);

        // Buildings
        svg += this._renderBuildings(w, h);

        // Labels
        svg += this._renderLabels(w, h);

        // Clouds
        svg += this._renderClouds(w, h);

        svg += '</svg>';
        return svg;
    },

    // === DEFS ===
    _renderDefs(w, h) {
        return `<defs>
            <!-- Grass pattern -->
            <pattern id="grass-pat" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="20" height="20" fill="#8FD694"/>
                <circle cx="5" cy="8" r="1.5" fill="#7BC67F" opacity="0.6"/>
                <circle cx="15" cy="4" r="1" fill="#A3E0A8" opacity="0.5"/>
                <circle cx="10" cy="16" r="1.2" fill="#7BC67F" opacity="0.4"/>
            </pattern>
            <!-- Water pattern -->
            <pattern id="water-pat" width="30" height="16" patternUnits="userSpaceOnUse">
                <rect width="30" height="16" fill="#60A5FA"/>
                <path d="M0 8 Q7 4 15 8 Q23 12 30 8" fill="none" stroke="#93C5FD" stroke-width="1.5" opacity="0.6"/>
                <path d="M0 14 Q7 10 15 14 Q23 18 30 14" fill="none" stroke="#93C5FD" stroke-width="1" opacity="0.4"/>
            </pattern>
            <!-- Road pattern -->
            <pattern id="road-dash" width="30" height="4" patternUnits="userSpaceOnUse">
                <rect width="30" height="4" fill="transparent"/>
                <rect x="2" y="1" width="12" height="2" rx="1" fill="#FDE68A" opacity="0.8"/>
            </pattern>
            <!-- Sand/path pattern -->
            <pattern id="sand-pat" width="12" height="12" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="#F5DEB3"/>
                <circle cx="3" cy="3" r="0.8" fill="#E8D5A0" opacity="0.5"/>
                <circle cx="9" cy="7" r="0.6" fill="#E8D5A0" opacity="0.4"/>
            </pattern>
            <!-- Shadow filter -->
            <filter id="building-shadow" x="-10%" y="-5%" width="120%" height="130%">
                <feDropShadow dx="3" dy="5" stdDeviation="4" flood-color="#000" flood-opacity="0.15"/>
            </filter>
            <filter id="soft-shadow" x="-10%" y="-5%" width="120%" height="120%">
                <feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="0.1"/>
            </filter>
            <!-- Glow for selected -->
            <filter id="building-glow">
                <feGaussianBlur stdDeviation="6" result="blur"/>
                <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>`;
    },

    // === BACKGROUND ===
    _renderBackground(w, h) {
        return `
        <!-- Ground -->
        <rect width="${w}" height="${h}" fill="url(#grass-pat)"/>
        <!-- Subtle gradient overlay for depth -->
        <rect width="${w}" height="${h}" fill="url(#bg-gradient)" opacity="0.15"/>
        <linearGradient id="bg-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#A7F3D0"/>
            <stop offset="100%" stop-color="#86EFAC"/>
        </linearGradient>
        `;
    },

    // === ROADS ===
    _renderRoads(w, h) {
        let roads = '<g class="roads">';
        
        // Main Street (horizontal through town)
        roads += `<rect x="0" y="340" width="${w}" height="40" rx="2" fill="#9CA3AF"/>`;
        roads += `<rect x="0" y="358" width="${w}" height="4" fill="url(#road-dash)"/>`;

        // Broadway (vertical street)
        roads += `<rect x="780" y="0" width="40" height="${h}" rx="2" fill="#9CA3AF"/>`;
        roads += `<rect x="798" y="0" width="4" height="${h}" fill="url(#road-dash)"/>`;

        // State Street (another vertical)
        roads += `<rect x="1080" y="0" width="36" height="${h}" rx="2" fill="#9CA3AF"/>`;
        roads += `<rect x="1096" y="0" width="4" height="${h}" fill="url(#road-dash)"/>`;

        // Divide Avenue (route through south)
        roads += `<rect x="0" y="700" width="${w}" height="36" rx="2" fill="#9CA3AF"/>`;
        roads += `<rect x="0" y="716" width="${w}" height="4" fill="url(#road-dash)"/>`;

        // Interstate 94 (wide highway along top)
        roads += `<rect x="0" y="120" width="${w}" height="50" rx="4" fill="#6B7280"/>`;
        roads += `<rect x="0" y="143" width="${w}" height="4" fill="url(#road-dash)"/>`;
        // I-94 label
        roads += `<rect x="100" y="128" width="50" height="30" rx="4" fill="#2563EB"/>`;
        roads += `<text x="125" y="148" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="white">I-94</text>`;

        // Residential streets
        roads += `<rect x="200" y="420" width="300" height="20" rx="2" fill="#B0B8C4"/>`;
        roads += `<rect x="200" y="500" width="250" height="18" rx="2" fill="#B0B8C4"/>`;

        // More side streets
        roads += `<rect x="1200" y="400" width="400" height="24" rx="2" fill="#B0B8C4"/>`;
        roads += `<rect x="1300" y="500" width="300" height="20" rx="2" fill="#B0B8C4"/>`;

        roads += '</g>';
        return roads;
    },

    // === MISSOURI RIVER ===
    _renderRiver(w, h) {
        return `<g class="river">
            <!-- Missouri River - wide winding water -->
            <path d="M0 900 
                     Q200 850 350 920 
                     Q500 990 700 940 
                     Q900 890 1100 950 
                     Q1300 1010 1500 960 
                     Q1700 910 1900 970 
                     Q2100 1030 2400 980
                     L2400 1150
                     Q2100 1200 1900 1140
                     Q1700 1080 1500 1130
                     Q1300 1180 1100 1120
                     Q900 1060 700 1110
                     Q500 1160 350 1090
                     Q200 1020 0 1070
                     Z" 
                 fill="url(#water-pat)" stroke="#3B82F6" stroke-width="2" opacity="0.9"/>
            
            <!-- River shimmer highlights -->
            <path d="M100 940 Q250 910 400 950 Q550 990 700 960" 
                  fill="none" stroke="white" stroke-width="2" opacity="0.3"/>
            <path d="M800 920 Q950 890 1100 930 Q1250 970 1400 940" 
                  fill="none" stroke="white" stroke-width="1.5" opacity="0.25"/>
            <path d="M1500 940 Q1650 910 1800 950 Q1950 990 2100 960" 
                  fill="none" stroke="white" stroke-width="1.5" opacity="0.2"/>

            <!-- River label -->
            <text x="900" y="1020" text-anchor="middle" font-family="'Fredoka One',cursive" 
                  font-size="28" fill="#1E40AF" opacity="0.5" 
                  transform="rotate(-3 900 1020)">Missouri River</text>
        </g>`;
    },

    // === LIBERTY MEMORIAL BRIDGE ===
    _renderBridge(w, h) {
        return `<g class="bridge">
            <!-- Bridge deck -->
            <rect x="760" y="890" width="80" height="260" rx="4" fill="#9CA3AF"/>
            <!-- Bridge sides/railings -->
            <rect x="756" y="890" width="6" height="260" fill="#6B7280"/>
            <rect x="838" y="890" width="6" height="260" fill="#6B7280"/>
            <!-- Bridge arches -->
            <path d="M760 950 Q800 930 840 950" fill="none" stroke="#6B7280" stroke-width="4"/>
            <path d="M760 1000 Q800 980 840 1000" fill="none" stroke="#6B7280" stroke-width="4"/>
            <path d="M760 1050 Q800 1030 840 1050" fill="none" stroke="#6B7280" stroke-width="4"/>
            <path d="M760 1100 Q800 1080 840 1100" fill="none" stroke="#6B7280" stroke-width="4"/>
            <!-- Road markings on bridge -->
            <rect x="795" y="890" width="4" height="260" fill="url(#road-dash)"/>
            <!-- Bridge label -->
            <text x="800" y="880" text-anchor="middle" font-family="'Nunito',sans-serif" 
                  font-size="12" font-weight="bold" fill="#4B5563">Liberty Memorial Bridge</text>
        </g>`;
    },

    // === RAILROAD ===
    _renderRailroad(w, h) {
        let rr = '<g class="railroad">';
        // BNSF tracks (diagonal through town)
        const trackY = 760;
        // Track bed
        rr += `<rect x="0" y="${trackY}" width="${w}" height="12" fill="#8B7355"/>`;
        // Rails
        rr += `<rect x="0" y="${trackY+1}" width="${w}" height="2" fill="#4B5563"/>`;
        rr += `<rect x="0" y="${trackY+9}" width="${w}" height="2" fill="#4B5563"/>`;
        // Ties
        for (let tx = 0; tx < w; tx += 18) {
            rr += `<rect x="${tx}" y="${trackY-1}" width="4" height="14" fill="#6B4423" opacity="0.7"/>`;
        }
        rr += '</g>';
        return rr;
    },

    // === PARKS ===
    _renderParks(w, h) {
        let parks = '<g class="parks">';

        // Sertoma Park area (larger green area)
        parks += `<ellipse cx="400" cy="870" rx="200" ry="80" fill="#6EE7B7" opacity="0.5"/>`;
        // Park paths
        parks += `<path d="M300 860 Q400 840 500 860" fill="none" stroke="#F5DEB3" stroke-width="6" opacity="0.6"/>`;
        parks += `<path d="M350 830 Q400 870 450 830" fill="none" stroke="#F5DEB3" stroke-width="4" opacity="0.5"/>`;

        // Capitol Grounds (large managed lawn — renders behind the building)
        parks += `<rect x="805" y="280" width="370" height="380" rx="35" fill="#86EFAC" opacity="0.3"/>`;
        parks += `<rect x="815" y="300" width="350" height="350" rx="25" fill="#A7F3D0" opacity="0.2"/>`;

        // River walk area
        parks += `<ellipse cx="600" cy="880" rx="80" ry="30" fill="#BBF7D0" opacity="0.4"/>`;

        parks += '</g>';
        return parks;
    },

    // === DECORATIONS (trees, flowers, etc.) ===
    _renderDecorations(w, h) {
        let deco = '<g class="decorations">';

        // Tree helper
        const tree = (x, y, size = 1) => {
            const s = size;
            return `<g transform="translate(${x},${y}) scale(${s})">
                <rect x="-4" y="0" width="8" height="16" rx="2" fill="#8B6843"/>
                <ellipse cx="0" cy="-8" rx="16" ry="18" fill="#4ADE80"/>
                <ellipse cx="-6" cy="-4" rx="10" ry="12" fill="#22C55E"/>
                <ellipse cx="6" cy="-6" rx="10" ry="11" fill="#34D399"/>
            </g>`;
        };

        // Pine tree
        const pine = (x, y, size = 1) => {
            const s = size;
            return `<g transform="translate(${x},${y}) scale(${s})">
                <rect x="-3" y="0" width="6" height="14" rx="1" fill="#6B4423"/>
                <polygon points="0,-30 -14,0 14,0" fill="#22C55E"/>
                <polygon points="0,-22 -11,-2 11,-2" fill="#16A34A"/>
                <polygon points="0,-14 -8,-4 8,-4" fill="#15803D"/>
            </g>`;
        };

        // Flower
        const flower = (x, y, color = '#FF6B9D') => {
            return `<g transform="translate(${x},${y})">
                <line x1="0" y1="0" x2="0" y2="8" stroke="#22C55E" stroke-width="2"/>
                <circle cx="0" cy="0" r="4" fill="${color}"/>
                <circle cx="0" cy="0" r="2" fill="#FDE68A"/>
            </g>`;
        };

        // Scatter trees around the map
        const treePositions = [
            [80, 280], [150, 200], [50, 450], [120, 550],
            [470, 250], [530, 300], [650, 200], [240, 180],
            [950, 200], [1050, 280], [1150, 200], [900, 320],
            [1500, 200], [1600, 280], [1700, 180], [1800, 250],
            [300, 840], [350, 810], [420, 860], [480, 830], [350, 880], [450, 900],
            [200, 850], [500, 870], [250, 900],
            [100, 700], [200, 680], [1400, 680], [1700, 660],
            [1900, 400], [2000, 300], [2100, 480], [2200, 350],
            [60, 950], [150, 980], [2300, 900], [2200, 960],
            [1000, 850], [1050, 830],
        ];
        treePositions.forEach(([x, y], i) => {
            deco += (i % 3 === 0) ? pine(x, y, 0.8 + Math.random() * 0.4) : tree(x, y, 0.7 + Math.random() * 0.5);
        });

        // Flowers near parks
        const flowerColors = ['#FF6B9D', '#C084FC', '#FDE047', '#FB923C', '#60A5FA'];
        for (let i = 0; i < 20; i++) {
            const fx = 280 + Math.random() * 250;
            const fy = 820 + Math.random() * 80;
            deco += flower(fx, fy, flowerColors[i % flowerColors.length]);
        }
        // Flowers near heritage center
        for (let i = 0; i < 8; i++) {
            const fx = 1220 + Math.random() * 120;
            const fy = 560 + Math.random() * 40;
            deco += flower(fx, fy, flowerColors[i % flowerColors.length]);
        }

        // Benches in park
        deco += `<g transform="translate(380, 850)">
            <rect x="-12" y="0" width="24" height="8" rx="2" fill="#8B6843"/>
            <rect x="-14" y="-6" width="28" height="6" rx="1" fill="#A0785C"/>
        </g>`;
        deco += `<g transform="translate(440, 870)">
            <rect x="-12" y="0" width="24" height="8" rx="2" fill="#8B6843"/>
            <rect x="-14" y="-6" width="28" height="6" rx="1" fill="#A0785C"/>
        </g>`;

        // Little cars on roads (static, decorative)
        deco += this._drawCar(500, 345, '#FF6B9D', 'right');
        deco += this._drawCar(1000, 355, '#60A5FA', 'left');
        deco += this._drawCar(1500, 348, '#FDE047', 'right');
        deco += this._drawCar(790, 500, '#FB923C', 'down');
        deco += this._drawCar(1090, 450, '#C084FC', 'up');

        // Playground equipment in Sertoma Park
        deco += this._drawPlayground(360, 850);

        // Splash pad in park
        deco += `<circle cx="450" cy="860" r="15" fill="#93C5FD" opacity="0.6"/>`;
        deco += `<circle cx="450" cy="860" r="8" fill="#60A5FA" opacity="0.4"/>`;

        deco += '</g>';
        return deco;
    },

    _drawCar(x, y, color, dir) {
        const rot = dir === 'left' ? 180 : dir === 'down' ? 90 : dir === 'up' ? 270 : 0;
        return `<g transform="translate(${x},${y}) rotate(${rot})">
            <rect x="-12" y="-6" width="24" height="12" rx="4" fill="${color}"/>
            <rect x="-6" y="-8" width="14" height="8" rx="2" fill="${color}" opacity="0.8"/>
            <rect x="-4" y="-7" width="5" height="5" rx="1" fill="#BFDBFE" opacity="0.7"/>
            <rect x="3" y="-7" width="5" height="5" rx="1" fill="#BFDBFE" opacity="0.7"/>
            <circle cx="-8" cy="6" r="3" fill="#374151"/>
            <circle cx="8" cy="6" r="3" fill="#374151"/>
        </g>`;
    },

    _drawPlayground(x, y) {
        return `<g transform="translate(${x},${y})">
            <!-- Slide -->
            <rect x="0" y="-25" width="4" height="25" fill="#6B7280"/>
            <rect x="16" y="-25" width="4" height="25" fill="#6B7280"/>
            <path d="M2 -25 Q10 -30 18 -25" fill="none" stroke="#6B7280" stroke-width="2"/>
            <path d="M18 -20 L30 0" stroke="#FB923C" stroke-width="4" stroke-linecap="round"/>
            <!-- Swing -->
            <g transform="translate(-30, 0)">
                <rect x="0" y="-28" width="24" height="3" rx="1" fill="#6B7280"/>
                <rect x="0" y="-28" width="3" height="28" fill="#6B7280"/>
                <rect x="21" y="-28" width="3" height="28" fill="#6B7280"/>
                <line x1="8" y1="-25" x2="8" y2="-8" stroke="#374151" stroke-width="1.5"/>
                <line x1="16" y1="-25" x2="16" y2="-8" stroke="#374151" stroke-width="1.5"/>
                <rect x="5" y="-8" width="7" height="3" rx="1" fill="#C084FC"/>
                <rect x="13" y="-8" width="7" height="3" rx="1" fill="#FF6B9D"/>
            </g>
        </g>`;
    },

    // === BUILDINGS ===
    _renderBuildings(w, h) {
        let bldgs = '<g class="buildings">';

        Object.values(this.buildings).forEach(b => {
            bldgs += this._drawBuilding(b);
        });

        bldgs += '</g>';
        return bldgs;
    },

    _drawBuilding(b) {
        const { id, x, y, width: bw, height: bh, color, roofColor, icon, name, type, unlocked } = b;
        let svg = `<g class="building-group" data-building-id="${id}" 
                      filter="url(#building-shadow)" 
                      style="cursor:pointer"
                      transform="translate(${x},${y})">`;

        if (type === 'park') {
            svg += this._drawParkBuilding(b);
        } else if (type === 'house') {
            svg += this._drawHouseBuilding(b);
        } else if (type === 'landmark' && id === 'state_capitol') {
            svg += this._drawCapitolBuilding(b);
        } else if (type === 'school') {
            svg += this._drawSchoolBuilding(b);
        } else if (type === 'hospital') {
            svg += this._drawHospitalBuilding(b);
        } else {
            svg += this._drawGenericBuilding(b);
        }

        // Lock overlay if not unlocked
        if (!unlocked) {
            svg += `<rect x="0" y="${-bh}" width="${bw}" height="${bh}" rx="8" fill="rgba(0,0,0,0.3)"/>`;
            svg += `<text x="${bw/2}" y="${-bh/2+8}" text-anchor="middle" font-size="28">🔒</text>`;
        }

        // Name label below building (larger for Capitol)
        const _lw = id === 'state_capitol' ? 130 : 80;
        const _lh = id === 'state_capitol' ? 28 : 22;
        const _lfs = id === 'state_capitol' ? 14 : 10;
        svg += `<rect x="${bw/2-_lw/2}" y="12" width="${_lw}" height="${_lh}" rx="${_lh/2}" fill="white" opacity="0.9"/>`;
        svg += `<text x="${bw/2}" y="${12+_lh-7}" text-anchor="middle" 
                      font-family="'Nunito',sans-serif" font-size="${_lfs}" font-weight="bold" 
                      fill="#374151">${name}</text>`;

        svg += '</g>';
        return svg;
    },

    // House style
    _drawHouseBuilding(b) {
        const { width: bw, height: bh, color, roofColor } = b;
        return `
            <!-- House body -->
            <rect x="8" y="${-bh+25}" width="${bw-16}" height="${bh-25}" rx="4" fill="${color}"/>
            <!-- Roof -->
            <polygon points="0,${-bh+28} ${bw/2},${-bh} ${bw},${-bh+28}" fill="${roofColor}"/>
            <!-- Door -->
            <rect x="${bw/2-8}" y="${-20}" width="16" height="20" rx="2" fill="${roofColor}" opacity="0.8"/>
            <circle cx="${bw/2+5}" cy="${-10}" r="2" fill="#FDE68A"/>
            <!-- Windows -->
            <rect x="16" y="${-bh+38}" width="18" height="16" rx="2" fill="#BFDBFE"/>
            <line x1="25" y1="${-bh+38}" x2="25" y2="${-bh+54}" stroke="white" stroke-width="1.5"/>
            <line x1="16" y1="${-bh+46}" x2="34" y2="${-bh+46}" stroke="white" stroke-width="1.5"/>
            <rect x="${bw-34}" y="${-bh+38}" width="18" height="16" rx="2" fill="#BFDBFE"/>
            <line x1="${bw-25}" y1="${-bh+38}" x2="${bw-25}" y2="${-bh+54}" stroke="white" stroke-width="1.5"/>
            <line x1="${bw-34}" y1="${-bh+46}" x2="${bw-16}" y2="${-bh+46}" stroke="white" stroke-width="1.5"/>
            <!-- Chimney -->
            <rect x="${bw-30}" y="${-bh}" width="12" height="20" rx="2" fill="#9CA3AF"/>
        `;
    },

    // Capitol — towering 19-story Art Deco landmark with expansive grounds
    _drawCapitolBuilding(b) {
        const { width: bw, height: bh, color, roofColor } = b;
        // bw~320, bh~420. Origin at bottom of lot. Tower rises to -bh.
        let svg = '';

        // ══════════ CAPITOL GROUNDS (large manicured lawn) ══════════
        svg += `<rect x="-25" y="${-bh*0.45}" width="${bw+50}" height="${bh*0.45+35}" rx="30" fill="#86EFAC" opacity="0.4"/>`;
        svg += `<rect x="-15" y="${-bh*0.55}" width="${bw+30}" height="${bh*0.55+25}" rx="22" fill="#A7F3D0" opacity="0.25"/>`;
        // Decorative garden beds
        svg += `<ellipse cx="60" cy="-30" rx="25" ry="12" fill="#4ADE80" opacity="0.35"/>`;
        svg += `<ellipse cx="${bw-60}" cy="-30" rx="25" ry="12" fill="#4ADE80" opacity="0.35"/>`;

        // Circular approach drive
        svg += `<ellipse cx="${bw/2}" cy="-20" rx="${bw/3}" ry="45" fill="none" stroke="#B0B8C4" stroke-width="12" opacity="0.4"/>`;
        // Main walkway from south
        svg += `<rect x="${bw/2-14}" y="-55" width="28" height="65" rx="6" fill="#D1D5DB" opacity="0.45"/>`;
        // Cross walkway
        svg += `<rect x="30" y="-65" width="${bw-60}" height="10" rx="5" fill="#D1D5DB" opacity="0.3"/>`;

        // ══════════ BUILDING WINGS (3-story, flanking tower) ══════════
        const wingH = 75;
        const wingTop = -wingH - 18;
        const wingW = bw/2 - 60;

        // Left wing
        svg += `<rect x="20" y="${wingTop}" width="${wingW}" height="${wingH}" rx="4" fill="${color}" stroke="${roofColor}" stroke-width="1"/>`;
        svg += `<rect x="16" y="${wingTop}" width="${wingW+8}" height="8" rx="3" fill="${roofColor}" opacity="0.45"/>`;
        // Right wing
        svg += `<rect x="${bw/2+40}" y="${wingTop}" width="${wingW}" height="${wingH}" rx="4" fill="${color}" stroke="${roofColor}" stroke-width="1"/>`;
        svg += `<rect x="${bw/2+36}" y="${wingTop}" width="${wingW+8}" height="8" rx="3" fill="${roofColor}" opacity="0.45"/>`;

        // Wing windows (2 rows x 3 cols each wing)
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 3; col++) {
                const wl = 28 + col * (wingW/3);
                const wr = bw/2 + 48 + col * (wingW/3);
                const wy = wingTop + 14 + row * 28;
                svg += `<rect x="${wl}" y="${wy}" width="18" height="16" rx="2" fill="#BFDBFE" opacity="0.75"/>`;
                svg += `<rect x="${wr}" y="${wy}" width="18" height="16" rx="2" fill="#BFDBFE" opacity="0.75"/>`;
            }
        }

        // ══════════ CENTRAL BASE ══════════
        const baseW = 110;
        svg += `<rect x="${bw/2-baseW/2}" y="${wingTop-8}" width="${baseW}" height="${wingH+8}" rx="4" fill="${color}" stroke="${roofColor}" stroke-width="1"/>`;
        // Entrance columns (6 columns across base)
        for (let i = 0; i < 6; i++) {
            const cx = bw/2 - 40 + i * 16;
            svg += `<rect x="${cx}" y="${wingTop}" width="4" height="${wingH}" rx="1" fill="${roofColor}" opacity="0.25"/>`;
        }

        // ══════════ 19-STORY TOWER ══════════
        const towerW = 52;
        const towerX = bw/2 - towerW/2;
        const towerTopY = -bh + 55;  // leave room for crown + flag above
        const towerBodyH = bh - wingH - 18 - 55 - 8;

        // Tower shaft
        svg += `<rect x="${towerX}" y="${towerTopY}" width="${towerW}" height="${towerBodyH}" rx="2" fill="${color}" stroke="${roofColor}" stroke-width="1.5"/>`;
        // Art Deco vertical ridges
        svg += `<rect x="${towerX+4}" y="${towerTopY}" width="2" height="${towerBodyH}" fill="${roofColor}" opacity="0.12"/>`;
        svg += `<rect x="${towerX+towerW-6}" y="${towerTopY}" width="2" height="${towerBodyH}" fill="${roofColor}" opacity="0.12"/>`;
        svg += `<rect x="${bw/2-1}" y="${towerTopY}" width="2" height="${towerBodyH}" fill="${roofColor}" opacity="0.08"/>`;

        // Tower windows (16 floors, 2 windows per floor)
        const numFloors = 16;
        const floorH = towerBodyH / (numFloors + 1);
        for (let i = 0; i < numFloors; i++) {
            const wy = towerTopY + 8 + i * floorH;
            svg += `<rect x="${towerX+8}" y="${wy}" width="14" height="${Math.max(4, floorH-4)}" rx="1" fill="#BFDBFE" opacity="0.6"/>`;
            svg += `<rect x="${towerX+towerW-22}" y="${wy}" width="14" height="${Math.max(4, floorH-4)}" rx="1" fill="#BFDBFE" opacity="0.6"/>`;
        }

        // ══════════ ART DECO CROWN ══════════
        // Step 1 (widest ledge)
        svg += `<rect x="${towerX-7}" y="${towerTopY-5}" width="${towerW+14}" height="9" rx="2" fill="${roofColor}" opacity="0.6"/>`;
        // Step 2
        svg += `<rect x="${towerX+2}" y="${towerTopY-16}" width="${towerW-4}" height="13" rx="2" fill="${color}"/>`;
        svg += `<rect x="${towerX}" y="${towerTopY-16}" width="${towerW}" height="3" rx="1" fill="${roofColor}" opacity="0.45"/>`;
        // Step 3 (narrow)
        svg += `<rect x="${bw/2-15}" y="${towerTopY-28}" width="30" height="14" rx="2" fill="${roofColor}"/>`;
        // Pinnacle
        svg += `<rect x="${bw/2-7}" y="${towerTopY-40}" width="14" height="14" rx="2" fill="${roofColor}"/>`;
        // Beacon / lantern at very top
        svg += `<circle cx="${bw/2}" cy="${towerTopY-44}" r="6" fill="#FDE68A" opacity="0.85"/>`;
        svg += `<circle cx="${bw/2}" cy="${towerTopY-44}" r="3.5" fill="#FDE047"/>`;

        // ══════════ FLAG (American flag on top) ══════════
        svg += `<line x1="${bw/2}" y1="${towerTopY-44}" x2="${bw/2}" y2="${towerTopY-68}" stroke="#6B7280" stroke-width="2"/>`;
        svg += `<rect x="${bw/2}" y="${towerTopY-68}" width="22" height="14" rx="1" fill="#DC2626"/>`;
        svg += `<rect x="${bw/2}" y="${towerTopY-68}" width="9" height="6" fill="#1E3A5F"/>`;

        // ══════════ GRAND ENTRANCE STEPS ══════════
        svg += `<rect x="${bw/2-50}" y="-8" width="100" height="10" rx="3" fill="#D1D5DB"/>`;
        svg += `<rect x="${bw/2-58}" y="0" width="116" height="8" rx="3" fill="#E5E7EB"/>`;
        svg += `<rect x="${bw/2-64}" y="6" width="128" height="7" rx="3" fill="#F3F4F6"/>`;

        // Entrance door
        svg += `<rect x="${bw/2-14}" y="-32" width="28" height="32" rx="4" fill="${roofColor}" opacity="0.75"/>`;
        svg += `<rect x="${bw/2-11}" y="-29" width="22" height="27" rx="3" fill="#93C5FD" opacity="0.4"/>`;

        // ══════════ GROUNDS TREES ══════════
        const gTrees = [
            [-12, -30], [bw+12, -30], [-12, -85], [bw+12, -85],
            [15, -140], [bw-15, -140], [6, 18], [bw-6, 18],
            [-18, 12], [bw+18, 12], [50, -170], [bw-50, -170],
        ];
        gTrees.forEach(([tx, ty]) => {
            svg += `<g transform="translate(${tx},${ty})">`;
            svg += `<ellipse cx="0" cy="-3" rx="13" ry="15" fill="#4ADE80" opacity="0.55"/>`;
            svg += `<ellipse cx="-4" cy="1" rx="9" ry="11" fill="#22C55E" opacity="0.45"/>`;
            svg += `</g>`;
        });

        return svg;
    },

    // School
    _drawSchoolBuilding(b) {
        const { width: bw, height: bh, color, roofColor } = b;
        return `
            <!-- Main building -->
            <rect x="0" y="${-bh}" width="${bw}" height="${bh}" rx="6" fill="${color}"/>
            <!-- Roof -->
            <rect x="-4" y="${-bh}" width="${bw+8}" height="12" rx="4" fill="${roofColor}"/>
            <!-- Clock tower -->
            <rect x="${bw/2-14}" y="${-bh-20}" width="28" height="24" rx="4" fill="${roofColor}"/>
            <circle cx="${bw/2}" cy="${-bh-10}" r="8" fill="white"/>
            <line x1="${bw/2}" y1="${-bh-10}" x2="${bw/2}" y2="${-bh-15}" stroke="#374151" stroke-width="1.5"/>
            <line x1="${bw/2}" y1="${-bh-10}" x2="${bw/2+4}" y2="${-bh-8}" stroke="#374151" stroke-width="1.5"/>
            <!-- Door -->
            <rect x="${bw/2-12}" y="${-28}" width="24" height="28" rx="3" fill="${roofColor}" opacity="0.8"/>
            <!-- Windows -->
            ${Array.from({length: 4}, (_, i) => {
                const wx = 12 + i * (bw-24) / 3;
                return `<rect x="${wx}" y="${-bh+20}" width="18" height="22" rx="2" fill="#BFDBFE"/>
                         <line x1="${wx+9}" y1="${-bh+20}" x2="${wx+9}" y2="${-bh+42}" stroke="white" stroke-width="1"/>`;
            }).join('')}
            <!-- Flag -->
            <line x1="${bw-15}" y1="${-bh}" x2="${bw-15}" y2="${-bh-30}" stroke="#6B7280" stroke-width="2"/>
            <rect x="${bw-15}" y="${-bh-30}" width="14" height="9" rx="1" fill="#2563EB"/>
        `;
    },

    // Hospital
    _drawHospitalBuilding(b) {
        const { width: bw, height: bh, color, roofColor } = b;
        return `
            <!-- Main building -->
            <rect x="0" y="${-bh}" width="${bw}" height="${bh}" rx="6" fill="${color}"/>
            <!-- Top floor -->
            <rect x="10" y="${-bh-20}" width="${bw-20}" height="22" rx="4" fill="${color}" opacity="0.9"/>
            <!-- Red cross -->
            <rect x="${bw/2-12}" y="${-bh-12}" width="24" height="8" rx="2" fill="#DC2626"/>
            <rect x="${bw/2-4}" y="${-bh-20}" width="8" height="24" rx="2" fill="#DC2626"/>
            <!-- Windows -->
            ${Array.from({length: 3}, (_, row) => {
                return Array.from({length: 3}, (_, col) => {
                    const wx = 14 + col * (bw-28) / 2;
                    const wy = -bh + 14 + row * 30;
                    return `<rect x="${wx}" y="${wy}" width="20" height="18" rx="2" fill="#BFDBFE"/>`;
                }).join('');
            }).join('')}
            <!-- Emergency entrance -->
            <rect x="${bw/2-16}" y="${-24}" width="32" height="24" rx="4" fill="white"/>
            <rect x="${bw/2-16}" y="${-24}" width="32" height="6" rx="2" fill="${roofColor}"/>
            <!-- Ambulance bay -->
            <rect x="-6" y="${-16}" width="20" height="16" rx="2" fill="#E5E7EB"/>
        `;
    },

    // Park entrance
    _drawParkBuilding(b) {
        const { width: bw, height: bh, color, roofColor } = b;
        return `
            <!-- Park ground -->
            <ellipse cx="${bw/2}" cy="0" rx="${bw/2}" ry="${bh/3}" fill="${color}" opacity="0.6"/>
            <!-- Park sign/entrance arch -->
            <rect x="${bw/2-30}" y="${-bh+20}" width="8" height="${bh-20}" rx="2" fill="${roofColor}"/>
            <rect x="${bw/2+22}" y="${-bh+20}" width="8" height="${bh-20}" rx="2" fill="${roofColor}"/>
            <path d="M${bw/2-30} ${-bh+20} Q${bw/2} ${-bh} ${bw/2+30} ${-bh+20}" 
                  fill="none" stroke="${roofColor}" stroke-width="6"/>
            <!-- Sign -->
            <rect x="${bw/2-35}" y="${-bh+10}" width="70" height="18" rx="8" fill="white"/>
            <text x="${bw/2}" y="${-bh+23}" text-anchor="middle" 
                  font-family="'Fredoka One',cursive" font-size="10" fill="${roofColor}">SERTOMA PARK</text>
            <!-- Trees in park -->
            <ellipse cx="${bw/4}" cy="${-20}" rx="18" ry="20" fill="#4ADE80"/>
            <ellipse cx="${bw*3/4}" cy="${-15}" rx="20" ry="22" fill="#22C55E"/>
            <ellipse cx="${bw/2}" cy="${-35}" rx="15" ry="16" fill="#34D399"/>
        `;
    },

    // Generic building (mall, cafe, library, fire station, etc.)
    _drawGenericBuilding(b) {
        const { width: bw, height: bh, color, roofColor, id } = b;
        let svg = `
            <!-- Building body -->
            <rect x="0" y="${-bh}" width="${bw}" height="${bh}" rx="6" fill="${color}"/>
            <!-- Roof -->
            <rect x="-4" y="${-bh}" width="${bw+8}" height="10" rx="4" fill="${roofColor}"/>
        `;

        // Different window/door styles based on building type
        if (bw > 140) {
            // Large building (mall) - many windows
            for (let i = 0; i < 4; i++) {
                const wx = 12 + i * (bw-24) / 3;
                svg += `<rect x="${wx}" y="${-bh+18}" width="26" height="22" rx="3" fill="#BFDBFE"/>`;
            }
            // Big entrance
            svg += `<rect x="${bw/2-20}" y="${-30}" width="40" height="30" rx="4" fill="white" opacity="0.9"/>`;
            svg += `<line x1="${bw/2}" y1="${-30}" x2="${bw/2}" y2="0" stroke="${roofColor}" stroke-width="2"/>`;
        } else {
            // Smaller building
            const numWin = Math.max(1, Math.floor(bw / 35));
            for (let i = 0; i < numWin; i++) {
                const wx = 10 + i * (bw - 20) / Math.max(1, numWin - 1) - 8;
                svg += `<rect x="${wx}" y="${-bh+18}" width="16" height="18" rx="2" fill="#BFDBFE"/>`;
            }
            // Door
            svg += `<rect x="${bw/2-10}" y="${-24}" width="20" height="24" rx="3" fill="${roofColor}" opacity="0.8"/>`;
            svg += `<circle cx="${bw/2+6}" cy="${-12}" r="2" fill="#FDE68A"/>`;
        }

        // Awning for shops
        if (b.type === 'shop') {
            svg += `<path d="M-2 ${-bh+48} Q${bw/4} ${-bh+40} ${bw/2} ${-bh+48} Q${bw*3/4} ${-bh+56} ${bw+2} ${-bh+48}" 
                         fill="${roofColor}" opacity="0.4"/>`;
        }

        return svg;
    },

    // === LABELS ===
    _renderLabels(w, h) {
        return `<g class="labels">
            <!-- District labels -->
            <text x="400" y="240" font-family="'Fredoka One',cursive" font-size="22" 
                  fill="#374151" opacity="0.3">Downtown</text>
            <text x="1300" y="240" font-family="'Fredoka One',cursive" font-size="22" 
                  fill="#374151" opacity="0.3">Eastside</text>
            <text x="300" y="620" font-family="'Fredoka One',cursive" font-size="18" 
                  fill="#374151" opacity="0.25">Riverside</text>
            <text x="1100" y="650" font-family="'Fredoka One',cursive" font-size="18" 
                  fill="#374151" opacity="0.25">South Side</text>

            <!-- Map title -->
            <text x="${w/2}" y="80" text-anchor="middle" font-family="'Fredoka One',cursive" 
                  font-size="42" fill="#E84580" opacity="0.15">✨ Bismarck, ND ✨</text>

            <!-- Compass -->
            <g transform="translate(${w-80}, 80)">
                <circle cx="0" cy="0" r="24" fill="white" opacity="0.8" stroke="#D1D5DB" stroke-width="1"/>
                <text x="0" y="-8" text-anchor="middle" font-family="'Fredoka One',cursive" 
                      font-size="14" fill="#E84580">N</text>
                <polygon points="0,-18 -4,-10 4,-10" fill="#E84580"/>
                <polygon points="0,18 -4,10 4,10" fill="#9CA3AF"/>
            </g>
        </g>`;
    },

    // === CLOUDS ===
    _renderClouds(w, h) {
        let clouds = '<g class="clouds" opacity="0.4">';
        const cloudPositions = [
            [200, 40, 1], [600, 60, 0.8], [1100, 30, 1.2],
            [1600, 50, 0.9], [2000, 70, 0.7], [900, 80, 0.6]
        ];

        cloudPositions.forEach(([cx, cy, s]) => {
            clouds += `<g transform="translate(${cx},${cy}) scale(${s})">
                <ellipse cx="0" cy="0" rx="35" ry="16" fill="white"/>
                <ellipse cx="-20" cy="4" rx="22" ry="12" fill="white"/>
                <ellipse cx="20" cy="4" rx="25" ry="13" fill="white"/>
                <ellipse cx="0" cy="8" rx="30" ry="10" fill="white"/>
            </g>`;
        });

        clouds += '</g>';
        return clouds;
    },

    // === GET BUILDING AT COORDINATES ===
    getBuildingAt(mapX, mapY) {
        for (const b of Object.values(this.buildings)) {
            // Hit test (building originates at bottom-center for y)
            if (mapX >= b.x && mapX <= b.x + b.width &&
                mapY >= b.y - b.height - 20 && mapY <= b.y + 40) {
                return b;
            }
        }
        return null;
    },

    // Get all unlocked buildings
    getUnlockedBuildings() {
        return Object.values(this.buildings).filter(b => b.unlocked);
    },

    // Get all buildings
    getAllBuildings() {
        return Object.values(this.buildings);
    },

    // Unlock a building
    unlockBuilding(id) {
        if (this.buildings[id]) {
            this.buildings[id].unlocked = true;
        }
    }
};
