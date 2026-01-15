export class Input {
    constructor() {
        this.direction = { x: 0, y: 0 };
        this.lastDirection = { x: 0, y: 0 };
        this.touchStartX = 0;
        this.touchStartY = 0;

        window.addEventListener('keydown', (e) => this.handleKeyDown(e));
        window.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
        window.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
    }

    getDirection() {
        return this.direction;
    }

    handleKeyDown(e) {
        switch (e.key) {
            case 'ArrowUp':
                if (this.lastDirection.y !== 0) break;
                this.direction = { x: 0, y: -1 };
                break;
            case 'ArrowDown':
                if (this.lastDirection.y !== 0) break;
                this.direction = { x: 0, y: 1 };
                break;
            case 'ArrowLeft':
                if (this.lastDirection.x !== 0) break;
                this.direction = { x: -1, y: 0 };
                break;
            case 'ArrowRight':
                if (this.lastDirection.x !== 0) break;
                this.direction = { x: 1, y: 0 };
                break;
        }
    }

    handleTouchStart(e) {
        e.preventDefault(); // Prevent scrolling
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
    }

    handleTouchMove(e) {
        e.preventDefault();
        if (!this.touchStartX || !this.touchStartY) return;

        const touchEndX = e.touches[0].clientX;
        const touchEndY = e.touches[0].clientY;

        const dx = touchEndX - this.touchStartX;
        const dy = touchEndY - this.touchStartY;

        if (Math.abs(dx) > Math.abs(dy)) {
            // Horizontal swipe
            if (Math.abs(dx) > 10) { // Threshold
                if (dx > 0) { // Right
                    if (this.lastDirection.x === 0) this.direction = { x: 1, y: 0 };
                } else { // Left
                    if (this.lastDirection.x === 0) this.direction = { x: -1, y: 0 };
                }
                // Reset to avoid continuous triggering on one swipe? 
                // Better to keep tracking but maybe reset start point if we want continuous control.
                // For snake, one swipe = one turn usually. 
                // We'll reset start to end to allow "turning corners" without lifting finger if needed, 
                // or just let the user swipe again.
                // Let's reset start so they have to swipe distinctly or continue swiping.
                this.touchStartX = touchEndX;
                this.touchStartY = touchEndY;
            }
        } else {
            // Vertical swipe
            if (Math.abs(dy) > 10) {
                if (dy > 0) { // Down
                    if (this.lastDirection.y === 0) this.direction = { x: 0, y: 1 };
                } else { // Up
                    if (this.lastDirection.y === 0) this.direction = { x: 0, y: -1 };
                }
                this.touchStartX = touchEndX;
                this.touchStartY = touchEndY;
            }
        }
    }

    setLastDirection(dir) {
        this.lastDirection = dir;
    }
}
