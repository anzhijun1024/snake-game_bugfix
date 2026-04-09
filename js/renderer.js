// ===== 渲染系统 =====

class Renderer {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.cellSize = CONFIG.cellSize;
        this.gridWidth = CONFIG.gridSize;
        this.gridHeight = CONFIG.gridSize;
        this.particles = [];
        this.isInitialized = false;
    }

    // 初始化渲染器
    initialize() {
        if (this.isInitialized) return;

        this.setupCanvas();
        this.isInitialized = true;
        Utils.debug.log('渲染器已初始化');
    }

    // 设置 Canvas
    setupCanvas() {
        const size = Math.min(
            this.canvas.parentElement.clientWidth,
            this.canvas.parentElement.clientHeight
        );

        // 确保尺寸是网格大小的倍数
        const adjustedSize = Math.floor(size / this.cellSize) * this.cellSize;

        this.canvas.width = adjustedSize;
        this.canvas.height = adjustedSize;

        // 重新计算网格尺寸
        this.cellSize = adjustedSize / this.gridWidth;

        Utils.debug.log(
            `Canvas尺寸: ${adjustedSize}x${adjustedSize}, 单元格大小: ${this.cellSize}`
        );
    }

    // 清空画布
    clear() {
        this.ctx.fillStyle = CONFIG.colors.background;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // 绘制网格
    drawGrid() {
        this.ctx.strokeStyle = CONFIG.colors.grid;
        this.ctx.lineWidth = 1;

        for (let x = 0; x <= this.gridWidth; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * this.cellSize, 0);
            this.ctx.lineTo(x * this.cellSize, this.canvas.height);
            this.ctx.stroke();
        }

        for (let y = 0; y <= this.gridHeight; y++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y * this.cellSize);
            this.ctx.lineTo(this.canvas.width, y * this.cellSize);
            this.ctx.stroke();
        }
    }

    // 绘制蛇
    drawSnake(snake) {
        const body = snake.getBody();

        body.forEach((segment, index) => {
            const x = segment.x * this.cellSize;
            const y = segment.y * this.cellSize;
            const size = this.cellSize - 2; // 留一点间隙

            // 设置颜色（头部和身体不同）
            if (index === 0) {
                this.ctx.fillStyle = CONFIG.colors.snakeHead;
            } else {
                // 渐变颜色
                const ratio = index / body.length;
                this.ctx.fillStyle = this.interpolateColor(
                    CONFIG.colors.snakeHead,
                    CONFIG.colors.snakeBody,
                    ratio
                );
            }

            // 绘制圆角矩形
            this.drawRoundedRect(x + 1, y + 1, size, size, 4);

            // 添加眼睛（如果是头部）
            if (index === 0) {
                this.drawSnakeEyes(segment, snake.direction);
            }
        });
    }

    // 绘制蛇的眼睛
    drawSnakeEyes(head, direction) {
        const x = head.x * this.cellSize;
        const y = head.y * this.cellSize;
        const eyeSize = this.cellSize / 5;
        const eyeOffset = this.cellSize / 3;

        this.ctx.fillStyle = '#000';

        let eye1X, eye1Y, eye2X, eye2Y;

        if (direction.x === 1) {
            // 向右
            eye1X = x + this.cellSize - eyeOffset;
            eye1Y = y + eyeOffset;
            eye2X = x + this.cellSize - eyeOffset;
            eye2Y = y + this.cellSize - eyeOffset;
        } else if (direction.x === -1) {
            // 向左
            eye1X = x + eyeOffset;
            eye1Y = y + eyeOffset;
            eye2X = x + eyeOffset;
            eye2Y = y + this.cellSize - eyeOffset;
        } else if (direction.y === -1) {
            // 向上
            eye1X = x + eyeOffset;
            eye1Y = y + eyeOffset;
            eye2X = x + this.cellSize - eyeOffset;
            eye2Y = y + eyeOffset;
        } else {
            // 向下
            eye1X = x + eyeOffset;
            eye1Y = y + this.cellSize - eyeOffset;
            eye2X = x + this.cellSize - eyeOffset;
            eye2Y = y + this.cellSize - eyeOffset;
        }

        this.ctx.beginPath();
        this.ctx.arc(eye1X, eye1Y, eyeSize, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.arc(eye2X, eye2Y, eyeSize, 0, Math.PI * 2);
        this.ctx.fill();
    }

    // 绘制食物
    drawFood(food) {
        const pos = food.getPosition();
        const x = pos.x * this.cellSize + this.cellSize / 2;
        const y = pos.y * this.cellSize + this.cellSize / 2;
        const radius = this.cellSize / 2 - 2;

        // 添加闪烁效果
        const alpha =
            0.7 + 0.3 * Math.sin((food.animationPhase / CONFIG.animations.foodBlink) * Math.PI * 2);

        this.ctx.save();
        this.ctx.globalAlpha = alpha;
        this.ctx.fillStyle = CONFIG.colors.food;

        // 绘制发光效果
        this.ctx.shadowColor = CONFIG.colors.food;
        this.ctx.shadowBlur = 10;

        // 绘制圆形食物
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.restore();
    }

    // 绘制粒子效果
    drawParticles() {
        this.particles = this.particles.filter(particle => {
            particle.update();
            particle.draw(this.ctx);
            return particle.life > 0;
        });
    }

    // 添加粒子
    addParticle(x, y, color) {
        this.particles.push(new Particle(x, y, color));
    }

    // 添加爆炸效果
    addExplosion(x, y, color, count = 10) {
        for (let i = 0; i < count; i++) {
            this.addParticle(x, y, color);
        }
    }

    // 主渲染方法
    render(game) {
        this.clear();
        this.drawGrid();

        if (game.snake) {
            this.drawSnake(game.snake);
        }

        if (game.food) {
            this.drawFood(game.food);
        }

        this.drawParticles();
    }

    // 辅助方法：绘制圆角矩形
    drawRoundedRect(x, y, width, height, radius) {
        this.ctx.beginPath();
        this.ctx.moveTo(x + radius, y);
        this.ctx.lineTo(x + width - radius, y);
        this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        this.ctx.lineTo(x + width, y + height - radius);
        this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        this.ctx.lineTo(x + radius, y + height);
        this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        this.ctx.lineTo(x, y + radius);
        this.ctx.quadraticCurveTo(x, y, x + radius, y);
        this.ctx.closePath();
        this.ctx.fill();
    }

    // 辅助方法：颜色插值
    interpolateColor(color1, color2, ratio) {
        const r1 = parseInt(color1.slice(1, 3), 16);
        const g1 = parseInt(color1.slice(3, 5), 16);
        const b1 = parseInt(color1.slice(5, 7), 16);

        const r2 = parseInt(color2.slice(1, 3), 16);
        const g2 = parseInt(color2.slice(3, 5), 16);
        const b2 = parseInt(color2.slice(5, 7), 16);

        const r = Math.round(r1 + (r2 - r1) * ratio);
        const g = Math.round(g1 + (g2 - g1) * ratio);
        const b = Math.round(b1 + (b2 - b1) * ratio);

        return `rgb(${r}, ${g}, ${b})`;
    }

    // 调整大小
    resize() {
        this.setupCanvas();
    }
}

// ===== 粒子类 =====
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 4 + 2;
        this.speedX = (Math.random() - 0.5) * 4;
        this.speedY = (Math.random() - 0.5) * 4;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.02;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.size *= 0.95;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// 导出渲染器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Renderer;
}
