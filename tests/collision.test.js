/**
 * 碰撞检测模块单元测试
 */

// 引入 Collision 模块（需要在 setup.js 之后）
const Collision = require('../js/collision.js');

describe('Collision 模块测试', () => {
    describe('checkWallCollision', () => {
        test('应该检测到墙壁碰撞 - 左边界', () => {
            const head = { x: -1, y: 5 };
            expect(Collision.checkWallCollision(head, 20, 20)).toBe(true);
        });

        test('应该检测到墙壁碰撞 - 右边界', () => {
            const head = { x: 20, y: 5 };
            expect(Collision.checkWallCollision(head, 20, 20)).toBe(true);
        });

        test('应该检测到墙壁碰撞 - 上边界', () => {
            const head = { x: 5, y: -1 };
            expect(Collision.checkWallCollision(head, 20, 20)).toBe(true);
        });

        test('应该检测到墙壁碰撞 - 下边界', () => {
            const head = { x: 5, y: 20 };
            expect(Collision.checkWallCollision(head, 20, 20)).toBe(true);
        });

        test('应该检测到无碰撞 - 在边界内', () => {
            const head = { x: 10, y: 10 };
            expect(Collision.checkWallCollision(head, 20, 20)).toBe(false);
        });
    });

    describe('checkCollisions', () => {
        test('应该正确返回综合碰撞结果', () => {
            const mockSnake = {
                head: { x: 5, y: 5 },
                checkSelfCollision() {
                    return false;
                }
            };
            const mockFood = {
                isAtPosition(pos) {
                    return pos.x === 5 && pos.y === 5;
                }
            };

            const result = Collision.checkCollisions(mockSnake, mockFood, 20, 20);

            expect(result).toHaveProperty('wall');
            expect(result).toHaveProperty('self');
            expect(result).toHaveProperty('food');
            expect(result).toHaveProperty('any');
            expect(result.wall).toBe(false);
            expect(result.self).toBe(false);
            expect(result.food).toBe(true);
        });

        test('any() 方法应该正确检测致命碰撞', () => {
            const mockSnake = {
                head: { x: -1, y: 5 },
                checkSelfCollision() {
                    return false;
                }
            };
            const mockFood = {
                isAtPosition() {
                    return false;
                }
            };

            const result = Collision.checkCollisions(mockSnake, mockFood, 20, 20);

            expect(result.any()).toBe(true);
        });

        test('any() 方法在无致命碰撞时应该返回 false', () => {
            const mockSnake = {
                head: { x: 5, y: 5 },
                checkSelfCollision() {
                    return false;
                }
            };
            const mockFood = {
                isAtPosition() {
                    return false;
                }
            };

            const result = Collision.checkCollisions(mockSnake, mockFood, 20, 20);

            expect(result.any()).toBe(false);
        });
    });

    describe('isNextPositionSafe', () => {
        test('应该检测安全位置', () => {
            const mockSnake = {
                head: { x: 10, y: 10 },
                body: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
            };
            const direction = { x: 1, y: 0 };

            expect(Collision.isNextPositionSafe(mockSnake, direction, 20, 20)).toBe(true);
        });

        test('应该检测不安全位置 - 墙壁', () => {
            const mockSnake = {
                head: { x: 19, y: 10 },
                body: [{ x: 19, y: 10 }, { x: 18, y: 10 }]
            };
            const direction = { x: 1, y: 0 };

            expect(Collision.isNextPositionSafe(mockSnake, direction, 20, 20)).toBe(false);
        });

        test('应该检测不安全位置 - 自身', () => {
            const mockSnake = {
                head: { x: 10, y: 10 },
                body: [
                    { x: 10, y: 10 },
                    { x: 11, y: 10 },
                    { x: 10, y: 10 } // 自身位置
                ]
            };
            const direction = { x: 1, y: 0 };

            expect(Collision.isNextPositionSafe(mockSnake, direction, 20, 20)).toBe(false);
        });
    });

    describe('getSafeDirections', () => {
        test('应该返回所有安全方向', () => {
            const mockSnake = {
                head: { x: 10, y: 10 },
                body: [{ x: 10, y: 10 }, { x: 9, y: 10 }]
            };

            const safeDirs = Collision.getSafeDirections(mockSnake, 20, 20);

            expect(safeDirs.length).toBe(4); // 所有方向都应该安全
        });
    });
});
