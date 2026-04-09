/**
 * 蛇模块单元测试
 */

const Snake = require('../js/snake.js');

describe('Snake 模块测试', () => {
    let snake;

    beforeEach(() => {
        // 创建一个新的蛇实例用于每个测试
        snake = new Snake(20, 10, 10);
    });

    describe('构造函数和初始化', () => {
        test('应该正确初始化蛇身', () => {
            expect(snake.body).toHaveLength(3);
            expect(snake.head.x).toBe(10);
            expect(snake.head.y).toBe(10);
        });

        test('应该正确初始化方向', () => {
            expect(snake.direction).toEqual(CONFIG.directions.RIGHT);
            expect(snake.nextDirection).toEqual(CONFIG.directions.RIGHT);
        });

        test('应该正确初始化生长状态', () => {
            expect(snake.growPending).toBe(0);
        });
    });

    describe('update', () => {
        test('应该正确移动蛇身', () => {
            const initialHead = { ...snake.head };
            snake.update();

            expect(snake.head.x).toBe(initialHead.x + 1);
            expect(snake.head.y).toBe(initialHead.y);
        });

        test('应该在生长时增加长度', () => {
            snake.grow(2);
            const initialLength = snake.length;
            snake.update();
            snake.update();

            expect(snake.length).toBe(initialLength + 2);
        });

        test('生长后应该减少 growPending', () => {
            snake.grow(2);
            snake.update();

            expect(snake.growPending).toBe(1);
        });

        test('不生长时应该移除尾部', () => {
            const initialLength = snake.length;
            snake.update();

            expect(snake.length).toBe(initialLength);
        });
    });

    describe('changeDirection', () => {
        test('应该正确改变方向', () => {
            const result = snake.changeDirection(CONFIG.directions.UP);

            expect(result).toBe(true);
            expect(snake.nextDirection).toEqual(CONFIG.directions.UP);
        });

        test('应该拒绝反向移动', () => {
            const result = snake.changeDirection(CONFIG.directions.LEFT);

            expect(result).toBe(false);
        });

        test('应该拒绝斜向移动', () => {
            const diagonal = { x: 1, y: 1 };
            const result = snake.changeDirection(diagonal);

            expect(result).toBe(false);
        });

        test('应该拒绝重复方向', () => {
            const result = snake.changeDirection(CONFIG.directions.RIGHT);

            expect(result).toBe(false);
        });
    });

    describe('grow', () => {
        test('应该正确增加 growPending', () => {
            snake.grow(3);

            expect(snake.growPending).toBe(3);
        });

        test('应该使用默认值 1', () => {
            snake.grow();

            expect(snake.growPending).toBe(1);
        });
    });

    describe('checkSelfCollision', () => {
        test('应该检测自身碰撞', () => {
            // 直接设置一个自身碰撞场景
            snake.body = [
                { x: 10, y: 10 },
                { x: 11, y: 10 },
                { x: 10, y: 10 } // 与头部重叠
            ];

            expect(snake.checkSelfCollision()).toBe(true);
        });

        test('无自身碰撞时应该返回 false', () => {
            expect(snake.checkSelfCollision()).toBe(false);
        });
    });

    describe('contains', () => {
        test('应该正确检测位置是否在蛇身中', () => {
            expect(snake.contains({ x: 10, y: 10 })).toBe(true);
            expect(snake.contains({ x: 99, y: 99 })).toBe(false);
        });
    });

    describe('reset', () => {
        test('应该正确重置蛇', () => {
            snake.grow(5);
            snake.changeDirection(CONFIG.directions.UP);
            snake.update();

            snake.reset(10, 10);

            expect(snake.body).toHaveLength(3);
            expect(snake.head.x).toBe(10);
            expect(snake.direction).toEqual(CONFIG.directions.RIGHT);
            expect(snake.growPending).toBe(0);
        });
    });

    describe('getters', () => {
        test('head getter 应该返回蛇头', () => {
            expect(snake.head).toEqual(snake.body[0]);
        });

        test('tail getter 应该返回蛇尾', () => {
            expect(snake.tail).toEqual(snake.body[snake.body.length - 1]);
        });

        test('length getter 应该返回蛇身长度', () => {
            expect(snake.length).toBe(snake.body.length);
        });
    });
});
