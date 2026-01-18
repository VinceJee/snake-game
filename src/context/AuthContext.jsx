import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    // Use lazy initialization to check localStorage immediately and avoid race conditions
    const [users, setUsers] = useState(() => {
        try {
            const stored = localStorage.getItem('snake_users');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error("Failed to load users", e);
            return [];
        }
    });

    // Load current session from local storage on mount
    useEffect(() => {
        // Simple session persistence
        try {
            const storedSession = JSON.parse(localStorage.getItem('snake_current_user'));
            if (storedSession) {
                setCurrentUser(storedSession);
            }
        } catch (e) {
            // Ignore session load error
        }
    }, []);

    // Save users to local storage whenever they change
    useEffect(() => {
        localStorage.setItem('snake_users', JSON.stringify(users));
    }, [users]);

    // Save current session
    useEffect(() => {
        if (currentUser) {
            localStorage.setItem('snake_current_user', JSON.stringify(currentUser));
        } else {
            localStorage.removeItem('snake_current_user');
        }
    }, [currentUser]);

    const register = (username, password) => {
        if (users.some((u) => u.username === username)) {
            throw new Error('用户名已存在');
        }
        const newUser = { username, password, highScore: 0 };
        setUsers([...users, newUser]);
        setCurrentUser(newUser); // Auto login
    };

    const login = (username, password) => {
        const user = users.find(
            (u) => u.username === username && u.password === password
        );
        if (!user) {
            throw new Error('用户名或密码错误');
        }
        setCurrentUser(user);
    };

    const loginAsGuest = () => {
        setCurrentUser({ username: '游客', isGuest: true, highScore: 0 });
    };

    const logout = () => {
        setCurrentUser(null);
    };

    const updateHighScore = (score) => {
        if (currentUser.isGuest) return; // Guests don't save score

        if (score > currentUser.highScore) {
            const updatedUser = { ...currentUser, highScore: score };
            setCurrentUser(updatedUser);
            setUsers(
                users.map((u) =>
                    u.username === updatedUser.username ? updatedUser : u
                )
            );
        }
    };

    return (
        <AuthContext.Provider
            value={{
                currentUser,
                register,
                login,
                loginAsGuest,
                logout,
                updateHighScore,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
