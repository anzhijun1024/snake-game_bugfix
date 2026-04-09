// 测试全局配置
const CONFIG = {
    gridSize: 20,
    states: {
        MENU: 'menu',
        PLAYING: 'playing',
        PAUSED: 'paused',
        GAMEOVER: 'gameover'
    },
    directions: {
        UP: { x: 0, y: -1 },
        DOWN: { x: 0, y: 1 },
        LEFT: { x: -1, y: 0 },
        RIGHT: { x: 1, y: 0 }
    },
    difficulty: {
        easy: { speed: 150, scoreMultiplier: 1 },
        medium: { speed: 100, scoreMultiplier: 2 },
        hard: { speed: 70, scoreMultiplier: 3 }
    },
    colors: {
        food: '#ff0000',
        collision: '#ff0000'
    },
    keyMap: {
        ArrowUp: 'UP',
        ArrowDown: 'DOWN',
        ArrowLeft: 'LEFT',
        ArrowRight: 'RIGHT',
        ' ': 'PAUSE',
        Escape: 'MENU'
    },
    touchThreshold: 30,
    storageKeys: {
        highScore: 'snake_high_score'
    },
    debug: false
};

const Utils = {
    random: {
        int(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }
    },
    dom: {
        $(selector) {
            return document.querySelector(selector);
        },
        $$(selector) {
            return document.querySelectorAll(selector);
        },
        on(element, event, handler) {
            if (typeof element === 'string') {
                element = document.querySelector(element);
            }
            element.addEventListener(event, handler);
        },
        off(element, event, handler) {
            if (typeof element === 'string') {
                element = document.querySelector(element);
            }
            element.removeEventListener(event, handler);
        }
    },
    validate: {
        isValidPosition(x, y, maxX, maxY) {
            return x >= 0 && x < maxX && y >= 0 && y < maxY;
        },
        isValidDirection(newDir, currentDir) {
            if (newDir.x === 0 && newDir.y === 0) {
                return false;
            }
            if (newDir.x !== 0 && newDir.y !== 0) {
                return false;
            }
            if (newDir.x === currentDir.x && newDir.y === currentDir.y) {
                return false;
            }
            return !(newDir.x === -currentDir.x && newDir.y === -currentDir.y);
        }
    },
    debug: {
        log() {},
        error() {},
        warn() {}
    },
    storage: {
        get() {
            return null;
        },
        set() {
            return true;
        }
    },
    score: {
        getHighScore() {
            return 0;
        },
        saveHighScore() {
            return false;
        }
    },
    array: {
        includes(arr, obj) {
            return arr.some(item => item.x === obj.x && item.y === obj.y);
        },
        remove(arr, obj) {
            return arr.filter(item => !(item.x === obj.x && item.y === obj.y));
        },
        last(arr) {
            return arr[arr.length - 1];
        }
    },
    object: {
        deepClone(obj) {
            return JSON.parse(JSON.stringify(obj));
        },
        merge(target, source) {
            return { ...target, ...source };
        },
        isEmpty(obj) {
            return Object.keys(obj).length === 0;
        }
    }
};

// 设置全局变量
global.CONFIG = CONFIG;
global.Utils = Utils;
