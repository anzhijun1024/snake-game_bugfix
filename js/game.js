// ===== 游戏核心类 =====

class Game {
    constructor() {
        this.canvas = Utils.dom.$('#gameCanvas');
        this.ctx = this.canvas.getContext('2d');

        this.state = CONFIG.states.MENU;
        this.score = 0;
        this.highScore = Utils.score.getHighScore();
        this.difficulty = 'easy';
        this.currentSpeed = CONFIG.difficulty.easy.speed;

        // 游戏对象
        this.snake = null;
        this.food = null;

        // 系统对象
        this.renderer = new Renderer(this.canvas, this.ctx);
        this.inputHandler = new InputHandler(this);
        this.ui = new UIManager(this);

        // 游戏循环
        this.lastTime = 0;
        this.accumulator = 0;
        this.animationFrameId = null;

        // 初始化
        this.initialize();
    }

    // 初始化游戏
    initialize() {
        this.renderer.initialize();
        this.inputHandler.initialize();
        this.ui.initialize();

        // 设置窗口大小改变监听
        window.addEventListener('resize', () => {
            this.renderer.resize();
            if (this.state === CONFIG.states.MENU) {
                this.renderer.render(this);
            }
        });

        Utils.debug.log('游戏已初始化');
    }

    // 开始游戏
    startGame(difficulty = 'easy') {
        this.difficulty = difficulty;
        const config = CONFIG.difficulty[difficulty];
        this.currentSpeed = config.speed;

        // 初始化游戏对象
        const startX = Math.floor(CONFIG.gridSize / 2);
        const startY = Math.floor(CONFIG.gridSize / 2);

        this.snake = new Snake(CONFIG.gridSize, startX, startY);
        this.food = new Food(CONFIG.gridSize, CONFIG.gridSize, this.snake.body);

        // 重置分数
        this.score = 0;
        this.ui.updateScore(this.score);
        this.ui.updateDifficulty(difficulty);

        // 更新状态
        this.state = CONFIG.states.PLAYING;
        this.ui.showGameScreen();

        // 开始游戏循环
        this.startGameLoop();

        Utils.debug.log(`游戏开始 - 难度: ${config.name}`);
    }

    // 开始游戏循环
    startGameLoop() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }

        this.lastTime = performance.now();
        this.accumulator = 0;

        this.gameLoop(this.lastTime);
    }

    // 游戏主循环
    gameLoop(currentTime) {
        if (this.state !== CONFIG.states.PLAYING) return;

        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        this.accumulator += deltaTime;

        // 固定时间步长更新
        while (this.accumulator >= this.currentSpeed) {
            this.update();
            this.accumulator -= this.currentSpeed;
        }

        // 渲染
        this.renderer.render(this);

        // 继续循环
        this.animationFrameId = requestAnimationFrame(time => {
            this.gameLoop(time);
        });
    }

    // 更新游戏状态
    update() {
        // 更新蛇的位置
        this.snake.update();

        // 更新食物动画
        this.food.updateAnimation(this.currentSpeed);

        // 碰撞检测
        const collisions = Collision.checkCollisions(
            this.snake,
            this.food,
            CONFIG.gridSize,
            CONFIG.gridSize
        );

        // 先检查食物碰撞（食物优先处理）
        if (collisions.food) {
            this.handleFoodCollision();
        }

        // 处理致命碰撞（墙壁或自身碰撞）
        if (collisions.any()) {
            this.handleCollision(collisions);
        }
    }

    // 处理碰撞
    handleCollision() {
        // 创建碰撞效果
        const headX = this.snake.head.x * this.renderer.cellSize + this.renderer.cellSize / 2;
        const headY = this.snake.head.y * this.renderer.cellSize + this.renderer.cellSize / 2;
        this.renderer.addExplosion(headX, headY, CONFIG.colors.collision);

        // 游戏结束
        this.gameOver();
    }

    // 处理食物碰撞
    handleFoodCollision() {
        // 蛇生长
        this.snake.grow();

        // 计算分数
        const multiplier = CONFIG.difficulty[this.difficulty].scoreMultiplier;
        this.score += 10 * multiplier;
        this.ui.updateScore(this.score);

        // 创建粒子效果
        const foodX =
            this.food.getPosition().x * this.renderer.cellSize + this.renderer.cellSize / 2;
        const foodY =
            this.food.getPosition().y * this.renderer.cellSize + this.renderer.cellSize / 2;
        this.renderer.addExplosion(foodX, foodY, CONFIG.colors.food, 15);

        // 重新定位食物
        this.food.relocate(this.snake.body);

        Utils.debug.log(`吃到食物！分数: ${this.score}`);
    }

    // 游戏结束
    gameOver() {
        this.state = CONFIG.states.GAMEOVER;

        // 停止游戏循环
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }

        // 检查是否破纪录
        const isNewRecord = Utils.score.saveHighScore(this.score);
        this.highScore = Utils.score.getHighScore();

        // 更新最高分显示
        this.ui.updateHighScore(this.highScore);

        // 显示游戏结束界面
        this.ui.showGameOver(this.score, this.highScore, isNewRecord);

        Utils.debug.log(`游戏结束！分数: ${this.score}, 最高分: ${this.highScore}`);
    }

    // 切换暂停状态
    togglePause() {
        if (this.state === CONFIG.states.PLAYING) {
            this.state = CONFIG.states.PAUSED;
            this.ui.showPauseScreen();

            // 停止游戏循环
            if (this.animationFrameId) {
                cancelAnimationFrame(this.animationFrameId);
                this.animationFrameId = null;
            }

            Utils.debug.log('游戏暂停');
        } else if (this.state === CONFIG.states.PAUSED) {
            this.state = CONFIG.states.PLAYING;
            this.ui.showGameScreen();

            // 重新开始游戏循环
            this.startGameLoop();

            Utils.debug.log('游戏继续');
        }
    }

    // 重新开始游戏
    restartGame() {
        this.startGame(this.difficulty);
    }

    // 返回主菜单
    returnToMenu() {
        // 停止游戏循环
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }

        // 重置状态
        this.state = CONFIG.states.MENU;

        // 清理游戏对象
        this.snake = null;
        this.food = null;

        // 显示开始界面
        this.ui.showStartScreen();

        // 渲染初始画面
        this.renderer.clear();
        this.renderer.drawGrid();

        Utils.debug.log('返回主菜单');
    }

    // 获取游戏状态
    getState() {
        return this.state;
    }

    // 清理资源
    cleanup() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }

        this.inputHandler.cleanup();

        Utils.debug.log('游戏资源已清理');
    }
}

// ===== 游戏入口 =====

// 等待 DOM 加载完成
document.addEventListener('DOMContentLoaded', () => {
    // 创建游戏实例
    const game = new Game();

    // 将游戏实例暴露到全局（方便调试）
    window.game = game;

    Utils.debug.log('贪吃蛇游戏已加载');

    // 显示开始界面
    game.ui.showStartScreen();
});

// 导出游戏类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Game;
}
