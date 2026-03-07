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

    _getBody(skin) {
        return `
        <g class="body">
            <!-- Neck -->
            <rect x="135" y="155" width="30" height="25" rx="8" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Torso -->
            <path d="M105 178 Q105 172 115 170 L185 170 Q195 172 195 178 L200 285 Q200 295 190 295 L110 295 Q100 295 100 285 Z" 
                  fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="2"/>
            <!-- Left Arm -->
            <path d="M105 178 Q85 180 78 210 Q72 240 80 270" 
                  fill="none" stroke="${skin.fill}" stroke-width="22" stroke-linecap="round"/>
            <path d="M105 178 Q85 180 78 210 Q72 240 80 270" 
                  fill="none" stroke="${skin.stroke}" stroke-width="24" stroke-linecap="round" opacity="0.15"/>
            <!-- Left Hand -->
            <circle cx="80" cy="272" r="12" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Right Arm -->
            <path d="M195 178 Q215 180 222 210 Q228 240 220 270" 
                  fill="none" stroke="${skin.fill}" stroke-width="22" stroke-linecap="round"/>
            <path d="M195 178 Q215 180 222 210 Q228 240 220 270" 
                  fill="none" stroke="${skin.stroke}" stroke-width="24" stroke-linecap="round" opacity="0.15"/>
            <!-- Right Hand -->
            <circle cx="220" cy="272" r="12" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Left Leg -->
            <path d="M120 290 Q118 340 115 380 Q112 410 115 440" 
                  fill="none" stroke="${skin.fill}" stroke-width="26" stroke-linecap="round"/>
            <path d="M120 290 Q118 340 115 380 Q112 410 115 440" 
                  fill="none" stroke="${skin.stroke}" stroke-width="28" stroke-linecap="round" opacity="0.15"/>
            <!-- Left Foot -->
            <ellipse cx="115" cy="445" rx="18" ry="10" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Right Leg -->
            <path d="M180 290 Q182 340 185 380 Q188 410 185 440" 
                  fill="none" stroke="${skin.fill}" stroke-width="26" stroke-linecap="round"/>
            <path d="M180 290 Q182 340 185 380 Q188 410 185 440" 
                  fill="none" stroke="${skin.stroke}" stroke-width="28" stroke-linecap="round" opacity="0.15"/>
            <!-- Right Foot -->
            <ellipse cx="185" cy="445" rx="18" ry="10" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
        </g>`;
    },

    _getHead(skin, charData) {
        const expressions = {
            happy:     { leftEye: this._happyEye(118),     rightEye: this._happyEye(182),     mouth: this._happyMouth() },
            sad:       { leftEye: this._sadEye(118),       rightEye: this._sadEye(182),       mouth: this._sadMouth() },
            surprised: { leftEye: this._surprisedEye(118), rightEye: this._surprisedEye(182), mouth: this._surprisedMouth() },
        };
        const expr = expressions[charData.expression] || expressions.happy;

        return `
        <g class="head">
            <!-- Ears (behind head) -->
            <ellipse cx="89" cy="96" rx="12" ry="16" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <ellipse cx="211" cy="96" rx="12" ry="16" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="1.5"/>
            <!-- Inner ear -->
            <ellipse cx="89" cy="96" rx="6" ry="10" fill="${skin.stroke}" opacity="0.15"/>
            <ellipse cx="211" cy="96" rx="6" ry="10" fill="${skin.stroke}" opacity="0.15"/>
            <!-- Head Shape — rounder, bigger -->
            <ellipse cx="150" cy="95" rx="63" ry="70" fill="${skin.fill}" stroke="${skin.stroke}" stroke-width="2"/>
            <!-- Blush — bigger, cuter -->
            <ellipse cx="108" cy="112" rx="18" ry="10" fill="#FF9999" opacity="0.35"/>
            <ellipse cx="192" cy="112" rx="18" ry="10" fill="#FF9999" opacity="0.35"/>
            <!-- Eyes -->
            ${expr.leftEye}
            ${expr.rightEye}
            <!-- Mouth -->
            ${expr.mouth}
        </g>`;
    },

    // Expression helpers — Toca Boca style: big eyes with iris, expressive mouths
    _happyEye(cx) {
        return `
        <g class="eye">
            <!-- White -->
            <ellipse cx="${cx}" cy="90" rx="14" ry="16" fill="white" stroke="#2D2D2D" stroke-width="1.5"/>
            <!-- Iris -->
            <ellipse cx="${cx}" cy="92" rx="9" ry="11" fill="#5BA3C9"/>
            <!-- Pupil -->
            <ellipse cx="${cx}" cy="93" rx="5.5" ry="7" fill="#1A1A2E"/>
            <!-- Main shine -->
            <circle cx="${cx + 5}" cy="87" r="4" fill="white"/>
            <!-- Small lower shine -->
            <circle cx="${cx - 2}" cy="97" r="2" fill="white" opacity="0.6"/>
        </g>`;
    },

    _sadEye(cx) {
        return `
        <g class="eye">
            <!-- Droopy eyebrow -->
            <path d="M${cx - 12} 82 Q${cx} 78 ${cx + 12} 84" fill="none" stroke="#2D2D2D" stroke-width="2.5" stroke-linecap="round"/>
            <!-- White -->
            <ellipse cx="${cx}" cy="93" rx="13" ry="14" fill="white" stroke="#2D2D2D" stroke-width="1.5"/>
            <!-- Iris -->
            <ellipse cx="${cx}" cy="95" rx="8" ry="9" fill="#5BA3C9"/>
            <!-- Pupil -->
            <ellipse cx="${cx}" cy="96" rx="5" ry="6" fill="#1A1A2E"/>
            <!-- Shine -->
            <circle cx="${cx + 4}" cy="91" r="3" fill="white"/>
            <!-- Tear drop -->
            <ellipse cx="${cx + 8}" cy="108" rx="3" ry="5" fill="#AEE0F5" opacity="0.8"/>
        </g>`;
    },

    _surprisedEye(cx) {
        return `
        <g class="eye">
            <!-- White — round wide open -->
            <circle cx="${cx}" cy="90" r="16" fill="white" stroke="#2D2D2D" stroke-width="1.5"/>
            <!-- Iris -->
            <circle cx="${cx}" cy="91" r="10" fill="#5BA3C9"/>
            <!-- Pupil — small for surprised look -->
            <circle cx="${cx}" cy="92" r="6" fill="#1A1A2E"/>
            <!-- Shine -->
            <circle cx="${cx + 5}" cy="86" r="4" fill="white"/>
        </g>`;
    },

    _happyMouth() {
        // Filled curved smile — shows teeth/inner
        return `
        <g class="mouth">
            <path d="M130 118 Q150 140 170 118" fill="#E84580" stroke="#C0345A" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M132 120 Q150 136 168 120" fill="white" opacity="0.4"/>
        </g>`;
    },

    _sadMouth() {
        return `<path d="M133 128 Q150 118 167 128" fill="none" stroke="#E84580" stroke-width="3" stroke-linecap="round"/>`;
    },

    _surprisedMouth() {
        return `<ellipse cx="150" cy="124" rx="10" ry="13" fill="#E84580" stroke="#C0345A" stroke-width="1.5"/>`;
    },

    // === HAIR STYLES — Toca Boca style: big, bold, voluminous ===
    _getBackHair(style, hair) {
        const hi = lighten(hair.fill, 50); // highlight color
        const styles = {
            long: `
                <!-- Long flowing panels -->
                <path d="M86 58 Q86 20 150 14 Q214 20 214 58 L222 235 Q222 248 208 246
                         L202 185 Q198 138 150 158 Q102 138 98 185 L92 246 Q78 248 78 235 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <!-- Shine -->
                <path d="M118 24 Q124 65 115 115" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`,

            short: `
                <path d="M90 56 Q90 22 150 16 Q210 22 210 56 L212 118 Q210 132 200 130
                         L196 100 Q192 80 150 85 Q108 80 104 100 L100 130 Q90 132 88 118 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M116 20 Q122 55 114 95" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`,

            twintails: `
                <!-- Top mass -->
                <path d="M90 56 Q90 22 150 16 Q210 22 210 56 L210 98 Q200 88 150 92 Q100 88 90 98 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <!-- Left pigtail — big and round -->
                <path d="M84 80 Q60 86 52 148 Q46 205 60 242 Q70 262 84 255
                         Q98 238 94 172 Q90 118 90 94 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <!-- Right pigtail -->
                <path d="M216 80 Q240 86 248 148 Q254 205 240 242 Q230 262 216 255
                         Q202 238 206 172 Q210 118 210 94 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <!-- Shine on top -->
                <path d="M118 22 Q124 52 116 85" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`,

            curly: `
                <path d="M82 56 Q82 20 150 14 Q218 20 218 56
                         Q226 78 222 102 Q232 116 225 130 Q218 142 208 133
                         Q202 116 196 128 L192 110 Q188 86 150 92 Q112 86 108 110 L104 128
                         Q98 142 90 133 Q80 142 75 130 Q68 116 78 102 Q74 78 82 56 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="2"/>
                <path d="M116 20 Q122 55 114 90" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`,
        };
        return `<g class="back-hair">${styles[style] || styles.long}</g>`;
    },

    _getFrontHair(style, hair) {
        const hi = lighten(hair.fill, 55);
        const bangs = {
            long: `
                <!-- Main bang shape -->
                <path d="M91 57 Q91 34 150 28 Q209 34 209 57 L204 78 Q192 70 150 73 Q108 70 96 78 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <!-- Left side piece -->
                <path d="M91 62 Q80 88 83 122 Q86 136 94 132 Q100 120 97 95 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <!-- Right side piece -->
                <path d="M209 62 Q220 88 217 122 Q214 136 206 132 Q200 120 203 95 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <path d="M118 33 Q124 56 118 74" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`,

            short: `
                <path d="M92 56 Q92 32 150 26 Q208 32 208 56 L202 72 Q190 66 150 68 Q110 66 98 72 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <path d="M116 30 Q122 52 116 68" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`,

            twintails: `
                <!-- Bang base -->
                <path d="M92 56 Q92 32 150 26 Q208 32 208 56 L202 74 Q190 68 150 71 Q110 68 98 74 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <!-- Left tie circle -->
                <circle cx="86" cy="74" r="13" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <!-- Right tie circle -->
                <circle cx="214" cy="74" r="13" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <path d="M116 30 Q122 52 116 68" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`,

            curly: `
                <path d="M90 56 Q88 30 150 24 Q212 30 210 56 Q213 65 208 74
                         Q198 68 150 70 Q102 68 92 74 Q87 65 90 56 Z"
                      fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1.5"/>
                <!-- Curly bumps on fringe -->
                <circle cx="100" cy="60" r="8" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <circle cx="117" cy="54" r="6" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <circle cx="200" cy="60" r="8" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <circle cx="183" cy="54" r="6" fill="${hair.fill}" stroke="${hair.stroke}" stroke-width="1"/>
                <path d="M118 30 Q124 52 118 68" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`,
        };
        return `<g class="front-hair">${bangs[style] || bangs.long}</g>`;
    },

    // === CLOTHING ITEMS ===
    clothingItems: {
        tops: [
            {
                id: 'tshirt-basic',
                name: 'T-Shirt',
                category: 'tops',
                color: '#FF6B9D',
                svg: (color = '#FF6B9D') => `
                <g class="clothing tops" data-item="tshirt-basic">
                    <path d="M105 172 Q105 168 115 167 L185 167 Q195 168 195 172 L198 260 Q198 265 193 265 L107 265 Q102 265 102 260 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M105 172 Q85 175 78 200 L92 205 Q98 185 105 180 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M195 172 Q215 175 222 200 L208 205 Q202 185 195 180 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M130 170 Q150 175 170 170" fill="none" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                </g>`
            },
            {
                id: 'hoodie',
                name: 'Hoodie',
                category: 'tops',
                color: '#9333EA',
                svg: (color = '#9333EA') => `
                <g class="clothing tops" data-item="hoodie">
                    <path d="M100 170 L200 170 L205 270 Q205 278 197 278 L103 278 Q95 278 95 270 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M100 170 Q78 174 70 205 Q68 215 75 218 L95 212 Q100 190 102 178 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M200 170 Q222 174 230 205 Q232 215 225 218 L205 212 Q200 190 198 178 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Hood -->
                    <path d="M115 170 Q115 152 150 148 Q185 152 185 170" 
                          fill="${lighten(color)}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Pocket -->
                    <rect x="125" y="235" width="50" height="25" rx="5" fill="${darken(color)}" opacity="0.2" stroke="${darken(color)}" stroke-width="1"/>
                </g>`
            },
            {
                id: 'tank-top',
                name: 'Tank Top',
                category: 'tops',
                color: '#60A5FA',
                svg: (color = '#60A5FA') => `
                <g class="clothing tops" data-item="tank-top">
                    <path d="M115 170 L185 170 L190 258 Q190 263 185 263 L115 263 Q110 263 110 258 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M130 170 Q150 175 170 170" fill="none" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                </g>`
            },
            {
                id: 'blouse',
                name: 'Blouse',
                category: 'tops',
                color: '#FDE047',
                svg: (color = '#FDE047') => `
                <g class="clothing tops" data-item="blouse">
                    <path d="M108 170 L192 170 L196 262 Q196 268 190 268 L110 268 Q104 268 104 262 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M108 170 Q88 174 80 200 L94 204 Q100 184 108 178 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M192 170 Q212 174 220 200 L206 204 Q200 184 192 178 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Collar -->
                    <path d="M130 170 L150 185 L170 170" fill="none" stroke="${darken(color)}" stroke-width="2"/>
                    <!-- Buttons -->
                    <circle cx="150" cy="200" r="3" fill="${darken(color)}" opacity="0.4"/>
                    <circle cx="150" cy="220" r="3" fill="${darken(color)}" opacity="0.4"/>
                    <circle cx="150" cy="240" r="3" fill="${darken(color)}" opacity="0.4"/>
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
                    <path d="M108 280 L192 280 L195 295 L180 295 L178 430 Q178 438 172 438 L155 438 Q152 438 152 430 L150 350 L148 430 Q148 438 145 438 L128 438 Q122 438 122 430 L120 295 L105 295 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M150 295 L150 350" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                </g>`
            },
            {
                id: 'skirt',
                name: 'Skirt',
                category: 'bottoms',
                color: '#FB7185',
                svg: (color = '#FB7185') => `
                <g class="clothing bottoms" data-item="skirt">
                    <path d="M105 280 L195 280 L205 370 Q205 378 195 378 L105 378 Q95 378 95 370 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M120 280 L115 375" stroke="${darken(color)}" stroke-width="1" opacity="0.2"/>
                    <path d="M150 280 L150 376" stroke="${darken(color)}" stroke-width="1" opacity="0.2"/>
                    <path d="M180 280 L185 375" stroke="${darken(color)}" stroke-width="1" opacity="0.2"/>
                </g>`
            },
            {
                id: 'shorts',
                name: 'Shorts',
                category: 'bottoms',
                color: '#FB923C',
                svg: (color = '#FB923C') => `
                <g class="clothing bottoms" data-item="shorts">
                    <path d="M108 280 L192 280 L195 295 L182 295 L178 355 Q178 360 172 360 L155 360 Q152 360 152 355 L150 330 L148 355 Q148 360 145 360 L128 360 Q122 360 122 355 L120 295 L105 295 Z" 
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
                    <path d="M108 280 L192 280 L195 295 L180 295 L178 438 Q178 443 172 443 L158 443 Q155 443 155 438 L150 340 L145 438 Q145 443 142 443 L128 443 Q122 443 122 438 L120 295 L105 295 Z" 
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
                    <path d="M118 170 L182 170 L210 380 Q210 388 200 388 L100 388 Q90 388 90 380 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <!-- Straps -->
                    <line x1="128" y1="170" x2="135" y2="155" stroke="${darken(color)}" stroke-width="3" stroke-linecap="round"/>
                    <line x1="172" y1="170" x2="165" y2="155" stroke="${darken(color)}" stroke-width="3" stroke-linecap="round"/>
                    <!-- Waist -->
                    <path d="M112 240 Q150 248 188 240" fill="none" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                </g>`
            },
            {
                id: 'party-dress',
                name: 'Party Dress',
                category: 'dresses',
                color: '#C084FC',
                svg: (color = '#C084FC') => `
                <g class="clothing dresses" data-item="party-dress">
                    <path d="M108 170 L192 170 L195 240 L220 385 Q222 392 214 392 L86 392 Q78 392 80 385 L105 240 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <!-- Sleeves -->
                    <path d="M108 170 Q90 174 84 195 L98 198 Q102 182 108 176 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M192 170 Q210 174 216 195 L202 198 Q198 182 192 176 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <!-- Waist bow -->
                    <ellipse cx="150" cy="240" rx="15" ry="8" fill="${lighten(color)}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="150" cy="240" r="4" fill="${darken(color)}" opacity="0.3"/>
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
                    <ellipse cx="115" cy="445" rx="22" ry="12" fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <ellipse cx="185" cy="445" rx="22" ry="12" fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M98 445 Q98 438 115 435 Q132 438 132 445" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M168 445 Q168 438 185 435 Q202 438 202 445" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <line x1="109" y1="438" x2="121" y2="438" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                    <line x1="179" y1="438" x2="191" y2="438" stroke="${darken(color)}" stroke-width="1" opacity="0.4"/>
                </g>`
            },
            {
                id: 'boots',
                name: 'Boots',
                category: 'shoes',
                color: '#8B4513',
                svg: (color = '#8B4513') => `
                <g class="clothing shoes" data-item="boots">
                    <path d="M100 410 L130 410 L132 445 Q132 452 125 452 L95 452 Q88 452 90 445 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M170 410 L200 410 L202 445 Q202 452 195 452 L165 452 Q158 452 160 445 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="2"/>
                    <line x1="100" y1="418" x2="130" y2="418" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                    <line x1="170" y1="418" x2="200" y2="418" stroke="${darken(color)}" stroke-width="1.5" opacity="0.4"/>
                </g>`
            },
            {
                id: 'sandals',
                name: 'Sandals',
                category: 'shoes',
                color: '#FB923C',
                svg: (color = '#FB923C') => `
                <g class="clothing shoes" data-item="sandals">
                    <ellipse cx="115" cy="448" rx="20" ry="8" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <ellipse cx="185" cy="448" rx="20" ry="8" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M105 448 Q115 440 125 448" fill="none" stroke="${darken(color)}" stroke-width="2"/>
                    <path d="M175 448 Q185 440 195 448" fill="none" stroke="${darken(color)}" stroke-width="2"/>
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
                    <path d="M125 32 Q135 25 142 35 Q138 42 125 38 Z" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <path d="M175 32 Q165 25 158 35 Q162 42 175 38 Z" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <circle cx="150" cy="35" r="5" fill="${darken(color)}"/>
                </g>`
            },
            {
                id: 'crown',
                name: 'Crown',
                category: 'accessories',
                color: '#FDE047',
                svg: (color = '#FDE047') => `
                <g class="clothing accessories" data-item="crown">
                    <path d="M120 38 L125 15 L135 28 L150 8 L165 28 L175 15 L180 38 Z" 
                          fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <rect x="120" y="35" width="60" height="8" rx="2" fill="${color}" stroke="${darken(color)}" stroke-width="1.5"/>
                    <circle cx="150" cy="15" r="3" fill="#E74C3C"/>
                    <circle cx="135" cy="25" r="2" fill="#3498DB"/>
                    <circle cx="165" cy="25" r="2" fill="#2ECC71"/>
                </g>`
            },
            {
                id: 'glasses',
                name: 'Glasses',
                category: 'accessories',
                color: '#1F1235',
                svg: (color = '#1F1235') => `
                <g class="clothing accessories" data-item="glasses">
                    <circle cx="125" cy="90" r="16" fill="none" stroke="${color}" stroke-width="2.5"/>
                    <circle cx="175" cy="90" r="16" fill="none" stroke="${color}" stroke-width="2.5"/>
                    <path d="M141 90 Q150 95 159 90" fill="none" stroke="${color}" stroke-width="2"/>
                    <line x1="109" y1="90" x2="95" y2="88" stroke="${color}" stroke-width="2"/>
                    <line x1="191" y1="90" x2="205" y2="88" stroke="${color}" stroke-width="2"/>
                </g>`
            },
            {
                id: 'necklace',
                name: 'Necklace',
                category: 'accessories',
                color: '#FDE047',
                svg: (color = '#FDE047') => `
                <g class="clothing accessories" data-item="necklace">
                    <path d="M125 160 Q150 180 175 160" fill="none" stroke="${color}" stroke-width="2"/>
                    <circle cx="150" cy="178" r="6" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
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
                    <circle cx="120" cy="38" r="7" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="135" cy="32" r="6" fill="#FDE047" stroke="#D4AC0D" stroke-width="1"/>
                    <circle cx="150" cy="30" r="7" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="165" cy="32" r="6" fill="#AF7AC5" stroke="#8E44AD" stroke-width="1"/>
                    <circle cx="180" cy="38" r="7" fill="${color}" stroke="${darken(color)}" stroke-width="1"/>
                    <circle cx="120" cy="38" r="2" fill="#FDE047"/>
                    <circle cx="150" cy="30" r="2" fill="#FDE047"/>
                    <circle cx="180" cy="38" r="2" fill="#FDE047"/>
                </g>`
            },
            {
                id: 'headband',
                name: 'Headband',
                category: 'hair',
                color: '#60A5FA',
                svg: (color = '#60A5FA') => `
                <g class="clothing hair" data-item="headband">
                    <path d="M95 55 Q95 40 150 35 Q205 40 205 55" 
                          fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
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
            tops: '70 150 160 120',
            bottoms: '90 270 120 180',
            dresses: '80 155 140 245',
            shoes: '85 400 130 60',
            accessories: '85 0 130 200',
            hair: '85 20 130 50',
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
