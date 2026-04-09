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

        // 保存事件监听器引用（用于清理）
        this.boundHandlers = {
            keydown: null,
            keyup: null,
            touchstart: null,
            touchmove: null,
            touchend: null,
            buttonClick: []
        };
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
        this.boundHandlers.keydown = e => {
            this.handleKeyDown(e);
        };
        this.boundHandlers.keyup = e => {
            this.handleKeyUp(e);
        };

        document.addEventListener('keydown', this.boundHandlers.keydown);
        document.addEventListener('keyup', this.boundHandlers.keyup);
    }

    // 设置触摸监听
    setupTouchListeners() {
        const canvas = this.game.canvas;

        this.boundHandlers.touchstart = e => {
            this.handleTouchStart(e);
        };
        this.boundHandlers.touchmove = e => {
            e.preventDefault(); // 防止滚动
        };
        this.boundHandlers.touchend = e => {
            this.handleTouchEnd(e);
        };

        canvas.addEventListener('touchstart', this.boundHandlers.touchstart, { passive: true });
        canvas.addEventListener('touchmove', this.boundHandlers.touchmove, { passive: false });
        canvas.addEventListener('touchend', this.boundHandlers.touchend, { passive: true });
    }

    // 设置按钮监听
    setupButtonListeners() {
        // 难度选择按钮
        const difficultyBtns = Utils.dom.$$('.difficulty-btn');
        difficultyBtns.forEach(btn => {
            const handler = () => {
                const difficulty = btn.dataset.difficulty;
                this.game.startGame(difficulty);
            };
            this.boundHandlers.buttonClick.push({ element: btn, event: 'click', handler });
            Utils.dom.on(btn, 'click', handler);
        });

        // 游戏控制按钮
        const pauseBtn = Utils.dom.$('#pauseBtn');
        const menuBtn = Utils.dom.$('#menuBtn');

        if (pauseBtn) {
            const handler = () => {
                this.game.togglePause();
            };
            this.boundHandlers.buttonClick.push({ element: pauseBtn, event: 'click', handler });
            Utils.dom.on(pauseBtn, 'click', handler);
        }

        if (menuBtn) {
            const handler = () => {
                this.game.returnToMenu();
            };
            this.boundHandlers.buttonClick.push({ element: menuBtn, event: 'click', handler });
            Utils.dom.on(menuBtn, 'click', handler);
        }

        // 暂停界面按钮
        const resumeBtn = Utils.dom.$('#resumeBtn');
        const restartFromPauseBtn = Utils.dom.$('#restartFromPauseBtn');
        const menuFromPauseBtn = Utils.dom.$('#menuFromPauseBtn');

        if (resumeBtn) {
            const handler = () => {
                this.game.togglePause();
            };
            this.boundHandlers.buttonClick.push({ element: resumeBtn, event: 'click', handler });
            Utils.dom.on(resumeBtn, 'click', handler);
        }

        if (restartFromPauseBtn) {
            const handler = () => {
                this.game.restartGame();
            };
            this.boundHandlers.buttonClick.push({
                element: restartFromPauseBtn,
                event: 'click',
                handler
            });
            Utils.dom.on(restartFromPauseBtn, 'click', handler);
        }

        if (menuFromPauseBtn) {
            const handler = () => {
                this.game.returnToMenu();
            };
            this.boundHandlers.buttonClick.push({
                element: menuFromPauseBtn,
                event: 'click',
                handler
            });
            Utils.dom.on(menuFromPauseBtn, 'click', handler);
        }

        // 游戏结束界面按钮
        const playAgainBtn = Utils.dom.$('#playAgainBtn');
        const backToMenuBtn = Utils.dom.$('#backToMenuBtn');

        if (playAgainBtn) {
            const handler = () => {
                this.game.restartGame();
            };
            this.boundHandlers.buttonClick.push({ element: playAgainBtn, event: 'click', handler });
            Utils.dom.on(playAgainBtn, 'click', handler);
        }

        if (backToMenuBtn) {
            const handler = () => {
                this.game.returnToMenu();
            };
            this.boundHandlers.buttonClick.push({
                element: backToMenuBtn,
                event: 'click',
                handler
            });
            Utils.dom.on(backToMenuBtn, 'click', handler);
        }

        // 移动端控制按钮
        const mobileBtns = Utils.dom.$$('.mobile-control-btn');
        mobileBtns.forEach(btn => {
            const handler = e => {
                e.preventDefault();
                const direction = btn.dataset.direction;
                this.handleMobileControl(direction);
            };
            this.boundHandlers.buttonClick.push({ element: btn, event: 'touchstart', handler });
            Utils.dom.on(btn, 'touchstart', handler, { passive: false });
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
    handleKeyUp(_e) {
        // 预留：可以在这里添加键盘抬起的逻辑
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
        if (Math.abs(deltaX) < CONFIG.touchThreshold && Math.abs(deltaY) < CONFIG.touchThreshold) {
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
        // 移除键盘事件监听器
        if (this.boundHandlers.keydown) {
            document.removeEventListener('keydown', this.boundHandlers.keydown);
        }
        if (this.boundHandlers.keyup) {
            document.removeEventListener('keyup', this.boundHandlers.keyup);
        }

        // 移除触摸事件监听器
        const canvas = this.game.canvas;
        if (this.boundHandlers.touchstart) {
            canvas.removeEventListener('touchstart', this.boundHandlers.touchstart);
        }
        if (this.boundHandlers.touchmove) {
            canvas.removeEventListener('touchmove', this.boundHandlers.touchmove);
        }
        if (this.boundHandlers.touchend) {
            canvas.removeEventListener('touchend', this.boundHandlers.touchend);
        }

        // 移除按钮事件监听器
        this.boundHandlers.buttonClick.forEach(({ element, event, handler }) => {
            Utils.dom.off(element, event, handler);
        });
        this.boundHandlers.buttonClick = [];

        this.isInitialized = false;
        Utils.debug.log('输入处理器已清理');
    }
}

// 导出输入处理器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InputHandler;
}
