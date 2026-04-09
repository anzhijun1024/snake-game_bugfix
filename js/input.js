// ===== 输入处理系统 =====

class InputHandler {
    constructor(game) {
        this.game = game;
        this.keys = {};
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchEndX = 0;
        this.touchEndY = 0;
        this.isInitialized = false;
    }

    // 初始化输入监听
    initialize() {
        if (this.isInitialized) return;

        this.setupKeyboardListeners();
        this.setupTouchListeners();
        this.setupButtonListeners();

        this.isInitialized = true;
        Utils.debug.log('输入处理器已初始化');
    }

    // 设置键盘监听
    setupKeyboardListeners() {
        document.addEventListener('keydown', (e) => {
            this.handleKeyDown(e);
        });

        document.addEventListener('keyup', (e) => {
            this.handleKeyUp(e);
        });
    }

    // 设置触摸监听
    setupTouchListeners() {
        const canvas = this.game.canvas;

        canvas.addEventListener('touchstart', (e) => {
            this.handleTouchStart(e);
        }, { passive: true });

        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault(); // 防止滚动
        }, { passive: false });

        canvas.addEventListener('touchend', (e) => {
            this.handleTouchEnd(e);
        }, { passive: true });
    }

    // 设置按钮监听
    setupButtonListeners() {
        // 难度选择按钮
        const difficultyBtns = Utils.dom.$$('.difficulty-btn');
        difficultyBtns.forEach(btn => {
            Utils.dom.on(btn, 'click', () => {
                const difficulty = btn.dataset.difficulty;
                this.game.startGame(difficulty);
            });
        });

        // 游戏控制按钮
        const pauseBtn = Utils.dom.$('#pauseBtn');
        const menuBtn = Utils.dom.$('#menuBtn');

        if (pauseBtn) {
            Utils.dom.on(pauseBtn, 'click', () => {
                this.game.togglePause();
            });
        }

        if (menuBtn) {
            Utils.dom.on(menuBtn, 'click', () => {
                this.game.returnToMenu();
            });
        }

        // 暂停界面按钮
        const resumeBtn = Utils.dom.$('#resumeBtn');
        const restartFromPauseBtn = Utils.dom.$('#restartFromPauseBtn');
        const menuFromPauseBtn = Utils.dom.$('#menuFromPauseBtn');

        if (resumeBtn) {
            Utils.dom.on(resumeBtn, 'click', () => {
                this.game.togglePause();
            });
        }

        if (restartFromPauseBtn) {
            Utils.dom.on(restartFromPauseBtn, 'click', () => {
                this.game.restartGame();
            });
        }

        if (menuFromPauseBtn) {
            Utils.dom.on(menuFromPauseBtn, 'click', () => {
                this.game.returnToMenu();
            });
        }

        // 游戏结束界面按钮
        const playAgainBtn = Utils.dom.$('#playAgainBtn');
        const backToMenuBtn = Utils.dom.$('#backToMenuBtn');

        if (playAgainBtn) {
            Utils.dom.on(playAgainBtn, 'click', () => {
                this.game.restartGame();
            });
        }

        if (backToMenuBtn) {
            Utils.dom.on(backToMenuBtn, 'click', () => {
                this.game.returnToMenu();
            });
        }

        // 移动端控制按钮
        const mobileBtns = Utils.dom.$$('.mobile-control-btn');
        mobileBtns.forEach(btn => {
            Utils.dom.on(btn, 'touchstart', (e) => {
                e.preventDefault();
                const direction = btn.dataset.direction;
                this.handleMobileControl(direction);
            }, { passive: false });
        });
    }

    // 处理键盘按下
    handleKeyDown(e) {
        const key = e.key;

        // 防止方向键和空格键滚动页面
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) {
            e.preventDefault();
        }

        // 获取映射的动作
        const action = CONFIG.keyMap[key];
        if (!action) return;

        // 处理功能键
        if (action === 'PAUSE') {
            this.game.togglePause();
            return;
        }

        if (action === 'MENU') {
            this.game.returnToMenu();
            return;
        }

        // 处理方向键
        if (this.game.state === CONFIG.states.PLAYING) {
            const direction = CONFIG.directions[action];
            if (direction) {
                this.game.snake.changeDirection(direction);
            }
        }
    }

    // 处理键盘抬起
    handleKeyUp(e) {
        // 可以在这里添加键盘抬起的逻辑
    }

    // 处理触摸开始
    handleTouchStart(e) {
        const touch = e.touches[0];
        this.touchStartX = touch.clientX;
        this.touchStartY = touch.clientY;
    }

    // 处理触摸结束
    handleTouchEnd(e) {
        const touch = e.changedTouches[0];
        this.touchEndX = touch.clientX;
        this.touchEndY = touch.clientY;

        this.handleSwipe();
    }

    // 处理滑动手势
    handleSwipe() {
        if (this.game.state !== CONFIG.states.PLAYING) return;

        const deltaX = this.touchEndX - this.touchStartX;
        const deltaY = this.touchEndY - this.touchStartY;

        // 检查滑动距离是否超过阈值
        if (Math.abs(deltaX) < CONFIG.touchThreshold &&
            Math.abs(deltaY) < CONFIG.touchThreshold) {
            return;
        }

        // 判断主要滑动方向
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            // 水平滑动
            if (deltaX > 0) {
                this.game.snake.changeDirection(CONFIG.directions.RIGHT);
            } else {
                this.game.snake.changeDirection(CONFIG.directions.LEFT);
            }
        } else {
            // 垂直滑动
            if (deltaY > 0) {
                this.game.snake.changeDirection(CONFIG.directions.DOWN);
            } else {
                this.game.snake.changeDirection(CONFIG.directions.UP);
            }
        }
    }

    // 处理移动端控制按钮
    handleMobileControl(direction) {
        if (this.game.state !== CONFIG.states.PLAYING) return;

        const dir = CONFIG.directions[direction.toUpperCase()];
        if (dir) {
            this.game.snake.changeDirection(dir);
        }
    }

    // 清理资源
    cleanup() {
        // 移除所有事件监听器
        // 注意：这需要在添加监听器时保存引用
        this.isInitialized = false;
        Utils.debug.log('输入处理器已清理');
    }
}

// 导出输入处理器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InputHandler;
}
