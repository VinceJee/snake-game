import { useState, useCallback, useEffect } from 'react';
import { useInterval } from './useInterval';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: 0 }; // Start static
const INITIAL_SPEED = 150;
const FOOD_TYPES = ['🍎', '🍐', '🍊', '🍋', '🍉', '🍇', '🍓', '🍒', '🐰', '🐭', '🐸', '🐹', '🦊', '🐻', '🐼'];

export function useGameLoop() {
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [food, setFood] = useState({ x: 15, y: 15, type: '🍎' });
    const [direction, setDirection] = useState(INITIAL_DIRECTION);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [speed, setSpeed] = useState(null); // Null means stopped

    // Audio refs could be here

    const generateFood = useCallback((currentSnake) => {
        let newFood;
        while (true) {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE),
                type: FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)],
            };
            // 检查食物是否由于蛇身上
            const isOnSnake = currentSnake.some(
                (segment) => segment.x === newFood.x && segment.y === newFood.y
            );
            if (!isOnSnake) break;
        }
        return newFood;
    }, []);

    const resetGame = useCallback(() => {
        setSnake(INITIAL_SNAKE);
        setDirection(INITIAL_DIRECTION);
        setScore(0);
        setGameOver(false);
        setIsPaused(false);
        setFood(generateFood(INITIAL_SNAKE));
        setSpeed(INITIAL_SPEED);
    }, [generateFood]);

    const changeDirection = useCallback((newDir) => {
        setDirection((prevDir) => {
            // Prevent reversing
            if (prevDir.x !== 0 && newDir.x === -prevDir.x) return prevDir;
            if (prevDir.y !== 0 && newDir.y === -prevDir.y) return prevDir;
            // Start game on first move
            if (prevDir.x === 0 && prevDir.y === 0) setSpeed(INITIAL_SPEED);
            return newDir;
        });
    }, []);

    const checkCollision = (head, snakeBody) => {
        // 撞墙检测
        if (
            head.x < 0 ||
            head.x >= GRID_SIZE ||
            head.y < 0 ||
            head.y >= GRID_SIZE
        ) {
            return true;
        }
        // 自撞检测
        for (let segment of snakeBody) {
            if (head.x === segment.x && head.y === segment.y) return true;
        }
        return false;
    };

    const gameTick = useCallback(() => {
        if (gameOver || isPaused) return;
        if (direction.x === 0 && direction.y === 0) return;

        setSnake((prevSnake) => {
            const head = prevSnake[0];
            const newHead = { x: head.x + direction.x, y: head.y + direction.y };

            if (checkCollision(newHead, prevSnake)) {
                setGameOver(true);
                setSpeed(null);
                return prevSnake;
            }

            const newSnake = [newHead, ...prevSnake];

            // Check food
            if (newHead.x === food.x && newHead.y === food.y) {
                setScore((s) => s + 1);
                setFood(generateFood(newSnake));
                // Don't pop tail
            } else {
                newSnake.pop();
            }

            return newSnake;
        });
    }, [direction, food, gameOver, isPaused, generateFood]);

    useInterval(gameTick, speed);

    return {
        snake,
        food,
        score,
        gameOver,
        isPaused,
        changeDirection,
        resetGame,
        setIsPaused,
        GRID_SIZE,
    };
}
