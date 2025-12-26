"use client";

import { useState } from "react";
import { Mic, Tag, Send, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { MOCK_STUDENTS } from "@/lib/mock-data";

export function QuickOccurrence({ onClose }: { onClose: () => void }) {
    const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
    const [isRecording, setIsRecording] = useState(false);

    return (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-200">
            <Card className="w-full max-w-md bg-white rounded-2xl shadow-2xl relative overflow-hidden">

                <div className="bg-titanium-50 p-4 flex justify-between items-center border-b border-titanium-100">
                    <h2 className="font-bold text-titanium-900 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        Nova Ocorrência
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-titanium-200 rounded-full transition-colors">
                        <X className="w-5 h-5 text-titanium-500" />
                    </button>
                </div>

                <CardContent className="p-4 space-y-6">

                    {/* Step 1: Who? */}
                    <div>
                        <label className="text-xs font-bold text-titanium-400 uppercase tracking-wider mb-2 block">Aluno Envolvido</label>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {MOCK_STUDENTS.map(student => (
                                <button
                                    key={student.id}
                                    onClick={() => setSelectedStudent(student.id)}
                                    className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-full border transition-all ${selectedStudent === student.id
                                            ? 'bg-titanium-800 text-white border-titanium-800'
                                            : 'bg-white text-titanium-600 border-titanium-200 hover:border-titanium-400'
                                        }`}
                                >
                                    <div className="w-6 h-6 rounded-full bg-titanium-200 flex items-center justify-center text-xs font-bold">
                                        {student.name.charAt(0)}
                                    </div>
                                    <span className="text-sm font-medium">{student.name.split(' ')[0]}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Step 2: What? (Voice First) */}
                    <div className="relative">
                        <label className="text-xs font-bold text-titanium-400 uppercase tracking-wider mb-2 block">Relato (Voice-to-Text)</label>
                        <button
                            onClick={() => setIsRecording(!isRecording)}
                            className={`w-full py-8 border-2 border-dashed rounded-xl flex flex-col items-center gap-2 transition-colors ${isRecording
                                    ? 'border-red-500 bg-red-50 text-red-600'
                                    : 'border-titanium-200 hover:border-karteira-orange hover:bg-orange-50/50 text-titanium-400 hover:text-karteira-orange'
                                }`}
                        >
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isRecording ? 'bg-red-100 animate-pulse' : 'bg-titanium-100'}`}>
                                <Mic className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-medium">
                                {isRecording ? "Gravando... (Toque para parar)" : "Toque para gravar o relato"}
                            </span>
                        </button>
                    </div>

                    {/* Step 3: Tags */}
                    <div>
                        <div className="flex flex-wrap gap-2">
                            {['#Indisciplina', '#Agressão', '#Material', '#Celular'].map(tag => (
                                <span key={tag} className="px-2 py-1 bg-titanium-50 text-titanium-500 rounded text-xs border border-titanium-100">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <button className="w-full py-3 bg-karteira-orange text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-karteira-neon transition-colors">
                        <Send className="w-4 h-4" />
                        Registrar Ocorrência
                    </button>

                </CardContent>
            </Card>
        </div>
    );
}
