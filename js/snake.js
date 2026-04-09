// ===== 蛇类 =====

class Snake {
    constructor(gridSize, startX, startY) {
        this.gridSize = gridSize;
        this.body = this.initializeBody(startX, startY);
        this.direction = { ...CONFIG.directions.RIGHT };
        this.nextDirection = { ...CONFIG.directions.RIGHT };
        this.growPending = 0;
    }

    // 初始化蛇身
    initializeBody(startX, startY) {
        const body = [];
        for (let i = 0; i < 3; i++) {
            body.push({
                x: startX - i,
                y: startY
            });
        }
        return body;
    }

    // 获取蛇头
    get head() {
        return this.body[0];
    }

    // 获取蛇尾
    get tail() {
        return this.body[this.body.length - 1];
    }

    // 获取长度
    get length() {
        return this.body.length;
    }

    // 更新蛇的位置
    update() {
        // 更新当前方向
        this.direction = { ...this.nextDirection };

        // 计算新的头部位置
        const newHead = {
            x: this.head.x + this.direction.x,
            y: this.head.y + this.direction.y
        };

        // 添加新头部
        this.body.unshift(newHead);

        // 如果不需要生长，移除尾部
        if (this.growPending > 0) {
            this.growPending--;
        } else {
            this.body.pop();
        }
    }

    // 改变方向
    changeDirection(newDirection) {
        // 验证方向是否有效
        if (Utils.validate.isValidDirection(newDirection, this.direction)) {
            this.nextDirection = { ...newDirection };
            return true;
        }
        return false;
    }

    // 生长
    grow(amount = 1) {
        this.growPending += amount;
    }

    // 检查自身碰撞
    checkSelfCollision() {
        // 从第二个节段开始检查（跳过头部）
        for (let i = 1; i < this.body.length; i++) {
            if (this.body[i].x === this.head.x && this.body[i].y === this.head.y) {
                return true;
            }
        }
        return false;
    }

    // 检查是否包含某个位置
    contains(position) {
        return this.body.some(segment =>
            segment.x === position.x && segment.y === position.y
        );
    }

    // 重置蛇
    reset(startX, startY) {
        this.body = this.initializeBody(startX, startY);
        this.direction = { ...CONFIG.directions.RIGHT };
        this.nextDirection = { ...CONFIG.directions.RIGHT };
        this.growPending = 0;
    }

    // 获取蛇的身体（用于渲染）
    getBody() {
        return [...this.body];
    }

    // 获取蛇的渲染数据
    getRenderData() {
        return {
            body: this.getBody(),
            head: this.head,
            direction: this.direction,
            length: this.length
        };
    }
}

// 导出蛇类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Snake;
}
