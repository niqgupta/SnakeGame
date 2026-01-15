export class Food {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.position = { x: 5, y: 5 }; // Initial position
    }

    spawn(cols, rows, snakeSegments) {
        let valid = false;
        while (!valid) {
            this.position = {
                x: Math.floor(Math.random() * cols),
                y: Math.floor(Math.random() * rows)
            };

            // Check if food spawns on snake
            valid = !snakeSegments.some(segment => segment.x === this.position.x && segment.y === this.position.y);
        }
    }

    draw(ctx) {
        ctx.fillStyle = '#ff0044'; // Reddish pink
        // Draw as a circle for some style
        const cx = this.position.x * this.gridSize + this.gridSize / 2;
        const cy = this.position.y * this.gridSize + this.gridSize / 2;
        const r = this.gridSize / 2 - 2;

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, 2 * Math.PI);
        ctx.fill();

        // Add a glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff0044';
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}
