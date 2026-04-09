// ===== UI 管理系统 =====

class UIManager {
    constructor(game) {
        this.game = game;
        this.screens = {
            start: Utils.dom.$('#startScreen'),
            game: Utils.dom.$('#gameScreen'),
            pause: Utils.dom.$('#pauseScreen'),
            gameOver: Utils.dom.$('#gameOverScreen')
        };

        this.elements = {
            // 分数显示
            currentScore: Utils.dom.$('#currentScore'),
            gameHighScore: Utils.dom.$('#gameHighScore'),
            startHighScore: Utils.dom.$('#startHighScore'),
            finalScore: Utils.dom.$('#finalScore'),
            finalHighScore: Utils.dom.$('#finalHighScore'),

            // 难度显示
            currentDifficulty: Utils.dom.$('#currentDifficulty'),
            newRecord: Utils.dom.$('#newRecord')
        };

        this.isInitialized = false;
    }

    // 初始化 UI
    initialize() {
        if (this.isInitialized) return;

        this.loadHighScores();
        this.isInitialized = true;
        Utils.debug.log('UI 管理器已初始化');
    }

    // 加载最高分
    loadHighScores() {
        const highScore = Utils.score.getHighScore();
        this.updateElement(this.elements.startHighScore, highScore);
        this.updateElement(this.elements.gameHighScore, highScore);
    }

    // 显示指定屏幕
    showScreen(screenName) {
        // 隐藏所有屏幕
        Object.values(this.screens).forEach(screen => {
            if (screen) {
                Utils.dom.removeClass(screen, 'active');
            }
        });

        // 显示指定屏幕
        const screen = this.screens[screenName];
        if (screen) {
            Utils.dom.addClass(screen, 'active');
        }

        Utils.debug.log(`显示屏幕: ${screenName}`);
    }

    // 更新分数显示
    updateScore(score) {
        this.updateElement(this.elements.currentScore, score);
        this.animateElement(this.elements.currentScore, 'updated');
    }

    // 更新最高分显示
    updateHighScore(highScore) {
        this.updateElement(this.elements.gameHighScore, highScore);
        this.updateElement(this.elements.startHighScore, highScore);
    }

    // 更新难度显示
    updateDifficulty(difficulty) {
        const config = CONFIG.difficulty[difficulty];
        if (config && this.elements.currentDifficulty) {
            this.elements.currentDifficulty.textContent = `${config.icon} ${config.name}`;
        }
    }

    // 显示游戏结束界面
    showGameOver(finalScore, highScore, isNewRecord) {
        this.updateElement(this.elements.finalScore, finalScore);
        this.updateElement(this.elements.finalHighScore, highScore);

        // 显示/隐藏新纪录提示
        if (isNewRecord && this.elements.newRecord) {
            Utils.dom.removeClass(this.elements.newRecord, 'hidden');
        } else if (this.elements.newRecord) {
            Utils.dom.addClass(this.elements.newRecord, 'hidden');
        }

        this.showScreen('gameOver');
    }

    // 更新元素内容
    updateElement(element, value) {
        if (element) {
            Utils.dom.text(element, value);
        }
    }

    // 为元素添加动画类
    animateElement(element, animationClass) {
        if (!element) return;

        Utils.dom.addClass(element, animationClass);
        setTimeout(() => {
            Utils.dom.removeClass(element, animationClass);
        }, CONFIG.animations.scoreUpdate);
    }

    // 显示暂停界面
    showPauseScreen() {
        this.showScreen('pause');
    }

    // 显示游戏界面
    showGameScreen() {
        this.showScreen('game');
    }

    // 显示开始界面
    showStartScreen() {
        this.showScreen('start');
        this.loadHighScores();
    }

    // 重置 UI
    reset() {
        this.updateScore(0);
        this.loadHighScores();
    }

    // 获取屏幕元素
    getScreen(screenName) {
        return this.screens[screenName];
    }
}

// 导出 UI 管理器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UIManager;
}
