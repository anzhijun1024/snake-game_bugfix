/**
 * 食物模块单元测试
 */

const Food = require('../js/food.js');

describe('Food 模块测试', () => {
    describe('构造函数', () => {
        test('应该正确初始化食物位置', () => {
            const food = new Food(20, 20);

            expect(food.gridWidth).toBe(20);
            expect(food.gridHeight).toBe(20);
            expect(food.position).toBeDefined();
            expect(food.position.x).toBeGreaterThanOrEqual(0);
            expect(food.position.x).toBeLessThan(20);
            expect(food.position.y).toBeGreaterThanOrEqual(0);
            expect(food.position.y).toBeLessThan(20);
        });

        test('应该正确初始化动画相位', () => {
            const food = new Food(20, 20);

            expect(food.animationPhase).toBe(0);
        });

        test('应该避开蛇身位置', () => {
            const snakeBody = [
                { x: 5, y: 5 },
                { x: 6, y: 5 },
                { x: 7, y: 5 }
            ];

            const food = new Food(20, 20, snakeBody);

            // 食物位置不应该与蛇身重叠
            snakeBody.forEach(segment => {
                expect(
                    food.position.x === segment.x && food.position.y === segment.y
                ).toBe(false);
            });
        });
    });

    describe('generatePosition', () => {
        test('应该生成有效位置', () => {
            const food = new Food(20, 20);
            const position = food.generatePosition();

            expect(position.x).toBeGreaterThanOrEqual(0);
            expect(position.x).toBeLessThan(20);
            expect(position.y).toBeGreaterThanOrEqual(0);
            expect(position.y).toBeLessThan(20);
        });

        test('应该避开蛇身', () => {
            const food = new Food(20, 20);
            const snakeBody = [
                { x: 5, y: 5 },
                { x: 6, y: 5 },
                { x: 7, y: 5 }
            ];

            const position = food.generatePosition(snakeBody);

            snakeBody.forEach(segment => {
                expect(
                    position.x === segment.x && position.y === segment.y
                ).toBe(false);
            });
        });

        test('空蛇身应该返回有效位置', () => {
            const food = new Food(20, 20);
            const position = food.generatePosition([]);

            expect(position.x).toBeGreaterThanOrEqual(0);
            expect(position.x).toBeLessThan(20);
            expect(position.y).toBeGreaterThanOrEqual(0);
            expect(position.y).toBeLessThan(20);
        });
    });

    describe('isPositionOccupied', () => {
        test('应该正确检测位置被占用', () => {
            const food = new Food(20, 20);
            const snakeBody = [{ x: 5, y: 5 }];

            expect(food.isPositionOccupied({ x: 5, y: 5 }, snakeBody)).toBe(true);
            expect(food.isPositionOccupied({ x: 10, y: 10 }, snakeBody)).toBe(false);
        });

        test('空蛇身应该返回未占用', () => {
            const food = new Food(20, 20);

            expect(food.isPositionOccupied({ x: 5, y: 5 }, [])).toBe(false);
        });
    });

    describe('relocate', () => {
        test('应该正确重新定位食物', () => {
            const food = new Food(20, 20);
            const oldPosition = { ...food.position };
            const snakeBody = [{ x: oldPosition.x, y: oldPosition.y }];

            food.relocate(snakeBody);

            // 食物位置应该改变
            expect(food.position).not.toEqual(oldPosition);
            // 新位置不应该与蛇身重叠
            snakeBody.forEach(segment => {
                expect(
                    food.position.x === segment.x && food.position.y === segment.y
                ).toBe(false);
            });
        });
    });

    describe('getPosition', () => {
        test('应该返回位置副本', () => {
            const food = new Food(20, 20);
            const position = food.getPosition();

            expect(position).toEqual(food.position);
            // 确保返回的是副本而不是原对象
            position.x = 999;
            expect(food.position.x).not.toBe(999);
        });
    });

    describe('isAtPosition', () => {
        test('应该正确检测位置', () => {
            const food = new Food(20, 20);

            expect(food.isAtPosition(food.position)).toBe(true);
            expect(food.isAtPosition({ x: 999, y: 999 })).toBe(false);
        });
    });

    describe('updateAnimation', () => {
        test('应该更新动画相位', () => {
            const food = new Food(20, 20);
            const deltaTime = 100;

            food.updateAnimation(deltaTime);

            expect(food.animationPhase).toBe(100);
        });
    });

    describe('getRenderData', () => {
        test('应该返回渲染数据', () => {
            const food = new Food(20, 20);
            const renderData = food.getRenderData();

            expect(renderData).toHaveProperty('position');
            expect(renderData).toHaveProperty('animationPhase');
            expect(renderData.position).toEqual(food.position);
            expect(renderData.animationPhase).toBe(food.animationPhase);
        });
    });

    describe('reset', () => {
        test('应该正确重置食物', () => {
            const food = new Food(20, 20);
            food.animationPhase = 100;
            food.position = { x: 99, y: 99 };

            food.reset();

            expect(food.animationPhase).toBe(0);
        });

        test('reset 应该接受蛇身参数', () => {
            const food = new Food(20, 20);
            food.reset([{ x: 5, y: 5 }]);

            // 食物位置不应该与蛇身重叠
            expect(
                food.position.x === 5 && food.position.y === 5
            ).toBe(false);
        });
    });
});
