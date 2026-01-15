export class Snake {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.reset();
    }

    reset() {
        this.segments = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        this.growPending = 0;
    }

    update(direction) {
        const head = this.segments[0];
        const newHead = {
            x: head.x + direction.x,
            y: head.y + direction.y
        };

        this.segments.unshift(newHead);

        if (this.growPending > 0) {
            this.growPending--;
        } else {
            this.segments.pop();
        }
    }

    checkCollision(cols, rows) {
        const head = this.segments[0];

        // Wall collision
        if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows) {
            return true;
        }

        // Self collision
        for (let i = 1; i < this.segments.length; i++) {
            if (head.x === this.segments[i].x && head.y === this.segments[i].y) {
                return true;
            }
        }

        return false;
    }

    grow() {
        this.growPending++;
    }

    draw(ctx) {
        ctx.fillStyle = '#00ffcc'; // Neon Cyan
        ctx.shadowBlur = 5;
        ctx.shadowColor = '#00ffcc';

        this.segments.forEach((segment, index) => {
            // Head is slightly different color or brightness? Maybe just same for now.
            if (index === 0) {
                ctx.fillStyle = '#ffffff';
            } else {
                ctx.fillStyle = '#00ffcc';
            }

            const x = segment.x * this.gridSize;
            const y = segment.y * this.gridSize;
            const size = this.gridSize - 2; // Slight gap

            ctx.fillRect(x + 1, y + 1, size, size);
        });

        ctx.shadowBlur = 0;
    }

    getHead() {
        return this.segments[0];
    }
}
