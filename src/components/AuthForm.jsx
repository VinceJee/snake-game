import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const { login, register, loginAsGuest } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isLogin) {
                login(username, password);
            } else {
                if (password !== confirmPassword) {
                    throw new Error('两次输入的密码不一致');
                }
                register(username, password);
            }
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white font-sans">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700">
                <h1 className="text-4xl font-bold text-center mb-6 text-neon-green neon-text">
                    {isLogin ? '欢迎回来' : '加入游戏'}
                </h1>

                {error && (
                    <div className="bg-red-500/20 text-red-500 p-3 rounded-lg mb-4 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">
                            用户名
                        </label>
                        <input
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-white"
                            placeholder="请输入用户名"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">
                            密码
                        </label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-white"
                            placeholder="请输入密码"
                        />
                    </div>

                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">
                                确认密码
                            </label>
                            <input
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-white"
                                placeholder="请再次输入密码"
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg transition-all transform hover:scale-[1.02] shadow-lg"
                    >
                        {isLogin ? '登录' : '注册'}
                    </button>
                </form>

                <div className="mt-6 flex flex-col gap-4">
                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-gray-600"></div>
                        <span className="flex-shrink mx-4 text-gray-500 text-sm">或</span>
                        <div className="flex-grow border-t border-gray-600"></div>
                    </div>

                    <button
                        onClick={loginAsGuest}
                        className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-all"
                    >
                        游客试玩
                    </button>

                    <p className="text-center text-gray-400 text-sm mt-4">
                        {isLogin ? "还没有账号？ " : '已有账号？ '}
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                                setUsername('');
                                setUsername('');
                                setPassword('');
                                setConfirmPassword('');
                            }}
                            className="text-green-400 hover:text-green-300 font-semibold underline"
                        >
                            {isLogin ? '注册' : '登录'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;
