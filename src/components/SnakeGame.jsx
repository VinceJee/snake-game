import React, { useEffect } from 'react';
import { useGameLoop } from '../hooks/useGameLoop';
import { useAuth } from '../context/AuthContext';
import { playGameOverSound } from '../utils/sound';

const SnakeGame = () => {
    const {
        snake,
        food,
        score,
        gameOver,
        isPaused,
        changeDirection,
        resetGame,
        setIsPaused,
        GRID_SIZE,
    } = useGameLoop();

    const { currentUser, logout, updateHighScore } = useAuth();

    // Update high score on game over and play sound
    useEffect(() => {
        if (gameOver) {
            updateHighScore(score);
            playGameOverSound();
        }
    }, [gameOver, score, updateHighScore]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            switch (e.key) {
                case 'ArrowUp':
                    changeDirection({ x: 0, y: -1 });
                    break;
                case 'ArrowDown':
                    changeDirection({ x: 0, y: 1 });
                    break;
                case 'ArrowLeft':
                    changeDirection({ x: -1, y: 0 });
                    break;
                case 'ArrowRight':
                    changeDirection({ x: 1, y: 0 });
                    break;
                case ' ': // Space to pause
                    setIsPaused((prev) => !prev);
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [changeDirection, setIsPaused]);

    return (
        <div className={`flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white font-sans ${gameOver ? 'shake' : ''}`}>
            <div className="mb-6 w-full" style={{ width: 'min(90vw, 500px)' }}>
                <h1 className="text-4xl font-bold text-center mb-4 text-neon-green neon-text tracking-wider">
                    贪吃蛇大作战
                </h1>

                <div className="flex items-center justify-between bg-gray-800/80 p-4 rounded-xl shadow-lg border border-gray-700 backdrop-blur-sm">
                    {/* Public Info */}
                    <div className="flex flex-col gap-1">
                        <div className="text-sm text-gray-300 flex items-center gap-2 font-medium">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            {currentUser?.username || '游客'}
                        </div>
                        <div className="text-xs text-gray-500 font-mono">
                            最高分 <span className="text-yellow-400 font-bold ml-1">{currentUser?.highScore || 0}</span>
                        </div>
                    </div>

                    {/* Current Score */}
                    <div className="flex flex-col items-center absolute left-1/2 -translate-x-1/2">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-[-2px]">当前得分</span>
                        <span className="text-3xl font-black text-white leading-none">{score}</span>
                    </div>

                    {/* Actions */}
                    <div>
                        <button
                            onClick={logout}
                            className="px-4 py-2 text-xs font-bold bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg border border-red-500/20 transition-all hover:scale-105 active:scale-95"
                        >
                            {currentUser?.isGuest ? '结束' : '退出'}
                        </button>
                    </div>
                </div>
            </div>

            <div
                className="relative bg-gray-800 border-4 border-gray-700 shadow-2xl rounded-lg overflow-hidden"
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                    gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
                    width: 'min(90vw, 500px)',
                    height: 'min(90vw, 500px)',
                }}
            >
                {/* Render Snake */}
                {/* 渲染蛇 */}
                {snake.map((segment, index) => {
                    const isHead = index === 0;
                    let rotation = 0;

                    if (isHead && snake.length > 1) {
                        const next = snake[1];
                        if (segment.x > next.x) rotation = 90;      // Right
                        else if (segment.x < next.x) rotation = -90; // Left
                        else if (segment.y > next.y) rotation = 180; // Down
                        else rotation = 0;                           // Up
                    }

                    // Gradient color: Green (140) to Blue (220)
                    const hue = 140 + (index / snake.length) * 80;

                    return (
                        <div
                            key={`${segment.x}-${segment.y}-${index}`}
                            style={{
                                gridColumnStart: segment.x + 1,
                                gridRowStart: segment.y + 1,
                                backgroundColor: `hsl(${hue}, 80%, 50%)`,
                                borderRadius: isHead ? '8px 8px 4px 4px' : '30%',
                                transform: isHead ? `rotate(${rotation}deg)` : 'scale(0.95)',
                                zIndex: snake.length - index,
                            }}
                            className={`w-full h-full flex items-center justify-center transition-all duration-100 ${isHead ? 'shadow-lg relative' : ''}`}
                        >
                            {isHead && (
                                <>
                                    <div className="absolute top-[20%] left-[20%] w-[20%] h-[20%] bg-white rounded-full">
                                        <div className="absolute top-[30%] left-[30%] w-[40%] h-[40%] bg-black rounded-full" />
                                    </div>
                                    <div className="absolute top-[20%] right-[20%] w-[20%] h-[20%] bg-white rounded-full">
                                        <div className="absolute top-[30%] left-[30%] w-[40%] h-[40%] bg-black rounded-full" />
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}

                {/* 渲染食物 */}
                <div
                    style={{
                        gridColumnStart: food.x + 1,
                        gridRowStart: food.y + 1,
                    }}
                    className="w-full h-full flex items-center justify-center text-xl shadow-lg pulse-animation"
                >
                    {food.type || '🍎'}
                </div>

                {/* 游戏结束遮罩 */}
                {gameOver && (
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50">
                        <h2 className="text-5xl font-bold text-red-500 mb-4">游戏结束</h2>
                        <p className="text-2xl mb-6">最终得分: {score}</p>
                        <button
                            onClick={resetGame}
                            className="px-6 py-3 bg-white text-black font-bold text-xl rounded-full hover:bg-gray-200 hover:scale-105 transition-transform"
                        >
                            再玩一次
                        </button>
                    </div>
                )}

                {/* 暂停遮罩 */}
                {isPaused && !gameOver && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-40">
                        <h2 className="text-4xl font-bold text-white">暂停</h2>
                    </div>
                )}
            </div>

            <div className="mt-6 text-gray-400 text-sm">
                使用方向键移动 • 空格键暂停
            </div>
        </div>
    );
};

export default SnakeGame;
