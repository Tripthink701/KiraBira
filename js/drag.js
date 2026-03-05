/* ============================================
   KIRA BIRA - Advanced Drag & Drop System
   3 modes: move characters, dress characters,
   move scene objects. Touch + Mouse via pointer events.
   ============================================ */

class DragSystem {
    constructor(gameArea) {
        this.gameArea = gameArea;
        this.isDragging = false;
        this.dragMode = null; // 'move-char' | 'dress' | 'move-object'
        this.dragElement = null;
        this.dragData = null;
        this.dragCharId = null;
        this.startX = 0;
        this.startY = 0;
        this.offsetX = 0;
        this.offsetY = 0;
        this.highlightedChar = null;

        // Callbacks
        this.onClothingDrop = null;   // (itemData, charId) => void
        this.onCharacterMoved = null; // (charId, x, y) => void
        this.onCharacterTap = null;   // (charId) => void

        this._boundPointerMove = this._onPointerMove.bind(this);
        this._boundPointerUp = this._onPointerUp.bind(this);
    }

    init() {
        document.addEventListener('pointermove', this._boundPointerMove, { passive: false });
        document.addEventListener('pointerup', this._boundPointerUp);
        document.addEventListener('pointercancel', this._boundPointerUp);
    }

    destroy() {
        document.removeEventListener('pointermove', this._boundPointerMove);
        document.removeEventListener('pointerup', this._boundPointerUp);
        document.removeEventListener('pointercancel', this._boundPointerUp);
    }

    // Make a wardrobe item draggable (dress mode)
    makeDraggable(element, itemData) {
        element.style.touchAction = 'none';
        element.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            this._startClothingDrag(e, element, itemData);
        });
    }

    // Make a character element in the scene movable
    makeCharacterMovable(charElement, charId) {
        charElement.style.touchAction = 'none';
        let moved = false;

        charElement.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            moved = false;

            const rect = charElement.getBoundingClientRect();
            this.offsetX = e.clientX - rect.left;
            this.offsetY = e.clientY - rect.top;
            this.startX = e.clientX;
            this.startY = e.clientY;

            this.isDragging = true;
            this.dragMode = 'move-char';
            this.dragElement = charElement;
            this.dragCharId = charId;

            charElement.classList.add('dragging-char');
            charElement.setPointerCapture(e.pointerId);

            if (navigator.vibrate) navigator.vibrate(10);
        });

        charElement.addEventListener('pointermove', (e) => {
            if (this.dragMode !== 'move-char' || this.dragCharId !== charId) return;
            e.preventDefault();

            const dx = e.clientX - this.startX;
            const dy = e.clientY - this.startY;
            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;

            if (!moved) return;

            const gameRect = this.gameArea.getBoundingClientRect();
            // Convert to percentage position
            const pctX = ((e.clientX - this.offsetX + charElement.offsetWidth / 2 - gameRect.left) / gameRect.width) * 100;
            const pctY = ((e.clientY - this.offsetY + charElement.offsetHeight / 2 - gameRect.top) / gameRect.height) * 100;

            // Clamp within game area
            const clampedX = Math.max(5, Math.min(95, pctX));
            const clampedY = Math.max(15, Math.min(90, pctY));

            charElement.style.left = clampedX + '%';
            charElement.style.top = clampedY + '%';
        });

        charElement.addEventListener('pointerup', (e) => {
            if (this.dragMode !== 'move-char' || this.dragCharId !== charId) return;

            charElement.classList.remove('dragging-char');
            charElement.releasePointerCapture(e.pointerId);

            if (moved) {
                // Get final position
                const gameRect = this.gameArea.getBoundingClientRect();
                const pctX = parseFloat(charElement.style.left);
                const pctY = parseFloat(charElement.style.top);
                if (this.onCharacterMoved) {
                    this.onCharacterMoved(charId, pctX, pctY);
                }
            } else {
                // It was a tap, not a drag
                if (this.onCharacterTap) {
                    this.onCharacterTap(charId);
                }
            }

            this.isDragging = false;
            this.dragMode = null;
            this.dragElement = null;
            this.dragCharId = null;
        });
    }

    // Start dragging clothing from wardrobe
    _startClothingDrag(e, element, itemData) {
        e.preventDefault();

        const ghost = element.cloneNode(true);
        ghost.classList.add('dragging');
        ghost.style.position = 'fixed';
        ghost.style.width = '70px';
        ghost.style.height = '70px';
        ghost.style.pointerEvents = 'none';
        ghost.style.zIndex = '1000';
        ghost.style.transition = 'none';
        ghost.style.borderRadius = '12px';

        ghost.style.left = (e.clientX - 35) + 'px';
        ghost.style.top = (e.clientY - 35) + 'px';
        document.body.appendChild(ghost);

        this.isDragging = true;
        this.dragMode = 'dress';
        this.dragElement = ghost;
        this.dragData = itemData;
        this.startX = e.clientX;
        this.startY = e.clientY;

        if (navigator.vibrate) navigator.vibrate(10);
    }

    _onPointerMove(e) {
        if (!this.isDragging) return;

        if (this.dragMode === 'dress') {
            e.preventDefault();
            this.dragElement.style.left = (e.clientX - 35) + 'px';
            this.dragElement.style.top = (e.clientY - 35) + 'px';

            // Highlight nearest character
            this._updateDropHighlight(e.clientX, e.clientY);
        }
    }

    _onPointerUp(e) {
        if (!this.isDragging) return;

        if (this.dragMode === 'dress') {
            const dropX = e.clientX || this.startX;
            const dropY = e.clientY || this.startY;

            // Find which character we're over
            const targetChar = this._findCharacterAtPoint(dropX, dropY);
            if (targetChar && this.onClothingDrop) {
                this.onClothingDrop(this.dragData, targetChar);
                this._animateSuccess(this.dragElement);
            } else {
                this._animateCancel(this.dragElement);
            }

            this._clearDropHighlight();
            this.isDragging = false;
            this.dragMode = null;
            this.dragElement = null;
            this.dragData = null;
        }
    }

    // Find which scene-character element the pointer is over
    _findCharacterAtPoint(x, y) {
        const charEls = document.querySelectorAll('.scene-character');
        for (const el of charEls) {
            const rect = el.getBoundingClientRect();
            // Use a slightly enlarged hit area for easier dropping
            const padding = 20;
            if (x >= rect.left - padding && x <= rect.right + padding &&
                y >= rect.top - padding && y <= rect.bottom + padding) {
                return el.dataset.charId;
            }
        }
        return null;
    }

    _updateDropHighlight(x, y) {
        const targetId = this._findCharacterAtPoint(x, y);
        
        // Clear old highlight
        if (this.highlightedChar && this.highlightedChar !== targetId) {
            const oldEl = document.querySelector(`.scene-character[data-char-id="${this.highlightedChar}"]`);
            if (oldEl) oldEl.classList.remove('drop-highlight');
        }

        // Add new highlight
        if (targetId) {
            const el = document.querySelector(`.scene-character[data-char-id="${targetId}"]`);
            if (el) el.classList.add('drop-highlight');
        }

        this.highlightedChar = targetId;
    }

    _clearDropHighlight() {
        document.querySelectorAll('.scene-character.drop-highlight').forEach(el => {
            el.classList.remove('drop-highlight');
        });
        this.highlightedChar = null;
    }

    _animateSuccess(el) {
        el.style.transition = 'all 0.3s ease';
        el.style.transform = 'scale(0.3)';
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 300);
    }

    _animateCancel(el) {
        el.style.transition = 'all 0.3s ease';
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 300);
    }
}
