class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Game state
        this.gridSize = 20;
        this.tileCount = this.canvas.width / this.gridSize;
        this.snake = [];
        this.food = {};
        this.direction = 'right';
        this.nextDirection = 'right';
        this.score = 0;
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        this.gameSpeed = 150;
        this.gameRunning = false;
        this.gameLoop = null;
        
        // Elements
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('high-score');
        this.startBtn = document.getElementById('start-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.resetBtn = document.getElementById('reset-btn');
        
        this.themeToggle = document.getElementById('theme-toggle');
        
        this.initializeGame();
        this.setupEventListeners();
        this.setupTheme();
    }
    
    initializeGame() {
        // Initial snake position
        this.snake = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        
        this.generateFood();
        this.direction = 'right';
        this.nextDirection = 'right';
        this.score = 0;
        this.updateScore();
        
        this.draw();
    }
    
    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowUp':
                    if (this.direction !== 'down') this.nextDirection = 'up';
                    break;
                case 'ArrowDown':
                    if (this.direction !== 'up') this.nextDirection = 'down';
                    break;
                case 'ArrowLeft':
                    if (this.direction !== 'right') this.nextDirection = 'left';
                    break;
                case 'ArrowRight':
                    if (this.direction !== 'left') this.nextDirection = 'right';
                    break;
                case ' ':
                    if (this.gameRunning) this.togglePause();
                    else this.startGame();
                    break;
            }
        });
        
        // Mobile controls
        document.getElementById('up-btn').addEventListener('click', () => {
            if (this.direction !== 'down') this.nextDirection = 'up';
        });
        
        document.getElementById('down-btn').addEventListener('click', () => {
            if (this.direction !== 'up') this.nextDirection = 'down';
        });
        
        document.getElementById('left-btn').addEventListener('click', () => {
            if (this.direction !== 'right') this.nextDirection = 'left';
        });
        
        document.getElementById('right-btn').addEventListener('click', () => {
            if (this.direction !== 'left') this.nextDirection = 'right';
        });
        
        // Game buttons
        this.startBtn.addEventListener('click', () => this.startGame());
        this.pauseBtn.addEventListener('click', () => this.togglePause());
        this.resetBtn.addEventListener('click', () => this.resetGame());
    }
    
    startGame() {
        if (!this.gameRunning) {
            this.gameRunning = true;
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            
            this.gameLoop = setInterval(() => this.update(), this.gameSpeed);
        }
    }
    
    togglePause() {
        if (this.gameRunning) {
            clearInterval(this.gameLoop);
            this.gameRunning = false;
            this.pauseBtn.textContent = 'Reprendre';
        } else {
            this.gameRunning = true;
            this.gameLoop = setInterval(() => this.update(), this.gameSpeed);
            this.pauseBtn.textContent = 'Pause';
        }
    }
    
    resetGame() {
        clearInterval(this.gameLoop);
        this.gameRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.pauseBtn.textContent = 'Pause';
        
        this.initializeGame();
    }
    
    update() {
        this.direction = this.nextDirection;
        
        // Move snake head
        const head = { ...this.snake[0] };
        
        switch(this.direction) {
            case 'up': head.y--; break;
            case 'down': head.y++; break;
            case 'left': head.x--; break;
            case 'right': head.x++; break;
        }
        
        // Check wall collision
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.gameOver();
            return;
        }
        
        // Check self collision
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.gameOver();
            return;
        }
        
        // Add new head
        this.snake.unshift(head);
        
        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.updateScore();
            this.generateFood();
            
            // Play eat sound
            if (window.gameAudio) {
                window.gameAudio.play('eat');
            }
            
            // Increase speed every 50 points
            if (this.score % 50 === 0) {
                this.gameSpeed = Math.max(50, this.gameSpeed - 10);
                clearInterval(this.gameLoop);
                this.gameLoop = setInterval(() => this.update(), this.gameSpeed);
                
                // Play level up sound
                if (window.gameAudio) {
                    window.gameAudio.play('levelUp');
                }
            }
        } else {
            // Remove tail if no food eaten
            this.snake.pop();
            
            // Play move sound
            if (window.gameAudio && this.gameRunning) {
                window.gameAudio.play('move');
            }
        }
        
        this.draw();
    }
    
    generateFood() {
        let newFood;
        do {
            newFood = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        } while (this.snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        
        this.food = newFood;
    }
    
    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#f8f9fa';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw grid
        this.ctx.strokeStyle = '#e2e8f0';
        this.ctx.lineWidth = 0.5;
        
        for (let i = 0; i < this.tileCount; i++) {
            for (let j = 0; j < this.tileCount; j++) {
                this.ctx.strokeRect(i * this.gridSize, j * this.gridSize, this.gridSize, this.gridSize);
            }
        }
        
        // Draw snake
        this.snake.forEach((segment, index) => {
            this.ctx.fillStyle = index === 0 ? '#48bb78' : '#38a169'; // Head green, body darker green
            this.ctx.fillRect(segment.x * this.gridSize, segment.y * this.gridSize, this.gridSize, this.gridSize);
            
            // Add eyes to head
            if (index === 0) {
                this.ctx.fillStyle = 'white';
                
                // Eye positions based on direction
                const eyeSize = this.gridSize / 5;
                const offset = this.gridSize / 4;
                
                if (this.direction === 'right') {
                    this.ctx.fillRect(segment.x * this.gridSize + this.gridSize - offset, segment.y * this.gridSize + offset, eyeSize, eyeSize);
                    this.ctx.fillRect(segment.x * this.gridSize + this.gridSize - offset, segment.y * this.gridSize + this.gridSize - offset - eyeSize, eyeSize, eyeSize);
                } else if (this.direction === 'left') {
                    this.ctx.fillRect(segment.x * this.gridSize + offset - eyeSize, segment.y * this.gridSize + offset, eyeSize, eyeSize);
                    this.ctx.fillRect(segment.x * this.gridSize + offset - eyeSize, segment.y * this.gridSize + this.gridSize - offset - eyeSize, eyeSize, eyeSize);
                } else if (this.direction === 'up') {
                    this.ctx.fillRect(segment.x * this.gridSize + offset, segment.y * this.gridSize + offset - eyeSize, eyeSize, eyeSize);
                    this.ctx.fillRect(segment.x * this.gridSize + this.gridSize - offset - eyeSize, segment.y * this.gridSize + offset - eyeSize, eyeSize, eyeSize);
                } else if (this.direction === 'down') {
                    this.ctx.fillRect(segment.x * this.gridSize + offset, segment.y * this.gridSize + this.gridSize - offset, eyeSize, eyeSize);
                    this.ctx.fillRect(segment.x * this.gridSize + this.gridSize - offset - eyeSize, segment.y * this.gridSize + this.gridSize - offset, eyeSize, eyeSize);
                }
            }
        });
        
        // Draw food
        this.ctx.fillStyle = '#e53e3e';
        this.ctx.beginPath();
        this.ctx.arc(
            this.food.x * this.gridSize + this.gridSize / 2,
            this.food.y * this.gridSize + this.gridSize / 2,
            this.gridSize / 2 - 2,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
    }
    
    setupTheme() {
        // Load saved theme or use system preference
        const savedTheme = localStorage.getItem('snakeTheme') || 'system';
        this.setTheme(savedTheme);
        
        this.themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
            this.setTheme(nextTheme);
        });
    }
    
    setTheme(theme) {
        if (theme === 'system') {
            document.documentElement.removeAttribute('data-theme');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
        }
        localStorage.setItem('snakeTheme', theme);
    }

    updateScore() {
        this.scoreElement.textContent = this.score;
        this.highScoreElement.textContent = this.highScore;

        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('snakeHighScore', this.highScore);
            this.highScoreElement.textContent = this.highScore;
        }
    }
    
    gameOver() {
        clearInterval(this.gameLoop);
        this.gameRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        
        // Play game over sound
        if (window.gameAudio) {
            window.gameAudio.play('gameOver');
        }
        
        if (window.snakeLeaderboard && this.score > 0) {
            window.snakeLeaderboard.submit(this.score, 'Kram');
        }

        alert(`Game Over! Votre score: ${this.score}`);
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
});