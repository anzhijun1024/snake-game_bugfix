// ===== 碰撞检测系统 =====

const Collision = {
    // 检查墙壁碰撞
    checkWallCollision(head, gridWidth, gridHeight) {
        return head.x < 0 || head.x >= gridWidth || head.y < 0 || head.y >= gridHeight;
    },

    // 检查自身碰撞
    checkSelfCollision(snake) {
        return snake.checkSelfCollision();
    },

    // 检查食物碰撞
    checkFoodCollision(head, food) {
        return food.isAtPosition(head);
    },

    // 综合碰撞检测
    checkCollisions(snake, food, gridWidth, gridHeight) {
        const head = snake.head;
        const wall = this.checkWallCollision(head, gridWidth, gridHeight);
        const self = this.checkSelfCollision(snake);
        const foodCollision = this.checkFoodCollision(head, food);

        return {
            wall,
            self,
            food: foodCollision,
            any: function () {
                return this.wall || this.self;
            }
        };
    },

    // 获取碰撞类型（用于调试和统计）
    getCollisionType(snake, food, gridWidth, gridHeight) {
        const collisions = this.checkCollisions(snake, food, gridWidth, gridHeight);

        if (collisions.wall) return 'wall';
        if (collisions.self) return 'self';
        if (collisions.food) return 'food';
        return null;
    },

    // 检查下一个位置是否安全
    isNextPositionSafe(snake, newDirection, gridWidth, gridHeight) {
        const nextHead = {
            x: snake.head.x + newDirection.x,
            y: snake.head.y + newDirection.y
        };

        return (
            !this.checkWallCollision(nextHead, gridWidth, gridHeight) &&
            !this.wouldCollideWithSelf(nextHead, snake)
        );
    },

    // 检查是否会与自身碰撞（不包括头部）
    wouldCollideWithSelf(position, snake) {
        for (let i = 0; i < snake.body.length - 1; i++) {
            if (snake.body[i].x === position.x && snake.body[i].y === position.y) {
                return true;
            }
        }
        return false;
    },

    // 获取安全的移动方向（用于AI）
    getSafeDirections(snake, gridWidth, gridHeight) {
        const safeDirections = [];

        for (const dirName in CONFIG.directions) {
            const direction = CONFIG.directions[dirName];
            if (this.isNextPositionSafe(snake, direction, gridWidth, gridHeight)) {
                safeDirections.push(direction);
            }
        }

        return safeDirections;
    }
};

// 导出碰撞检测系统
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Collision;
}
