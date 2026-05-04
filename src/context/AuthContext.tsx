"use client";

import { createContext, useEffect, useState } from "react";
import { User } from "@/types";

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (user: User, token: string) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "auth";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // 🔹 Cargar desde localStorage al iniciar
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (stored) {
            const parsed = JSON.parse(stored);
            setUser(parsed.user);
            setToken(parsed.token);
        }

        setLoading(false);
    }, []);

    // 🔹 Guardar en localStorage cuando cambie
    useEffect(() => {
        if (user && token) {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({ user, token })
            );
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, [user, token]);

    const login = (user: User, token: string) => {
        setUser(user);
        setToken(token);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
    };

    // Evita render mientras hidrata
    if (loading) return null;

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};