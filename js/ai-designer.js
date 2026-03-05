/* ============================================
   KIRA BIRA - AI Designer
   Client-side AI design tools:
   - Color manipulation
   - Pattern generation (Canvas-based)
   - SVG effects (sparkle, glow, rainbow, galaxy)
   - Text-prompt based design generation
   ============================================ */

class AIDesigner {
    constructor() {
        this.selectedCategory = null;
        this.canvas = null;
        this.ctx = null;
        this.initCanvas();
    }

    initCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.width = 300;
        this.canvas.height = 500;
        this.ctx = this.canvas.getContext('2d');
    }

    // === COLOR TOOLS ===
    
    // Available designer colors
    get colorPalette() {
        return [
            '#FF6B9D', '#FF69B4', '#E84580', '#C084FC', '#9333EA', '#7C3AED',
            '#60A5FA', '#3B82F6', '#2563EB', '#6EE7B7', '#10B981', '#059669',
            '#FDE047', '#F59E0B', '#D97706', '#FB923C', '#F97316', '#EA580C',
            '#FB7185', '#E11D48', '#BE123C', '#FFFFFF', '#D1D5DB', '#1F1235',
            '#8B4513', '#DEB887', '#F5CBA7', '#FFB3D1', '#DDB4FE', '#93C5FD',
        ];
    }

    // === PATTERN GENERATION ===
    
    get patterns() {
        return [
            { id: 'none', name: '✕ None', icon: '✕' },
            { id: 'stripes', name: '▤ Stripes', icon: '▤' },
            { id: 'dots', name: '● Dots', icon: '●' },
            { id: 'hearts', name: '♥ Hearts', icon: '♥' },
            { id: 'stars', name: '★ Stars', icon: '★' },
            { id: 'plaid', name: '▦ Plaid', icon: '▦' },
            { id: 'zigzag', name: '⚡ Zigzag', icon: '⚡' },
            { id: 'floral', name: '🌸 Floral', icon: '🌸' },
        ];
    }

    // Generate an SVG pattern definition
    generatePatternSVG(patternId, baseColor) {
        const dark = darken(baseColor, 40);
        const light = lighten(baseColor, 40);

        const patternDefs = {
            none: '',
            stripes: `
                <defs>
                    <pattern id="pattern-stripes" patternUnits="userSpaceOnUse" width="12" height="12" patternTransform="rotate(45)">
                        <rect width="6" height="12" fill="${dark}" opacity="0.3"/>
                    </pattern>
                </defs>`,
            dots: `
                <defs>
                    <pattern id="pattern-dots" patternUnits="userSpaceOnUse" width="16" height="16">
                        <circle cx="8" cy="8" r="3" fill="${light}" opacity="0.5"/>
                    </pattern>
                </defs>`,
            hearts: `
                <defs>
                    <pattern id="pattern-hearts" patternUnits="userSpaceOnUse" width="20" height="20">
                        <text x="5" y="15" font-size="12" fill="${dark}" opacity="0.3">♥</text>
                    </pattern>
                </defs>`,
            stars: `
                <defs>
                    <pattern id="pattern-stars" patternUnits="userSpaceOnUse" width="24" height="24">
                        <text x="6" y="16" font-size="12" fill="${light}" opacity="0.4">★</text>
                    </pattern>
                </defs>`,
            plaid: `
                <defs>
                    <pattern id="pattern-plaid" patternUnits="userSpaceOnUse" width="20" height="20">
                        <rect width="20" height="20" fill="transparent"/>
                        <rect x="0" y="0" width="10" height="20" fill="${dark}" opacity="0.15"/>
                        <rect x="0" y="0" width="20" height="10" fill="${dark}" opacity="0.15"/>
                    </pattern>
                </defs>`,
            zigzag: `
                <defs>
                    <pattern id="pattern-zigzag" patternUnits="userSpaceOnUse" width="20" height="10">
                        <path d="M0 5 L5 0 L10 5 L15 0 L20 5" fill="none" stroke="${dark}" stroke-width="1.5" opacity="0.3"/>
                    </pattern>
                </defs>`,
            floral: `
                <defs>
                    <pattern id="pattern-floral" patternUnits="userSpaceOnUse" width="30" height="30">
                        <circle cx="15" cy="15" r="3" fill="${light}" opacity="0.5"/>
                        <circle cx="12" cy="10" r="4" fill="${dark}" opacity="0.2"/>
                        <circle cx="18" cy="10" r="4" fill="${dark}" opacity="0.2"/>
                        <circle cx="12" cy="18" r="4" fill="${dark}" opacity="0.2"/>
                        <circle cx="18" cy="18" r="4" fill="${dark}" opacity="0.2"/>
                    </pattern>
                </defs>`,
        };

        return patternDefs[patternId] || '';
    }

    // === EFFECTS ===
    
    getEffectFilter(effectId) {
        const effects = {
            sparkle: 'sparkle-effect',
            glow: 'glow-effect',
            rainbow: 'rainbow-effect',
            galaxy: 'galaxy-effect',
        };
        return effects[effectId] || null;
    }

    getEffectCSS(effectId) {
        const css = {
            sparkle: 'animation: sparkleAnim 2s ease-in-out infinite',
            glow: 'animation: glow 2s ease-in-out infinite',
            rainbow: 'animation: rainbowShift 3s linear infinite',
            galaxy: 'filter: hue-rotate(180deg) saturate(1.5); animation: glow 3s ease-in-out infinite',
        };
        return css[effectId] || '';
    }

    // Generate sparkle overlay SVG elements 
    generateSparkles(bounds) {
        const sparkles = [];
        for (let i = 0; i < 6; i++) {
            const x = bounds.x + Math.random() * bounds.width;
            const y = bounds.y + Math.random() * bounds.height;
            const size = 3 + Math.random() * 5;
            const delay = Math.random() * 2;
            sparkles.push(`
                <g class="sparkle" style="animation: sparkleAnim 1.5s ease-in-out ${delay}s infinite">
                    <line x1="${x - size}" y1="${y}" x2="${x + size}" y2="${y}" stroke="#FDE047" stroke-width="1.5"/>
                    <line x1="${x}" y1="${y - size}" x2="${x}" y2="${y + size}" stroke="#FDE047" stroke-width="1.5"/>
                    <line x1="${x - size * 0.7}" y1="${y - size * 0.7}" x2="${x + size * 0.7}" y2="${y + size * 0.7}" stroke="#FDE047" stroke-width="1" opacity="0.6"/>
                    <line x1="${x + size * 0.7}" y1="${y - size * 0.7}" x2="${x - size * 0.7}" y2="${y + size * 0.7}" stroke="#FDE047" stroke-width="1" opacity="0.6"/>
                </g>
            `);
        }
        return sparkles.join('');
    }

    // === AI TEXT PROMPT PROCESSING ===
    // Client-side "AI" that interprets text descriptions to design modifications

    processPrompt(prompt) {
        const lower = prompt.toLowerCase().trim();
        const result = {
            color: null,
            pattern: null,
            effect: null,
            description: '',
        };

        // Color detection
        const colorMap = {
            'red': '#E11D48', 'pink': '#FF6B9D', 'hot pink': '#FF69B4',
            'rose': '#FB7185', 'magenta': '#E84580',
            'purple': '#9333EA', 'violet': '#7C3AED', 'lavender': '#C084FC',
            'blue': '#3B82F6', 'sky blue': '#60A5FA', 'navy': '#1E40AF',
            'light blue': '#93C5FD', 'cyan': '#06B6D4', 'teal': '#14B8A6',
            'green': '#10B981', 'mint': '#6EE7B7', 'lime': '#84CC16',
            'emerald': '#059669', 'forest': '#166534',
            'yellow': '#FDE047', 'gold': '#F59E0B', 'amber': '#D97706',
            'orange': '#FB923C', 'tangerine': '#F97316',
            'white': '#FFFFFF', 'black': '#1F1235', 'gray': '#6B7280',
            'grey': '#6B7280', 'silver': '#D1D5DB',
            'brown': '#8B4513', 'tan': '#DEB887', 'beige': '#F5CBA7',
            'coral': '#FB7185', 'peach': '#FBBF24', 'cream': '#FEF3C7',
        };

        for (const [name, hex] of Object.entries(colorMap)) {
            if (lower.includes(name)) {
                result.color = hex;
                result.description += `Color: ${name}. `;
                break;
            }
        }

        // Pattern detection
        const patternMap = {
            'stripe': 'stripes', 'striped': 'stripes', 'stripes': 'stripes',
            'dot': 'dots', 'dots': 'dots', 'polka': 'dots', 'spotted': 'dots',
            'heart': 'hearts', 'hearts': 'hearts', 'love': 'hearts',
            'star': 'stars', 'stars': 'stars', 'starry': 'stars',
            'plaid': 'plaid', 'check': 'plaid', 'checkered': 'plaid', 'tartan': 'plaid',
            'zigzag': 'zigzag', 'zig-zag': 'zigzag', 'chevron': 'zigzag',
            'flower': 'floral', 'floral': 'floral', 'flowers': 'floral', 'daisy': 'floral',
        };

        for (const [keyword, patternId] of Object.entries(patternMap)) {
            if (lower.includes(keyword)) {
                result.pattern = patternId;
                result.description += `Pattern: ${patternId}. `;
                break;
            }
        }

        // Effect detection
        const effectMap = {
            'sparkle': 'sparkle', 'sparkly': 'sparkle', 'glitter': 'sparkle', 'shiny': 'sparkle', 'shimmer': 'sparkle',
            'glow': 'glow', 'glowing': 'glow', 'neon': 'glow', 'bright': 'glow',
            'rainbow': 'rainbow', 'colorful': 'rainbow', 'multicolor': 'rainbow', 'prismatic': 'rainbow',
            'galaxy': 'galaxy', 'cosmic': 'galaxy', 'space': 'galaxy', 'nebula': 'galaxy', 'aurora': 'galaxy',
        };

        for (const [keyword, effectId] of Object.entries(effectMap)) {
            if (lower.includes(keyword)) {
                result.effect = effectId;
                result.description += `Effect: ${effectId}. `;
                break;
            }
        }

        // If nothing was detected, provide helpful feedback
        if (!result.color && !result.pattern && !result.effect) {
            // Try to pick something creative based on keywords
            if (lower.includes('princess') || lower.includes('royal')) {
                result.color = '#C084FC';
                result.pattern = 'stars';
                result.effect = 'sparkle';
                result.description = 'Royal princess style! ';
            } else if (lower.includes('ocean') || lower.includes('sea') || lower.includes('mermaid')) {
                result.color = '#06B6D4';
                result.pattern = 'dots';
                result.effect = 'glow';
                result.description = 'Ocean mermaid vibes! ';
            } else if (lower.includes('fire') || lower.includes('flame') || lower.includes('lava')) {
                result.color = '#EA580C';
                result.pattern = 'zigzag';
                result.effect = 'glow';
                result.description = 'Fiery style! ';
            } else if (lower.includes('fairy') || lower.includes('magic') || lower.includes('enchanted')) {
                result.color = '#FF69B4';
                result.pattern = 'floral';
                result.effect = 'sparkle';
                result.description = 'Fairy magic! ';
            } else if (lower.includes('cool') || lower.includes('awesome') || lower.includes('epic')) {
                result.color = '#7C3AED';
                result.effect = 'rainbow';
                result.description = 'Epic style! ';
            } else if (lower.includes('cute') || lower.includes('kawaii') || lower.includes('sweet')) {
                result.color = '#FF6B9D';
                result.pattern = 'hearts';
                result.effect = 'sparkle';
                result.description = 'Super kawaii! ';
            } else if (lower.includes('dark') || lower.includes('goth') || lower.includes('night')) {
                result.color = '#1F1235';
                result.pattern = 'stars';
                result.effect = 'galaxy';
                result.description = 'Dark and mysterious! ';
            } else {
                // Random creative result
                const randomColors = ['#FF6B9D', '#C084FC', '#60A5FA', '#6EE7B7', '#FDE047'];
                result.color = randomColors[Math.floor(Math.random() * randomColors.length)];
                result.description = 'Here\'s something creative! ';
            }
        }

        return result;
    }

    // Apply AI result to the current character's selected item
    applyDesign(character, category, design) {
        if (design.color) {
            character.recolorItem(category, design.color);
        }
        if (design.pattern) {
            character.applyPattern(category, design.pattern);
        }
        if (design.effect) {
            character.applyEffect(category, design.effect);
        }
    }
}
