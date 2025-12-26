"use client";

import { useState } from "react";
import { Check, X, Undo2 } from "lucide-react";
import { MOCK_STUDENTS, MOCK_SESSIONS } from "@/lib/mock-data";
import { Student } from "@/lib/types";
import { Card } from "@/components/ui/card";

// Note: In a real environment with framer-motion installed, 
// we would import { motion, useMotionValue, useTransform } from "framer-motion";

export function SwipeCall() {
    const [students, setStudents] = useState(MOCK_STUDENTS);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [history, setHistory] = useState<{ studentId: string, status: 'P' | 'A' }[]>([]);

    const currentStudent = students[currentIndex];
    const isFinished = currentIndex >= students.length;

    const handleAttendance = (status: 'PRESENT' | 'ABSENT') => {
        // Save to history for undo
        setHistory(prev => [...prev, { studentId: currentStudent.id, status: status === 'PRESENT' ? 'P' : 'A' }]);

        // Optimistic UI update
        console.log(`Marked ${currentStudent.name} as ${status}`);

        // Haptic feedback (if supported)
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(50);
        }

        // Move next
        setCurrentIndex(prev => prev + 1);
    };

    const handleUndo = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            setHistory(prev => prev.slice(0, -1));
        }
    };

    if (isFinished) {
        return (
            <div className="p-6 text-center animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-titanium-900 mb-2">Chamada Finalizada!</h2>
                <p className="text-titanium-500 mb-6">Todos os {students.length} alunos foram registrados.</p>
                <button className="w-full py-3 bg-titanium-900 text-white rounded-lg font-medium">
                    Ir para Resumo
                </button>
            </div>
        );
    }

    return (
        <div className="relative h-[60vh] w-full max-w-sm mx-auto flex flex-col items-center justify-center p-4">

            {/* Progress Bar */}
            <div className="absolute top-0 w-full px-4 flex gap-1">
                {students.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-1 flex-1 rounded-full transition-colors ${idx < currentIndex ? 'bg-karteira-orange' : 'bg-titanium-200'
                            }`}
                    />
                ))}
            </div>

            {/* The Stacked Cards (Simulated) */}
            <div className="relative w-full aspect-[3/4] mt-8">
                {/* Next Card (Background) */}
                {students[currentIndex + 1] && (
                    <Card className="absolute top-4 left-0 w-full h-full scale-95 opacity-50 bg-white border-titanium-100 z-0">
                        {/* Abstract placeholder */}
                        <div className="h-full w-full bg-titanium-50" />
                    </Card>
                )}

                {/* Active Card */}
                <Card className="absolute top-0 left-0 w-full h-full bg-white shadow-xl z-10 flex flex-col overflow-hidden border-2 border-transparent transition-transform hover:scale-[1.02]">
                    <div className="h-3/5 bg-titanium-100 relative">
                        {/* Avatar Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-titanium-300 select-none">
                            {currentStudent.name.charAt(0)}
                        </div>
                        {/* Risk Tag */}
                        {currentStudent.riskLevel === 'HIGH' && (
                            <div className="absolute top-4 right-4 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                Risco Alto
                            </div>
                        )}
                    </div>

                    <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-titanium-900 leading-tight">
                                {currentStudent.name}
                            </h2>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {currentStudent.tags.map(tag => (
                                    <span key={tag} className="px-2 py-1 bg-titanium-100 text-titanium-600 rounded text-xs">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <p className="text-xs text-titanium-400 text-center">
                            Deslize para avaliar
                        </p>
                    </div>
                </Card>
            </div>

            {/* Controls */}
            <div className="mt-8 flex gap-6 items-center">
                <button
                    onClick={() => handleAttendance('ABSENT')}
                    className="w-16 h-16 rounded-full bg-white border-2 border-titanium-100 text-red-500 shadow-sm flex items-center justify-center hover:bg-red-50 transition-colors"
                >
                    <X className="w-8 h-8" />
                </button>

                {currentIndex > 0 && (
                    <button
                        onClick={handleUndo}
                        className="w-10 h-10 rounded-full bg-titanium-50 text-titanium-400 flex items-center justify-center"
                    >
                        <Undo2 className="w-5 h-5" />
                    </button>
                )}

                <button
                    onClick={() => handleAttendance('PRESENT')}
                    className="w-16 h-16 rounded-full bg-karteira-orange text-white shadow-lg shadow-orange-200 flex items-center justify-center hover:bg-karteira-neon transition-colors"
                >
                    <Check className="w-8 h-8" />
                </button>
            </div>

        </div>
    );
}
