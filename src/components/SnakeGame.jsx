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
                className="relative bg-gray-800 border-4 border-gray-700 shadow-2xl rounded-xl overflow-hidden"
                style={{
                    width: 'min(90vw, 500px)',
                    height: 'min(90vw, 500px)',
                }}
            >
                <svg
                    viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
                    className="w-full h-full block"
                    preserveAspectRatio="xMidYMid meet"
                >
                    <defs>
                        <pattern id="gridPattern" width="1" height="1" patternUnits="userSpaceOnUse">
                            <rect width="1" height="1" fill="#1f2937" />
                            <path d="M 1 0 L 0 0 0 1" fill="none" stroke="#374151" strokeWidth="0.05" />
                        </pattern>
                        <radialGradient id="foodGlow">
                            <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Background Grid */}
                    <rect x="0" y="0" width={GRID_SIZE} height={GRID_SIZE} fill="url(#gridPattern)" />

                    {/* Render Food */}
                    <g transform={`translate(${food.x}, ${food.y})`}>
                        {/* Glow effect */}
                        <circle cx="0.5" cy="0.5" r="0.4" fill="url(#foodGlow)" className="animate-pulse" />

                        {/* Food Emoji via SVG Text */}
                        <text
                            x="0.5"
                            y="0.75" // Adjusted for visual centering
                            fontSize="0.8"
                            textAnchor="middle"
                            className="select-none"
                            style={{ filter: 'drop-shadow(0px 2px 2px rgba(0,0,0,0.3))' }}
                        >
                            {food.type || '🍎'}
                        </text>
                        {/* SVG Animation for Food */}
                        <animateTransform
                            attributeName="transform"
                            type="scale"
                            values="1; 1.1; 1"
                            dur="2s"
                            repeatCount="indefinite"
                            additive="sum"
                            origin={`${food.x + 0.5} ${food.y + 0.5}`}
                        />
                    </g>

                    {/* Render Snake */}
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

                        // Gradient color logic
                        const hue = 140 + (index / snake.length) * 80;
                        const fillColor = `hsl(${hue}, 80%, 50%)`;

                        return (
                            <g key={`${segment.x}-${segment.y}-${index}`}>
                                {isHead ? (
                                    // Complex SVG Head
                                    <g transform={`translate(${segment.x + 0.5}, ${segment.y + 0.5}) rotate(${rotation})`}>
                                        <rect
                                            x="-0.48"
                                            y="-0.48"
                                            width="0.96"
                                            height="0.96"
                                            rx="0.3"
                                            fill={fillColor}
                                            filter="drop-shadow(0px 4px 4px rgba(0,0,0,0.3))"
                                        />
                                        {/* Eyes */}
                                        <circle cx="-0.2" cy="-0.2" r="0.12" fill="white" />
                                        <circle cx="-0.2" cy="-0.2" r="0.06" fill="black" />

                                        <circle cx="0.2" cy="-0.2" r="0.12" fill="white" />
                                        <circle cx="0.2" cy="-0.2" r="0.06" fill="black" />
                                    </g>
                                ) : (
                                    // Body Segment
                                    <rect
                                        x={segment.x + 0.05}
                                        y={segment.y + 0.05}
                                        width="0.9"
                                        height="0.9"
                                        rx="0.25"
                                        fill={fillColor}
                                        stroke="rgba(0,0,0,0.1)"
                                        strokeWidth="0.05"
                                    />
                                )}
                            </g>
                        );
                    })}
                </svg>

                {/* Game Over Overlay */}
                {gameOver && (
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50 backdrop-blur-sm">
                        <h2 className="text-5xl font-bold text-red-500 mb-4 drop-shadow-lg">游戏结束</h2>
                        <p className="text-2xl mb-6 text-gray-200">最终得分: {score}</p>
                        <button
                            onClick={resetGame}
                            className="px-8 py-3 bg-white text-black font-bold text-xl rounded-full hover:bg-gray-200 hover:scale-105 transition-transform shadow-xl"
                        >
                            再玩一次
                        </button>
                    </div>
                )}

                {/* Pause Overlay */}
                {isPaused && !gameOver && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-40 backdrop-blur-sm">
                        <h2 className="text-4xl font-bold text-white tracking-widest drop-shadow-md">暂停</h2>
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
