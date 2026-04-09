// ===== 食物类 =====

class Food {
    constructor(gridWidth, gridHeight, snakeBody = []) {
        this.gridWidth = gridWidth;
        this.gridHeight = gridHeight;
        this.position = this.generatePosition(snakeBody);
        this.animationPhase = 0;
    }

    // 生成随机位置
    generatePosition(snakeBody = []) {
        let position;
        let isValid = false;
        let attempts = 0;
        const maxAttempts = 100;

        while (!isValid && attempts < maxAttempts) {
            position = {
                x: Utils.random.int(0, this.gridWidth - 1),
                y: Utils.random.int(0, this.gridHeight - 1)
            };

            // 检查是否与蛇身重叠
            isValid = !this.isPositionOccupied(position, snakeBody);
            attempts++;
        }

        // 如果尝试多次仍未找到有效位置，返回第一个生成的位置
        if (!isValid) {
            position = {
                x: Utils.random.int(0, this.gridWidth - 1),
                y: Utils.random.int(0, this.gridHeight - 1)
            };
        }

        return position;
    }

    // 检查位置是否被占用
    isPositionOccupied(position, snakeBody = []) {
        return snakeBody.some(segment => segment.x === position.x && segment.y === position.y);
    }

    // 重新定位食物
    relocate(snakeBody = []) {
        this.position = this.generatePosition(snakeBody);
    }

    // 获取当前位置
    getPosition() {
        return { ...this.position };
    }

    // 检查是否在指定位置
    isAtPosition(position) {
        return this.position.x === position.x && this.position.y === position.y;
    }

    // 更新动画
    updateAnimation(deltaTime) {
        this.animationPhase += deltaTime;
    }

    // 获取渲染数据
    getRenderData() {
        return {
            position: this.getPosition(),
            animationPhase: this.animationPhase
        };
    }

    // 重置食物
    reset(snakeBody = []) {
        this.position = this.generatePosition(snakeBody);
        this.animationPhase = 0;
    }
}

// 导出食物类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Food;
}
