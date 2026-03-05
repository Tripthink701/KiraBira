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

// Character Manager - handles multiple characters
class CharacterManager {
    constructor() {
        this.characters = new Map();
        this.activeCharId = null;
    }

    init() {
        // Create default characters with spread-out positions
        const defaultPositions = [
            { x: 35, y: 55 },
            { x: 60, y: 55 },
            { x: 20, y: 60 },
            { x: 78, y: 58 },
        ];
        AssetLibrary.characters.forEach((charData, i) => {
            const pos = defaultPositions[i] || { x: 30 + i * 20, y: 55 };
            const charWithPos = { ...charData, x: pos.x, y: pos.y, inScene: true };
            this.characters.set(charData.id, new Character(charWithPos));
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
    }

    // Load from localStorage
    load() {
        try {
            const data = JSON.parse(localStorage.getItem('kirabira_characters'));
            const activeId = localStorage.getItem('kirabira_active_char');
            
            if (data) {
                Object.entries(data).forEach(([id, charData]) => {
                    this.characters.set(id, Character.fromJSON(charData));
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
