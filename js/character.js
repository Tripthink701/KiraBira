/* ============================================
   KIRA BIRA - Character System
   Manages character state, clothing, expressions
   ============================================ */

class Character {
    constructor(charData) {
        this.id = charData.id;
        this.name = charData.name;
        this.skinTone = charData.skinTone;
        this.hairColor = charData.hairColor;
        this.hairStyle = charData.hairStyle;
        this.eyeStyle = charData.eyeStyle || 'big';
        this.expression = charData.expression || 'happy';
        this.ageGroup = charData.ageGroup || 'adult';

        // Scene position (percentage of game area)
        this.x = charData.x || 50;
        this.y = charData.y || 60;
        this.inScene = charData.inScene !== undefined ? charData.inScene : true;

        // Equipped items: one per slot
        this.equipped = {
            tops: null,
            bottoms: null,
            dresses: null,
            shoes: null,
            accessories: null,
            hair: null,
        };

        // Custom colors applied to items
        this.customizations = {};
    }

    // Equip an item
    equip(item) {
        const category = item.category;
        
        // If equipping a dress, remove top + bottom
        if (category === 'dresses') {
            this.equipped.tops = null;
            this.equipped.bottoms = null;
        }
        // If equipping top or bottom, remove dress
        if (category === 'tops' || category === 'bottoms') {
            this.equipped.dresses = null;
        }

        this.equipped[category] = {
            id: item.id,
            color: item.color,
            pattern: null,
            effect: null,
        };

        return this;
    }

    // Unequip an item by category
    unequip(category) {
        this.equipped[category] = null;
        return this;
    }

    // Toggle equip (equip if not equipped, unequip if equipped)
    toggleEquip(item) {
        if (this.isEquipped(item.id)) {
            this.unequip(item.category);
        } else {
            this.equip(item);
        }
        return this;
    }

    // Check if item is equipped
    isEquipped(itemId) {
        return Object.values(this.equipped).some(e => e && e.id === itemId);
    }

    // Change color of equipped item
    recolorItem(category, newColor) {
        if (this.equipped[category]) {
            this.equipped[category].color = newColor;
        }
        return this;
    }

    // Apply pattern to equipped item
    applyPattern(category, patternId) {
        if (this.equipped[category]) {
            this.equipped[category].pattern = patternId;
        }
        return this;
    }

    // Apply effect to equipped item
    applyEffect(category, effectId) {
        if (this.equipped[category]) {
            this.equipped[category].effect = effectId;
        }
        return this;
    }

    // Change expression
    setExpression(expr) {
        this.expression = expr;
        return this;
    }

    // Change skin tone
    setSkinTone(toneId) {
        this.skinTone = toneId;
        return this;
    }

    // Change hair
    setHairColor(colorId) {
        this.hairColor = colorId;
        return this;
    }

    setHairStyle(styleId) {
        this.hairStyle = styleId;
        return this;
    }

    // Render character to SVG
    render() {
        return AssetLibrary.generateCharacterSVG(
            {
                skinTone: this.skinTone,
                hairColor: this.hairColor,
                hairStyle: this.hairStyle,
                eyeStyle: this.eyeStyle,
                expression: this.expression,
            },
            this.equipped
        );
    }

    // Get save data
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            skinTone: this.skinTone,
            hairColor: this.hairColor,
            hairStyle: this.hairStyle,
            eyeStyle: this.eyeStyle,
            expression: this.expression,
            ageGroup: this.ageGroup,
            x: this.x,
            y: this.y,
            inScene: this.inScene,
            equipped: JSON.parse(JSON.stringify(this.equipped)),
        };
    }

    // Load from save data
    static fromJSON(data) {
        const char = new Character(data);
        if (data.equipped) {
            char.equipped = data.equipped;
        }
        return char;
    }
}

// Bump this whenever the character roster or save format changes
const SAVE_VERSION = 'v4-toca';

// Character Manager - handles multiple characters
class CharacterManager {
    constructor() {
        this.characters = new Map();
        this.activeCharId = null;
    }

    init() {
        // Staggered default positions by age group so characters spread naturally
        const positions = {
            adult: [
                { x: 15, y: 50 }, { x: 35, y: 48 }, { x: 58, y: 50 }, { x: 78, y: 48 },
            ],
            teen: [
                { x: 24, y: 55 }, { x: 46, y: 53 }, { x: 67, y: 55 }, { x: 86, y: 53 },
            ],
            child: [
                { x: 10, y: 62 }, { x: 32, y: 60 }, { x: 53, y: 62 }, { x: 73, y: 60 },
            ],
        };
        const counters = { adult: 0, teen: 0, child: 0 };

        AssetLibrary.characters.forEach((charData) => {
            const group = charData.ageGroup || 'adult';
            const groupPositions = positions[group] || positions.adult;
            const pos = groupPositions[counters[group]++] || { x: 50, y: 55 };

            const charWithPos = { ...charData, x: pos.x, y: pos.y, inScene: true };
            const char = new Character(charWithPos);

            // Apply default clothing defined in asset data
            if (charData.defaultEquipped) {
                Object.entries(charData.defaultEquipped).forEach(([cat, item]) => {
                    if (item) {
                        char.equipped[cat] = {
                            id: item.id,
                            color: item.color,
                            pattern: item.pattern || null,
                            effect: item.effect || null,
                        };
                    }
                });
            }

            this.characters.set(charData.id, char);
        });

        this.activeCharId = 'kira';
    }

    getActive() {
        return this.characters.get(this.activeCharId);
    }

    setActive(charId) {
        if (this.characters.has(charId)) {
            this.activeCharId = charId;
        }
        return this.getActive();
    }

    get(charId) {
        return this.characters.get(charId);
    }

    getAll() {
        return Array.from(this.characters.values());
    }

    getInScene() {
        return this.getAll().filter(c => c.inScene);
    }

    // Find nearest character to a point (for clothing snap)
    findNearest(x, y, maxDist = 25) {
        let nearest = null;
        let bestDist = Infinity;
        this.getInScene().forEach(char => {
            const dx = char.x - x;
            const dy = char.y - y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < bestDist && dist < maxDist) {
                bestDist = dist;
                nearest = char;
            }
        });
        return nearest;
    }

    // Save all characters to localStorage
    save() {
        const data = {};
        this.characters.forEach((char, id) => {
            data[id] = char.toJSON();
        });
        localStorage.setItem('kirabira_characters', JSON.stringify(data));
        localStorage.setItem('kirabira_active_char', this.activeCharId);
        localStorage.setItem('kirabira_version', SAVE_VERSION);
    }

    // Load from localStorage — only updates characters that exist in the current roster
    load() {
        try {
            // If save version doesn't match, discard old save and use fresh defaults
            const savedVersion = localStorage.getItem('kirabira_version');
            if (savedVersion !== SAVE_VERSION) {
                localStorage.removeItem('kirabira_characters');
                localStorage.removeItem('kirabira_active_char');
                localStorage.removeItem('kirabira_version');
                return;
            }

            const data = JSON.parse(localStorage.getItem('kirabira_characters'));
            const activeId = localStorage.getItem('kirabira_active_char');

            if (data) {
                Object.entries(data).forEach(([id, charData]) => {
                    if (this.characters.has(id)) {
                        this.characters.set(id, Character.fromJSON(charData));
                    }
                });
            }
            if (activeId && this.characters.has(activeId)) {
                this.activeCharId = activeId;
            }
        } catch (e) {
            console.warn('Could not load saved characters:', e);
        }
    }
}
