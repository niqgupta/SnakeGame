import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { Input } from './Input.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        this.gridSize = 20;
        this.cols = Math.floor(this.width / this.gridSize);
        this.rows = Math.floor(this.height / this.gridSize);

        this.snake = new Snake(this.gridSize);
        this.food = new Food(this.gridSize);
        this.input = new Input();

        this.food.spawn(this.cols, this.rows, this.snake.segments);

        this.lastTime = 0;
        this.moveInterval = 100; // ms per move
        this.moveTimer = 0;
        this.gameOver = false;

        // UI Elements
        this.scoreElement = document.createElement('div');
        this.scoreElement.className = 'score';
        this.scoreElement.id = 'ui';
        this.scoreElement.innerText = 'Score: 0';
        document.body.appendChild(this.scoreElement);

        this.gameOverElement = document.createElement('div');
        this.gameOverElement.className = 'game-over';
        this.gameOverElement.innerHTML = '<h1>GAME OVER</h1><button id="restart">Restart</button>';
        document.body.appendChild(this.gameOverElement);

        document.getElementById('restart').addEventListener('click', () => this.restart());

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.cols = Math.floor(this.width / this.gridSize);
        this.rows = Math.floor(this.height / this.gridSize);
    }

    restart() {
        this.snake.reset();
        this.food.spawn(this.cols, this.rows, this.snake.segments);
        this.gameOver = false;
        this.gameOverElement.style.display = 'none';
        this.input.direction = { x: 0, y: 0 }; // Pause at start
        this.input.lastDirection = { x: 0, y: 0 };
        this.scoreElement.innerText = 'Score: 0';
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    start() {
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    loop(timestamp) {
        if (this.gameOver) return;

        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.moveTimer += deltaTime;

        if (this.moveTimer > this.moveInterval) {
            this.moveTimer = 0;
            this.update();
        }

        this.draw();
        requestAnimationFrame((t) => this.loop(t));
    }

    update() {
        const direction = this.input.getDirection();

        // Don't move if no direction set (start of game)
        if (direction.x === 0 && direction.y === 0) return;

        this.snake.update(direction);
        this.input.setLastDirection(direction);

        if (this.snake.checkCollision(this.cols, this.rows)) {
            this.gameOver = true;
            this.gameOverElement.style.display = 'block';
            return;
        }

        const head = this.snake.getHead();
        if (head.x === this.food.position.x && head.y === this.food.position.y) {
            this.snake.grow();
            this.food.spawn(this.cols, this.rows, this.snake.segments);
            this.scoreElement.innerText = 'Score: ' + (this.snake.segments.length - 3);
        }
    }

    draw() {
        // Clear background
        this.ctx.fillStyle = '#111';
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Draw Grid (Optional, maybe faint)
        /*
        this.ctx.strokeStyle = '#222';
        for (let c = 0; c < this.cols; c++) {
          this.ctx.beginPath();
          this.ctx.moveTo(c * this.gridSize, 0);
          this.ctx.lineTo(c * this.gridSize, this.height);
          this.ctx.stroke();
        }
        for (let r = 0; r < this.rows; r++) {
          this.ctx.beginPath();
          this.ctx.moveTo(0, r * this.gridSize);
          this.ctx.lineTo(this.width, r * this.gridSize);
          this.ctx.stroke();
        }
        */

        this.food.draw(this.ctx);
        this.snake.draw(this.ctx);
    }
}
