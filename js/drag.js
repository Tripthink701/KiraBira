/* ============================================
   KIRA BIRA - Drag & Drop System
   Touch + Mouse support for dressing characters
   ============================================ */

class DragSystem {
    constructor(gameArea) {
        this.gameArea = gameArea;
        this.isDragging = false;
        this.dragElement = null;
        this.dragData = null;
        this.startX = 0;
        this.startY = 0;
        this.offsetX = 0;
        this.offsetY = 0;
        this.onDrop = null; // Callback: (itemData, dropTarget) => void

        this._boundPointerDown = this._onPointerDown.bind(this);
        this._boundPointerMove = this._onPointerMove.bind(this);
        this._boundPointerUp = this._onPointerUp.bind(this);
    }

    init() {
        // Use pointer events for unified touch/mouse
        document.addEventListener('pointermove', this._boundPointerMove, { passive: false });
        document.addEventListener('pointerup', this._boundPointerUp);
        document.addEventListener('pointercancel', this._boundPointerUp);
    }

    destroy() {
        document.removeEventListener('pointermove', this._boundPointerMove);
        document.removeEventListener('pointerup', this._boundPointerUp);
        document.removeEventListener('pointercancel', this._boundPointerUp);
    }

    // Make an element draggable
    makeDraggable(element, itemData) {
        element.dataset.draggable = 'true';
        element.style.touchAction = 'none';
        element.addEventListener('pointerdown', (e) => {
            this._startDrag(e, element, itemData);
        });
    }

    _startDrag(e, element, itemData) {
        e.preventDefault();

        // Create a ghost element for dragging
        const ghost = element.cloneNode(true);
        ghost.classList.add('dragging');
        ghost.style.position = 'fixed';
        ghost.style.width = '80px';
        ghost.style.height = '80px';
        ghost.style.pointerEvents = 'none';
        ghost.style.zIndex = '1000';
        ghost.style.transition = 'none';

        const rect = element.getBoundingClientRect();
        this.offsetX = e.clientX - rect.left;
        this.offsetY = e.clientY - rect.top;

        ghost.style.left = (e.clientX - 40) + 'px';
        ghost.style.top = (e.clientY - 40) + 'px';

        document.body.appendChild(ghost);

        this.isDragging = true;
        this.dragElement = ghost;
        this.dragData = itemData;
        this.startX = e.clientX;
        this.startY = e.clientY;

        // Haptic feedback on supported devices
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    }

    _onPointerDown(e) {
        // Handled in makeDraggable
    }

    _onPointerMove(e) {
        if (!this.isDragging || !this.dragElement) return;
        e.preventDefault();

        this.dragElement.style.left = (e.clientX - 40) + 'px';
        this.dragElement.style.top = (e.clientY - 40) + 'px';

        // Check for drop target (character area)
        const charContainer = document.getElementById('character-container');
        if (charContainer) {
            const charRect = charContainer.getBoundingClientRect();
            if (this._isOver(e.clientX, e.clientY, charRect)) {
                charContainer.classList.add('drop-target');
            } else {
                charContainer.classList.remove('drop-target');
            }
        }
    }

    _onPointerUp(e) {
        if (!this.isDragging) return;

        const charContainer = document.getElementById('character-container');
        
        if (charContainer) {
            const charRect = charContainer.getBoundingClientRect();
            const dropX = e.clientX || this.startX;
            const dropY = e.clientY || this.startY;

            if (this._isOver(dropX, dropY, charRect)) {
                // Dropped on character!
                if (this.onDrop) {
                    this.onDrop(this.dragData, 'character');
                }
                // Success animation
                this._animateSuccess(this.dragElement);
            } else {
                // Dropped elsewhere - animate back
                this._animateCancel(this.dragElement);
            }

            charContainer.classList.remove('drop-target');
        }

        this.isDragging = false;
        this.dragData = null;
    }

    _isOver(x, y, rect) {
        return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    }

    _animateSuccess(el) {
        el.style.transition = 'all 0.3s ease';
        el.style.transform = 'scale(0.5)';
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 300);
    }

    _animateCancel(el) {
        el.style.transition = 'all 0.3s ease';
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 300);
    }
}
