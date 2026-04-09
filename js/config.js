// ===== 游戏配置 =====

const CONFIG = {
    // 游戏网格设置
    gridSize: 20,           // 网格大小（格子数）
    cellSize: 25,          // 每个格子的像素大小

    // 游戏速度设置（毫秒/帧）
    speed: {
        easy: 150,
        medium: 100,
        hard: 60
    },

    // 难度配置
    difficulty: {
        easy: {
            name: '简单',
            speed: 150,
            scoreMultiplier: 1,
            icon: '🌱'
        },
        medium: {
            name: '中等',
            speed: 100,
            scoreMultiplier: 2,
            icon: '⚡'
        },
        hard: {
            name: '困难',
            speed: 60,
            scoreMultiplier: 3,
            icon: '🔥'
        }
    },

    // 颜色配置
    colors: {
        background: '#0f3460',
        grid: 'rgba(255, 255, 255, 0.05)',
        snakeHead: '#00ff88',
        snakeBody: '#00cc6a',
        food: '#ff3366',
        collision: '#ff0000'
    },

    // Canvas 设置
    canvas: {
        minSize: 300,
        maxSize: 600
    },

    // 本地存储键名
    storageKeys: {
        highScore: 'snakeHighScore',
        settings: 'snakeSettings'
    },

    // 游戏状态
    states: {
        MENU: 'menu',
        PLAYING: 'playing',
        PAUSED: 'paused',
        GAMEOVER: 'gameover'
    },

    // 方向配置
    directions: {
        UP: { x: 0, y: -1 },
        DOWN: { x: 0, y: 1 },
        LEFT: { x: -1, y: 0 },
        RIGHT: { x: 1, y: 0 }
    },

    // 按键映射
    keyMap: {
        // 方向键
        'ArrowUp': 'UP',
        'ArrowDown': 'DOWN',
        'ArrowLeft': 'LEFT',
        'ArrowRight': 'RIGHT',
        // WASD
        'w': 'UP',
        's': 'DOWN',
        'a': 'LEFT',
        'd': 'RIGHT',
        'W': 'UP',
        'S': 'DOWN',
        'A': 'LEFT',
        'D': 'RIGHT',
        // 功能键
        ' ': 'PAUSE',
        'Escape': 'MENU',
        'p': 'PAUSE',
        'P': 'PAUSE'
    },

    // 触摸滑动阈值
    touchThreshold: 30,

    // 动画配置
    animations: {
        foodBlink: 500,      // 食物闪烁间隔（毫秒）
        scoreUpdate: 300,    // 分数更新动画时长
        screenTransition: 300 // 屏幕切换动画时长
    }
};

// 导出配置（如果使用模块化）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
