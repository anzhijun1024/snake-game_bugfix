// ===== 工具函数 =====

const Utils = {
    // 本地存储操作
    storage: {
        // 保存数据
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.error('保存数据失败:', error);
                return false;
            }
        },

        // 获取数据
        get(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (error) {
                console.error('读取数据失败:', error);
                return defaultValue;
            }
        },

        // 删除数据
        remove(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (error) {
                console.error('删除数据失败:', error);
                return false;
            }
        }
    },

    // 分数管理
    score: {
        // 保存最高分
        saveHighScore(score) {
            const currentHigh = this.getHighScore();
            if (score > currentHigh) {
                Utils.storage.set(CONFIG.storageKeys.highScore, score);
                return true;
            }
            return false;
        },

        // 获取最高分
        getHighScore() {
            return Utils.storage.get(CONFIG.storageKeys.highScore, 0);
        }
    },

    // 随机数生成
    random: {
        // 生成随机整数
        int(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        },

        // 生成随机浮点数
        float(min, max) {
            return Math.random() * (max - min) + min;
        },

        // 从数组中随机选择
        choice(array) {
            return array[Math.floor(Math.random() * array.length)];
        },

        // 生成随机颜色
        color() {
            return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
        }
    },

    // 数组操作
    array: {
        // 检查数组是否包含某个对象
        includes(arr, obj) {
            return arr.some(item => item.x === obj.x && item.y === obj.y);
        },

        // 移除数组中的某个对象
        remove(arr, obj) {
            return arr.filter(item => !(item.x === obj.x && item.y === obj.y));
        },

        // 获取数组最后一个元素
        last(arr) {
            return arr[arr.length - 1];
        }
    },

    // 对象操作
    object: {
        // 深度克隆对象
        deepClone(obj) {
            return JSON.parse(JSON.stringify(obj));
        },

        // 合并对象
        merge(target, source) {
            return { ...target, ...source };
        },

        // 检查对象是否为空
        isEmpty(obj) {
            return Object.keys(obj).length === 0;
        }
    },

    // DOM 操作
    dom: {
        // 获取元素
        $(selector) {
            return document.querySelector(selector);
        },

        // 获取多个元素
        $$(selector) {
            return document.querySelectorAll(selector);
        },

        // 添加事件监听
        on(element, event, handler) {
            if (typeof element === 'string') {
                element = this.$(element);
            }
            element.addEventListener(event, handler);
        },

        // 移除事件监听
        off(element, event, handler) {
            if (typeof element === 'string') {
                element = this.$(element);
            }
            element.removeEventListener(event, handler);
        },

        // 添加类
        addClass(element, className) {
            if (typeof element === 'string') {
                element = this.$(element);
            }
            element.classList.add(className);
        },

        // 移除类
        removeClass(element, className) {
            if (typeof element === 'string') {
                element = this.$(element);
            }
            element.classList.remove(className);
        },

        // 切换类
        toggleClass(element, className) {
            if (typeof element === 'string') {
                element = this.$(element);
            }
            element.classList.toggle(className);
        },

        // 设置元素内容
        html(element, content) {
            if (typeof element === 'string') {
                element = this.$(element);
            }
            element.innerHTML = content;
        },

        // 设置元素文本
        text(element, content) {
            if (typeof element === 'string') {
                element = this.$(element);
            }
            element.textContent = content;
        }
    },

    // 动画工具
    animation: {
        // 等待指定时间
        async wait(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        },

        // 添加动画类
        add(element, className, duration = 300) {
            Utils.dom.addClass(element, className);
            return new Promise(resolve => {
                setTimeout(() => {
                    Utils.dom.removeClass(element, className);
                    resolve();
                }, duration);
            });
        }
    },

    // 格式化工具
    format: {
        // 格式化数字
        number(num) {
            return num.toString().padStart(6, '0');
        },

        // 格式化时间
        time(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
    },

    // 验证工具
    validate: {
        // 验证坐标
        isValidPosition(x, y, maxX, maxY) {
            return x >= 0 && x < maxX && y >= 0 && y < maxY;
        },

        // 验证方向
        isValidDirection(newDir, currentDir) {
            // 检查是否为零向量（无效输入）
            if (newDir.x === 0 && newDir.y === 0) {
                return false;
            }

            // 检查是否为斜向移动（两个方向分量都不为零）
            if (newDir.x !== 0 && newDir.y !== 0) {
                return false;
            }

            // 不能重复按同一方向键
            if (newDir.x === currentDir.x && newDir.y === currentDir.y) {
                return false;
            }

            // 不能反向移动（180度掉头）
            return !(newDir.x === -currentDir.x && newDir.y === -currentDir.y);
        }
    },

    // 调试工具
    debug: {
        // 日志输出
        log(...args) {
            if (CONFIG.debug) {
                console.log('[Snake Game]', ...args);
            }
        },

        // 错误输出
        error(...args) {
            console.error('[Snake Game]', ...args);
        },

        // 警告输出
        warn(...args) {
            console.warn('[Snake Game]', ...args);
        }
    }
};

// 导出工具函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
