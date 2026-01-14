"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Candidate } from "@/types";

interface CandidateContextType {
    candidates: Candidate[];
    addCandidate: (candidate: Omit<Candidate, "id" | "createdAt">) => void;
    updateCandidate: (id: string, updatedData: Partial<Candidate>) => void;
    deleteCandidate: (id: string) => void;
}

const CandidateContext = createContext<CandidateContextType | undefined>(undefined);

export function CandidateProvider({ children }: { children: React.ReactNode }) {
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem("candidates");
        if (stored) {
            try {
                setCandidates(JSON.parse(stored));
            } catch (error) {
                console.error("Failed to parse candidates", error);
            }
        }
        setIsLoading(false);
    }, []);

    // Save to localStorage whenever candidates change
    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem("candidates", JSON.stringify(candidates));
        }
    }, [candidates, isLoading]);

    const addCandidate = (candidateData: Omit<Candidate, "id" | "createdAt">) => {
        const newCandidate: Candidate = {
            ...candidateData,
            id: crypto.randomUUID(),
            createdAt: Date.now(),
        };
        setCandidates((prev) => [newCandidate, ...prev]);
    };

    const updateCandidate = (id: string, updatedData: Partial<Candidate>) => {
        setCandidates((prev) =>
            prev.map((candidate) =>
                candidate.id === id ? { ...candidate, ...updatedData } : candidate
            )
        );
    };

    const deleteCandidate = (id: string) => {
        setCandidates((prev) => prev.filter((c) => c.id !== id));
    };

    return (
        <CandidateContext.Provider value={{ candidates, addCandidate, updateCandidate, deleteCandidate }}>
            {children}
        </CandidateContext.Provider>
    );
}

export function useCandidates() {
    const context = useContext(CandidateContext);
    if (context === undefined) {
        throw new Error("useCandidates must be used within a CandidateProvider");
    }
    return context;
}
