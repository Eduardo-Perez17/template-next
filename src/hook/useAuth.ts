"use client";

import { useContext } from "react";

// Context
import { AuthContext } from "@/context";

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
};