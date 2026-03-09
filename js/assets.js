/* ============================================
   KIRA BIRA - SVG Asset Library
   All characters, clothing, and items as SVG
   ============================================ */

const AssetLibrary = {
    // === COLOR PALETTES ===
    skinTones: [
        { id: 'fair', fill: '#FDEBD0', stroke: '#E8C9A0', name: 'Fair' },
        { id: 'light', fill: '#F5CBA7', stroke: '#D4A76A', name: 'Light' },
        { id: 'medium', fill: '#E0A96D', stroke: '#C48B4A', name: 'Medium' },
        { id: 'tan', fill: '#C68642', stroke: '#A66B2F', name: 'Tan' },
        { id: 'brown', fill: '#8D5524', stroke: '#6D3B14', name: 'Brown' },
        { id: 'dark', fill: '#5C3A1E', stroke: '#3E2510', name: 'Dark' },
    ],

    hairColors: [
        { id: 'black', fill: '#1A1A2E', stroke: '#0D0D1A' },
        { id: 'brown', fill: '#6B4423', stroke: '#4A2F17' },
        { id: 'blonde', fill: '#F4D03F', stroke: '#D4AC0D' },
        { id: 'red', fill: '#E74C3C', stroke: '#C0392B' },
        { id: 'pink', fill: '#FF69B4', stroke: '#E84580' },
        { id: 'blue', fill: '#5DADE2', stroke: '#3498DB' },
        { id: 'purple', fill: '#AF7AC5', stroke: '#8E44AD' },
        { id: 'mint', fill: '#76D7C4', stroke: '#48C9B0' },
    ],

    // === CHARACTER TEMPLATES ===
    characters: [
        // ── Adults (4) ──────────────────────────────────────────────────────
        {
            id: 'kira',
            name: 'Kira',
            skinTone: 'light',
            hairColor: 'brown',
            hairStyle: 'long',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'adult',
            defaultEquipped: {
                tops: null,
                bottoms: null,
                dresses: { id: 'sundress', color: '#FDE047' },
                shoes:   { id: 'sandals',  color: '#FB923C' },
                accessories: null,
                hair: null,
            },
        },
        {
            id: 'bira',
            name: 'Bira',
            skinTone: 'medium',
            hairColor: 'black',
            hairStyle: 'short',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'adult',
            defaultEquipped: {
                tops:    { id: 'hoodie',   color: '#9333EA' },
                bottoms: { id: 'jeans',    color: '#3B82F6' },
                dresses: null,
                shoes:   { id: 'sneakers', color: '#FFFFFF' },
                accessories: null,
                hair: null,
            },
        },
        {
            id: 'luna',
            name: 'Luna',
            skinTone: 'fair',
            hairColor: 'purple',
            hairStyle: 'twintails',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'adult',
            defaultEquipped: {
                tops: null,
                bottoms: null,
                dresses:     { id: 'party-dress',  color: '#C084FC' },
                shoes:       { id: 'sandals',       color: '#FF6B9D' },
                accessories: null,
                hair:        { id: 'hair-flowers',  color: '#FF69B4' },
            },
        },
        {
            id: 'sol',
            name: 'Sol',
            skinTone: 'tan',
            hairColor: 'blonde',
            hairStyle: 'curly',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'adult',
            defaultEquipped: {
                tops:    { id: 'tank-top', color: '#60A5FA' },
                bottoms: { id: 'shorts',   color: '#FB923C' },
                dresses: null,
                shoes:   { id: 'sandals',  color: '#FB923C' },
                accessories: null,
                hair: null,
            },
        },

        // ── Teenagers (4) ───────────────────────────────────────────────────
        {
            id: 'mika',
            name: 'Mika',
            skinTone: 'dark',
            hairColor: 'pink',
            hairStyle: 'short',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'teen',
            defaultEquipped: {
                tops:    { id: 'tshirt-basic', color: '#FF6B9D' },
                bottoms: { id: 'jeans',        color: '#3B82F6' },
                dresses: null,
                shoes:   { id: 'sneakers',     color: '#FFFFFF' },
                accessories: null,
                hair: null,
            },
        },
        {
            id: 'zara',
            name: 'Zara',
            skinTone: 'fair',
            hairColor: 'red',
            hairStyle: 'twintails',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'teen',
            defaultEquipped: {
                tops:    { id: 'blouse', color: '#FDE047' },
                bottoms: { id: 'skirt',  color: '#FB7185' },
                dresses: null,
                shoes:   { id: 'boots',  color: '#8B4513' },
                accessories: null,
                hair: null,
            },
        },
        {
            id: 'finn',
            name: 'Finn',
            skinTone: 'medium',
            hairColor: 'blue',
            hairStyle: 'curly',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'teen',
            defaultEquipped: {
                tops:    { id: 'hoodie',   color: '#5DADE2' },
                bottoms: { id: 'shorts',   color: '#1F1235' },
                dresses: null,
                shoes:   { id: 'sneakers', color: '#60A5FA' },
                accessories: null,
                hair: null,
            },
        },
        {
            id: 'nora',
            name: 'Nora',
            skinTone: 'light',
            hairColor: 'mint',
            hairStyle: 'long',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'teen',
            defaultEquipped: {
                tops:    { id: 'tank-top',  color: '#6EE7B7' },
                bottoms: { id: 'leggings',  color: '#1F1235' },
                dresses: null,
                shoes:   { id: 'boots',     color: '#8B4513' },
                accessories: null,
                hair:    { id: 'headband',  color: '#6EE7B7' },
            },
        },

        // ── Children (4) ────────────────────────────────────────────────────
        {
            id: 'pip',
            name: 'Pip',
            skinTone: 'light',
            hairColor: 'blonde',
            hairStyle: 'curly',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'child',
            defaultEquipped: {
                tops:    { id: 'tshirt-basic', color: '#FF69B4' },
                bottoms: { id: 'shorts',       color: '#FB923C' },
                dresses: null,
                shoes:   { id: 'sneakers',     color: '#FFFFFF' },
                accessories: null,
                hair: null,
            },
        },
        {
            id: 'dot',
            name: 'Dot',
            skinTone: 'medium',
            hairColor: 'black',
            hairStyle: 'twintails',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'child',
            defaultEquipped: {
                tops: null,
                bottoms: null,
                dresses: { id: 'sundress',    color: '#FDE047' },
                shoes:   { id: 'sandals',     color: '#FB923C' },
                accessories: null,
                hair:    { id: 'hair-flowers', color: '#FF6B9D' },
            },
        },
        {
            id: 'rex',
            name: 'Rex',
            skinTone: 'tan',
            hairColor: 'brown',
            hairStyle: 'short',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'child',
            defaultEquipped: {
                tops:    { id: 'tshirt-basic', color: '#60A5FA' },
                bottoms: { id: 'shorts',       color: '#3B82F6' },
                dresses: null,
                shoes:   { id: 'sneakers',     color: '#FFFFFF' },
                accessories: null,
                hair: null,
            },
        },
        {
            id: 'mimi',
            name: 'Mimi',
            skinTone: 'fair',
            hairColor: 'pink',
            hairStyle: 'long',
            eyeStyle: 'big',
            expression: 'happy',
            ageGroup: 'child',
            defaultEquipped: {
                tops: null,
                bottoms: null,
                dresses:     { id: 'party-dress',  color: '#C084FC' },
                shoes:       { id: 'sandals',       color: '#FB7185' },
                accessories: null,
                hair:        { id: 'hair-flowers',  color: '#FDE047' },
            },
        },
    ],

    // === GENERATE CHARACTER SVG ===
    generateCharacterSVG(charData, equipped = {}) {
        const skin = this.skinTones.find(s => s.id === charData.skinTone) || this.skinTones[0];
        const hair = this.hairColors.find(h => h.id === charData.hairColor) || this.hairColors[0];

        let svg = '';

        // BACK HAIR (behind body)
        svg += this._getBackHair(charData.hairStyle, hair);

        // BODY
        svg += this._getBody(skin);

        // CLOTHING (equipped items overlay on body)
        if (equipped.bottoms) {
            svg += this._getClothingSVG(equipped.bottoms);
        }
        if (equipped.shoes) {
            svg += this._getClothingSVG(equipped.shoes);
        }
        if (equipped.tops) {
            svg += this._getClothingSVG(equipped.tops);
        }
        if (equipped.dresses) {
            svg += this._getClothingSVG(equipped.dresses);
        }

        // HEAD
        svg += this._getHead(skin, charData);

        // FRONT HAIR
        svg += this._getFrontHair(charData.hairStyle, hair);

        // ACCESSORIES (on top)
        if (equipped.accessories) {
            svg += this._getClothingSVG(equipped.accessories);
        }
        if (equipped.hair) {
            svg += this._getClothingSVG(equipped.hair);
        }

        return svg;
    },

    // ═══════════════════════════════════════════════════════════
    // TOCA BOCA proportions: HUGE head (~45%), stubby body,
    // short chunky limbs, round bean-shaped torso
    // ═══════════════════════════════════════════════════════════
    _getBody(skin) {
        return `
        <g class="body">
            <!-- Neck (tiny, Toca Boca style) -->
            <rect x="137" y="196" width="26" height="14" rx="8" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Torso (wide, bean-shaped) -->
            <path d="M100 210 Q98 204 110 200 L190 200 Q202 204 200 210 L205 295 Q205 312 188 312 L112 312 Q95 312 95 295 Z" 
                  fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="2"/>
            <!-- Left Arm (short, stubby) -->
            <path d="M100 215 Q82 218 76 240 Q72 258 78 272" 
                  fill="none" stroke="${skin.fill}" stroke-width="24" stroke-linecap="round"/>
            <path d="M100 215 Q82 218 76 240 Q72 258 78 272" 
                  fill="none" stroke="${skin.stroke}" stroke-width="26" stroke-linecap="round" opacity="0.15"/>
            <!-- Left Hand -->
            <circle cx="78" cy="274" r="14" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Right Arm (short, stubby) -->
            <path d="M200 215 Q218 218 224 240 Q228 258 222 272" 
                  fill="none" stroke="${skin.fill}" stroke-width="24" stroke-linecap="round"/>
            <path d="M200 215 Q218 218 224 240 Q228 258 222 272" 
                  fill="none" stroke="${skin.stroke}" stroke-width="26" stroke-linecap="round" opacity="0.15"/>
            <!-- Right Hand -->
            <circle cx="222" cy="274" r="14" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Left Leg (short, stubby) -->
            <path d="M125 308 Q123 340 120 370 Q118 385 120 392" 
                  fill="none" stroke="${skin.fill}" stroke-width="30" stroke-linecap="round"/>
            <path d="M125 308 Q123 340 120 370 Q118 385 120 392" 
                  fill="none" stroke="${skin.stroke}" stroke-width="32" stroke-linecap="round" opacity="0.15"/>
            <!-- Left Foot -->
            <ellipse cx="120" cy="398" rx="22" ry="12" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Right Leg (short, stubby) -->
            <path d="M175 308 Q177 340 180 370 Q182 385 180 392" 
                  fill="none" stroke="${skin.fill}" stroke-width="30" stroke-linecap="round"/>
            <path d="M175 308 Q177 340 180 370 Q182 385 180 392" 
                  fill="none" stroke="${skin.stroke}" stroke-width="32" stroke-linecap="round" opacity="0.15"/>
            <!-- Right Foot -->
            <ellipse cx="180" cy="398" rx="22" ry="12" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
        </g>`;
    },

    _getHead(skin, charData) {
        const expressions = {
            happy:     { leftEye: this._happyEye(122),     rightEye: this._happyEye(178),     mouth: this._happyMouth() },
            sad:       { leftEye: this._sadEye(122),       rightEye: this._sadEye(178),       mouth: this._sadMouth() },
            surprised: { leftEye: this._surprisedEye(122), rightEye: this._surprisedEye(178), mouth: this._surprisedMouth() },
        };
        const expr = expressions[charData.expression] || expressions.happy;

        return `
        <g class="head">
            <!-- Ears -->
            <ellipse cx="68" cy="115" rx="14" ry="18" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <ellipse cx="232" cy="115" rx="14" ry="18" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Inner ear -->
            <ellipse cx="68" cy="115" rx="7" ry="11" fill="${skin.stroke}" opacity="0.15"/>
            <ellipse cx="232" cy="115" rx="7" ry="11" fill="${skin.stroke}" opacity="0.15"/>
            <!-- Head — BIG round Toca Boca head -->
            <ellipse cx="150" cy="115" rx="80" ry="88" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="2.5"/>
            <!-- Blush — big and rosy -->
            <ellipse cx="105" cy="128" rx="22" ry="12" fill="#FF9999" opacity="0.35"/>
            <ellipse cx="195" cy="128" rx="22" ry="12" fill="#FF9999" opacity="0.35"/>
            <!-- Eyes -->
            ${expr.leftEye}
            ${expr.rightEye}
            <!-- Mouth -->
            ${expr.mouth}
        </g>`;
    },

    // Expression helpers — Toca Boca style: BIG eyes with iris, expressive mouths
    _happyEye(cx) {
        return `
        <g class="eye">
            <ellipse cx="${cx}" cy="107" rx="16" ry="18" fill="white" stroke="#2D2D2D" stroke-width="1.5"/>
            <ellipse cx="${cx}" cy="109" rx="10" ry="12" fill="#5BA3C9"/>
            <ellipse cx="${cx}" cy="110" rx="6" ry="8" fill="#1A1A2E"/>
            <circle cx="${cx + 5}" cy="103" r="4.5" fill="white"/>
            <circle cx="${cx - 3}" cy="114" r="2.5" fill="white" opacity="0.6"/>
        </g>`;
    },

    _sadEye(cx) {
        return `
        <g class="eye">
            <path d="M${cx - 14} 96 Q${cx} 92 ${cx + 14} 98" fill="none" stroke="#2D2D2D" stroke-width="2.5" stroke-linecap="round"/>
            <ellipse cx="${cx}" cy="109" rx="15" ry="16" fill="white" stroke="#2D2D2D" stroke-width="1.5"/>
            <ellipse cx="${cx}" cy="111" rx="9" ry="10" fill="#5BA3C9"/>
            <ellipse cx="${cx}" cy="112" rx="5.5" ry="7" fill="#1A1A2E"/>
            <circle cx="${cx + 5}" cy="106" r="3.5" fill="white"/>
            <ellipse cx="${cx + 9}" cy="126" rx="3.5" ry="5.5" fill="#AEE0F5" opacity="0.8"/>
        </g>`;
    },

    _surprisedEye(cx) {
        return `
        <g class="eye">
            <circle cx="${cx}" cy="107" r="18" fill="white" stroke="#2D2D2D" stroke-width="1.5"/>
            <circle cx="${cx}" cy="108" r="11" fill="#5BA3C9"/>
            <circle cx="${cx}" cy="109" r="7" fill="#1A1A2E"/>
            <circle cx="${cx + 6}" cy="102" r="4.5" fill="white"/>
        </g>`;
    },

    _happyMouth() {
        return `
        <g class="mouth">
            <path d="M128 138 Q150 162 172 138" fill="#E84580" stroke="#C0345A" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M130 140 Q150 158 170 140" fill="white" opacity="0.4"/>
        </g>`;
    },

    _sadMouth() {
        return `<path d="M133 148 Q150 138 167 148" fill="none" stroke="#E84580" stroke-width="3" stroke-linecap="round"/>`;
    },

    _surprisedMouth() {
        return `<ellipse cx="150" cy="144" rx="11" ry="14" fill="#E84580" stroke="#C0345A" stroke-width="1.5"/>`;
    },

    // === HAIR STYLES — Toca Boca: big, bold, voluminous (fits bigger head) ===
    _getBackHair(style, hair) {
        const hi = lighten(hair.fill, 50);
        const styles = {
            long: `
                <path d="M68 72 Q68 28 150 20 Q232 28 232 72 L240 260 Q240 275 225 272
                         L218 210 Q214 155 150 178 Q86 155 82 210 L75 272 Q60 275 60 260 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M115 30 Q122 75 112 135" fill="none" stroke="${hi}" stroke-width="4.5" stroke-linecap="round" opacity="0.35"/>`,

            short: `
                <path d="M72 72 Q72 28 150 20 Q228 28 228 72 L230 140 Q228 155 218 152
                         L214 120 Q210 98 150 104 Q90 98 86 120 L82 152 Q72 155 70 140 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M115 28 Q122 65 112 110" fill="none" stroke="${hi}" stroke-width="4.5" stroke-linecap="round" opacity="0.35"/>`,

            twintails: `
                <path d="M72 72 Q72 28 150 20 Q228 28 228 72 L228 118 Q218 106 150 112 Q82 106 72 118 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M65 98 Q38 106 28 175 Q22 238 38 278 Q50 300 65 292
                         Q82 272 78 198 Q74 138 72 112 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M235 98 Q262 106 272 175 Q278 238 262 278 Q250 300 235 292
                         Q218 272 222 198 Q226 138 228 112 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M115 28 Q122 62 112 100" fill="none" stroke="${hi}" stroke-width="4.5" stroke-linecap="round" opacity="0.35"/>`,

            curly: `
                <path d="M62 72 Q62 24 150 18 Q238 24 238 72
                         Q248 98 242 124 Q254 140 245 155 Q238 168 226 158
                         Q218 138 212 152 L208 130 Q204 106 150 112 Q96 106 92 130 L88 152
                         Q82 168 72 158 Q60 168 52 155 Q44 140 58 124 Q52 98 62 72 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M115 26 Q122 65 112 108" fill="none" stroke="${hi}" stroke-width="4.5" stroke-linecap="round" opacity="0.35"/>`,
        };
        return `<g class="back-hair">${styles[style] || styles.long}</g>`;
    },

    _getFrontHair(style, hair) {
        const hi = lighten(hair.fill, 55);
        const bangs = {
            long: `
                <path d="M72 72 Q72 42 150 34 Q228 42 228 72 L222 96 Q208 86 150 90 Q92 86 78 96 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <path d="M72 78 Q58 108 62 148 Q66 164 76 158 Q82 144 78 115 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <path d="M228 78 Q242 108 238 148 Q234 164 224 158 Q218 144 222 115 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <path d="M115 40 Q122 68 115 92" fill="none" stroke="${hi}" stroke-width="3.5" stroke-linecap="round" opacity="0.4"/>`,

            short: `
                <path d="M74 72 Q74 40 150 32 Q226 40 226 72 L220 90 Q206 82 150 86 Q94 82 80 90 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <path d="M115 38 Q122 62 115 84" fill="none" stroke="${hi}" stroke-width="3.5" stroke-linecap="round" opacity="0.4"/>`,

            twintails: `
                <path d="M74 72 Q74 40 150 32 Q226 40 226 72 L220 92 Q206 84 150 88 Q94 84 80 92 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <circle cx="68" cy="92" r="14" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <circle cx="232" cy="92" r="14" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <path d="M115 38 Q122 62 115 84" fill="none" stroke="${hi}" stroke-width="3.5" stroke-linecap="round" opacity="0.4"/>`,

            curly: `
                <path d="M72 72 Q68 38 150 30 Q232 38 228 72 Q232 82 226 92
                         Q214 84 150 88 Q86 84 74 92 Q68 82 72 72 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <circle cx="82" cy="76" r="9" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <circle cx="100" cy="68" r="7" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <circle cx="218" cy="76" r="9" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <circle cx="200" cy="68" r="7" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <path d="M115 36 Q122 62 115 84" fill="none" stroke="${hi}" stroke-width="3.5" stroke-linecap="round" opacity="0.4"/>`,
        };
        return `<g class="front-hair">${bangs[style] || bangs.long}</g>`;
    },

    // === CLOTHING ITEMS — coordinates match Toca Boca body ===
    clothingItems: {
        tops: [
            {
                id: 'tshirt-basic',
                name: 'T-Shirt',
                category: 'tops',
                color: '#FF6B9D',
                svg: (color = '#FF6B9D') => `
                <g class="clothing tops" data-item="tshirt-basic">
                    <path d="M100 205 Q100 198 112 196 L188 196 Q200 198 200 205 L204 298 Q204 305 196 305 L104 305 Q96 305 96 298 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M100 205 Q82 208 76 232 L90 236 Q96 218 100 212 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M200 205 Q218 208 224 232 L210 236 Q204 218 200 212 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M130 200 Q150 205 170 200" fill="none" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                </g>`
            },
            {
                id: 'hoodie',
                name: 'Hoodie',
                category: 'tops',
                color: '#9333EA',
                svg: (color = '#9333EA') => `
                <g class="clothing tops" data-item="hoodie">
                    <path d="M95 202 L205 202 L210 305 Q210 312 200 312 L100 312 Q90 312 90 305 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M95 202 Q75 206 68 235 Q66 245 72 248 L92 242 Q96 222 98 210 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M205 202 Q225 206 232 235 Q234 245 228 248 L208 242 Q204 222 202 210 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Hood -->
                    <path d="M118 202 Q118 182 150 178 Q182 182 182 202" 
                          fill="${lighten(color)}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Pocket -->
                    <rect x="125" y="268" width="50" height="25" rx="5" fill="${darken(color)}" opacity="0.2" stroke="${darken(color)}" stroke-width="1"/>
                </g>`
            },
            {
                id: 'tank-top',
                name: 'Tank Top',
                category: 'tops',
                color: '#60A5FA',
                svg: (color = '#60A5FA') => `
                <g class="clothing tops" data-item="tank-top">
                    <path d="M115 202 L185 202 L190 295 Q190 300 185 300 L115 300 Q110 300 110 295 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M132 202 Q150 207 168 202" fill="none" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                </g>`
            },
            {
                id: 'blouse',
                name: 'Blouse',
                category: 'tops',
                color: '#FDE047',
                svg: (color = '#FDE047') => `
                <g class="clothing tops" data-item="blouse">
                    <path d="M102 202 L198 202 L202 298 Q202 305 195 305 L105 305 Q98 305 98 298 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M102 202 Q84 206 78 230 L92 234 Q98 216 102 210 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M198 202 Q216 206 222 230 L208 234 Q202 216 198 210 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Collar -->
                    <path d="M132 202 L150 218 L168 202" fill="none" stroke="${darken(color)}" stroke-width="2"/>
                    <!-- Buttons -->
                    <circle cx="150" cy="232" r="3" fill="${darken(color)}" opacity="0.4"/>
                    <circle cx="150" cy="252" r="3" fill="${darken(color)}" opacity="0.4"/>
                    <circle cx="150" cy="272" r="3" fill="${darken(color)}" opacity="0.4"/>
                </g>`
            },
        ],
        bottoms: [
            {
                id: 'jeans',
                name: 'Jeans',
                category: 'bottoms',
                color: '#3B82F6',
                svg: (color = '#3B82F6') => `
                <g class="clothing bottoms" data-item="jeans">
                    <path d="M102 305 L198 305 L200 318 L182 318 L180 390 Q180 396 174 396 L158 396 Q155 396 155 390 L150 348 L145 390 Q145 396 142 396 L126 396 Q120 396 120 390 L118 318 L100 318 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M150 318 L150 348" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                </g>`
            },
            {
                id: 'skirt',
                name: 'Skirt',
                category: 'bottoms',
                color: '#FB7185',
                svg: (color = '#FB7185') => `
                <g class="clothing bottoms" data-item="skirt">
                    <path d="M98 305 L202 305 L212 378 Q212 385 202 385 L98 385 Q88 385 88 378 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M118 305 L113 383" stroke="${darken(color)}" stroke-width="1" opacity="0.2"/>
                    <path d="M150 305 L150 384" stroke="${darken(color)}" stroke-width="1" opacity="0.2"/>
                    <path d="M182 305 L187 383" stroke="${darken(color)}" stroke-width="1" opacity="0.2"/>
                </g>`
            },
            {
                id: 'shorts',
                name: 'Shorts',
                category: 'bottoms',
                color: '#FB923C',
                svg: (color = '#FB923C') => `
                <g class="clothing bottoms" data-item="shorts">
                    <path d="M102 305 L198 305 L200 318 L184 318 L180 360 Q180 365 174 365 L158 365 Q155 365 155 360 L150 340 L145 360 Q145 365 142 365 L126 365 Q120 365 120 360 L118 318 L100 318 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                </g>`
            },
            {
                id: 'leggings',
                name: 'Leggings',
                category: 'bottoms',
                color: '#1F1235',
                svg: (color = '#1F1235') => `
                <g class="clothing bottoms" data-item="leggings">
                    <path d="M102 305 L198 305 L200 318 L182 318 L180 392 Q180 398 174 398 L160 398 Q157 398 157 392 L150 348 L143 392 Q143 398 140 398 L126 398 Q120 398 120 392 L118 318 L100 318 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2" opacity="0.85"/>
                </g>`
            },
        ],
        dresses: [
            {
                id: 'sundress',
                name: 'Sundress',
                category: 'dresses',
                color: '#FDE047',
                svg: (color = '#FDE047') => `
                <g class="clothing dresses" data-item="sundress">
                    <path d="M118 202 L182 202 L215 385 Q215 392 205 392 L95 392 Q85 392 85 385 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <!-- Straps -->
                    <line x1="130" y1="202" x2="136" y2="186" stroke="${darken(color)}" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="170" y1="202" x2="164" y2="186" stroke="${darken(color)}" stroke-width="3.5" stroke-linecap="round"/>
                    <!-- Waist -->
                    <path d="M108 270 Q150 280 192 270" fill="none" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                </g>`
            },
            {
                id: 'party-dress',
                name: 'Party Dress',
                category: 'dresses',
                color: '#C084FC',
                svg: (color = '#C084FC') => `
                <g class="clothing dresses" data-item="party-dress">
                    <path d="M102 202 L198 202 L200 270 L225 390 Q228 398 220 398 L80 398 Q72 398 75 390 L100 270 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <!-- Sleeves -->
                    <path d="M102 202 Q86 206 80 225 L95 228 Q100 214 102 208 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M198 202 Q214 206 220 225 L205 228 Q200 214 198 208 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Waist bow -->
                    <ellipse cx="150" cy="270" rx="16" ry="9" fill="${lighten(color)}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="150" cy="270" r="4.5" fill="${darken(color)}" opacity="0.3"/>
                </g>`
            },
        ],
        shoes: [
            {
                id: 'sneakers',
                name: 'Sneakers',
                category: 'shoes',
                color: '#FFFFFF',
                svg: (color = '#FFFFFF') => `
                <g class="clothing shoes" data-item="sneakers">
                    <ellipse cx="120" cy="398" rx="25" ry="13" fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <ellipse cx="180" cy="398" rx="25" ry="13" fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M100 398 Q100 390 120 387 Q140 390 140 398" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M160 398 Q160 390 180 387 Q200 390 200 398" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <line x1="114" y1="390" x2="126" y2="390" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                    <line x1="174" y1="390" x2="186" y2="390" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                </g>`
            },
            {
                id: 'boots',
                name: 'Boots',
                category: 'shoes',
                color: '#8B4513',
                svg: (color = '#8B4513') => `
                <g class="clothing shoes" data-item="boots">
                    <path d="M100 375 L140 375 L142 400 Q142 408 134 408 L94 408 Q86 408 88 400 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M160 375 L200 375 L202 400 Q202 408 194 408 L154 408 Q146 408 148 400 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <line x1="100" y1="383" x2="140" y2="383" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                    <line x1="160" y1="383" x2="200" y2="383" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                </g>`
            },
            {
                id: 'sandals',
                name: 'Sandals',
                category: 'shoes',
                color: '#FB923C',
                svg: (color = '#FB923C') => `
                <g class="clothing shoes" data-item="sandals">
                    <ellipse cx="120" cy="402" rx="22" ry="10" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <ellipse cx="180" cy="402" rx="22" ry="10" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M108 402 Q120 393 132 402" fill="none" stroke="${darken(color)}" stroke-width="2.5"/>
                    <path d="M168 402 Q180 393 192 402" fill="none" stroke="${darken(color)}" stroke-width="2.5"/>
                </g>`
            },
        ],
        accessories: [
            {
                id: 'bow',
                name: 'Hair Bow',
                category: 'accessories',
                color: '#FF6B9D',
                svg: (color = '#FF6B9D') => `
                <g class="clothing accessories" data-item="bow">
                    <path d="M120 42 Q132 34 140 46 Q135 54 120 48 Z" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M180 42 Q168 34 160 46 Q165 54 180 48 Z" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <circle cx="150" cy="46" r="6" fill="${darken(color)}"/>
                </g>`
            },
            {
                id: 'crown',
                name: 'Crown',
                category: 'accessories',
                color: '#FDE047',
                svg: (color = '#FDE047') => `
                <g class="clothing accessories" data-item="crown">
                    <path d="M112 48 L118 22 L130 36 L150 14 L170 36 L182 22 L188 48 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <rect x="112" y="44" width="76" height="10" rx="3" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <circle cx="150" cy="22" r="3.5" fill="#E74C3C"/>
                    <circle cx="133" cy="32" r="2.5" fill="#3498DB"/>
                    <circle cx="168" cy="32" r="2.5" fill="#2ECC71"/>
                </g>`
            },
            {
                id: 'glasses',
                name: 'Glasses',
                category: 'accessories',
                color: '#1F1235',
                svg: (color = '#1F1235') => `
                <g class="clothing accessories" data-item="glasses">
                    <circle cx="125" cy="107" r="18" fill="none" stroke="${color}" stroke-width="2.5"/>
                    <circle cx="175" cy="107" r="18" fill="none" stroke="${color}" stroke-width="2.5"/>
                    <path d="M143 107 Q150 112 157 107" fill="none" stroke="${color}" stroke-width="2"/>
                    <line x1="107" y1="107" x2="90" y2="104" stroke="${color}" stroke-width="2"/>
                    <line x1="193" y1="107" x2="210" y2="104" stroke="${color}" stroke-width="2"/>
                </g>`
            },
            {
                id: 'necklace',
                name: 'Necklace',
                category: 'accessories',
                color: '#FDE047',
                svg: (color = '#FDE047') => `
                <g class="clothing accessories" data-item="necklace">
                    <path d="M120 190 Q150 212 180 190" fill="none" stroke="${color}" stroke-width="2.5"/>
                    <circle cx="150" cy="210" r="7" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                </g>`
            },
        ],
        hair: [
            {
                id: 'hair-flowers',
                name: 'Flower Crown',
                category: 'hair',
                color: '#FF69B4',
                svg: (color = '#FF69B4') => `
                <g class="clothing hair" data-item="hair-flowers">
                    <circle cx="110" cy="48" r="8" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="126" cy="40" r="7" fill="#FDE047" stroke="#D4AC0D" stroke-width="1"/>
                    <circle cx="150" cy="36" r="8" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="174" cy="40" r="7" fill="#AF7AC5" stroke="#8E44AD" stroke-width="1"/>
                    <circle cx="190" cy="48" r="8" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="110" cy="48" r="2.5" fill="#FDE047"/>
                    <circle cx="150" cy="36" r="2.5" fill="#FDE047"/>
                    <circle cx="190" cy="48" r="2.5" fill="#FDE047"/>
                </g>`
            },
            {
                id: 'headband',
                name: 'Headband',
                category: 'hair',
                color: '#60A5FA',
                svg: (color = '#60A5FA') => `
                <g class="clothing hair" data-item="headband">
                    <path d="M78 70 Q78 48 150 40 Q222 48 222 70" 
                          fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
                </g>`
            },
        ],
    },

    _getClothingSVG(item) {
        if (!item) return '';
        const itemDef = this.getItemById(item.id);
        if (!itemDef) return '';
        return itemDef.svg(item.color || itemDef.color);
    },

    getItemById(id) {
        for (const category of Object.values(this.clothingItems)) {
            const item = category.find(i => i.id === id);
            if (item) return item;
        }
        return null;
    },

    getItemsByCategory(category) {
        return this.clothingItems[category] || [];
    },

    // === ROOM BACKGROUNDS (as CSS classes + SVG decorations) ===
    rooms: [
        { id: 'bedroom', name: 'Bedroom', cssClass: 'room-bedroom', icon: '🛏️' },
        { id: 'garden', name: 'Garden', cssClass: 'room-garden', icon: '🌸' },
        { id: 'beach', name: 'Beach', cssClass: 'room-beach', icon: '🏖️' },
        { id: 'castle', name: 'Castle', cssClass: 'room-castle', icon: '🏰' },
        { id: 'space', name: 'Space', cssClass: 'room-space', icon: '🚀' },
        { id: 'kitchen', name: 'Kitchen', cssClass: 'room-kitchen', icon: '🍳' },
    ],

    getRoomDecorations(roomId) {
        const decorations = {
            bedroom: [
                { type: 'svg', x: '10%', y: '20%', svg: '<rect width="60" height="80" rx="5" fill="#DDA0DD" stroke="#C084FC" stroke-width="2"/><rect x="5" y="5" width="50" height="35" rx="3" fill="#E8D5F5"/>' },
            ],
            garden: [
                { type: 'emoji', x: '5%', y: '55%', content: '🌷', size: 30 },
                { type: 'emoji', x: '15%', y: '60%', content: '🌻', size: 28 },
                { type: 'emoji', x: '80%', y: '52%', content: '🌹', size: 32 },
                { type: 'emoji', x: '90%', y: '58%', content: '🦋', size: 24 },
            ],
            beach: [
                { type: 'emoji', x: '8%', y: '50%', content: '🏖️', size: 36 },
                { type: 'emoji', x: '85%', y: '45%', content: '🐚', size: 24 },
            ],
            castle: [
                { type: 'emoji', x: '10%', y: '10%', content: '🏰', size: 40 },
            ],
            space: [
                { type: 'emoji', x: '10%', y: '15%', content: '⭐', size: 16 },
                { type: 'emoji', x: '30%', y: '8%', content: '🌟', size: 14 },
                { type: 'emoji', x: '70%', y: '12%', content: '⭐', size: 12 },
                { type: 'emoji', x: '85%', y: '20%', content: '🪐', size: 28 },
                { type: 'emoji', x: '50%', y: '5%', content: '🌙', size: 24 },
            ],
            kitchen: [
                { type: 'emoji', x: '80%', y: '25%', content: '🍰', size: 28 },
            ],
        };
        return decorations[roomId] || [];
    },

    // === GENERATE ITEM THUMBNAIL ===
    generateItemThumbnail(item) {
        const svg = item.svg(item.color);
        // Wrap in a viewBox that shows just the item area
        const viewBoxes = {
            tops: '70 190 160 130',
            bottoms: '85 295 130 110',
            dresses: '70 190 160 218',
            shoes: '80 375 140 45',
            accessories: '80 0 140 220',
            hair: '80 25 140 58',
        };
        const vb = viewBoxes[item.category] || '0 0 300 500';
        return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
    }
};

// === UTILITY FUNCTIONS ===
function darken(hex, amount = 30) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, (num >> 16) - amount);
    const g = Math.max(0, ((num >> 8) & 0xFF) - amount);
    const b = Math.max(0, (num & 0xFF) - amount);
    return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
}

function lighten(hex, amount = 40) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, (num >> 16) + amount);
    const g = Math.min(255, ((num >> 8) & 0xFF) + amount);
    const b = Math.min(255, (num & 0xFF) + amount);
    return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
}
