"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Calendar, CheckSquare, GraduationCap, Infinity } from "lucide-react";

/**
 * ProfessorDesktopDashboard
 * 
 * Layout: Split Screen
 * - Top: 4 Action Cards (Attendance, Planning W, Planning Q, Assessment)
 * - Bottom: Full Calendar
 */
export function ProfessorDesktopDashboard() {
    const [activeModule, setActiveModule] = useState<'ATTENDANCE' | 'PLAN_WEEK' | 'PLAN_QUARTER' | 'GRADES' | null>(null);

    // --- MOCK DATA ---
    const activeCards = [
        { id: 'ATTENDANCE', title: 'Diário de Classe', icon: CheckSquare, color: 'bg-karteira-orange', meta: '8º Ano B - Agora' },
        { id: 'PLAN_WEEK', title: 'Plan. Semanal', icon: Calendar, color: 'bg-praksis-purple', meta: 'Pendente: 22/Dez' },
        { id: 'PLAN_QUARTER', title: 'Plan. Trimestral', icon: BookOpen, color: 'bg-titanium-600', meta: 'Definir Metas Q1' },
        { id: 'GRADES', title: 'Avaliações', icon: GraduationCap, color: 'bg-emerald-600', meta: '3 Pendentes' },
    ];

    return (
        <div className="h-screen flex flex-col bg-platinum overflow-hidden">

            {/* Top Half: Action Deck (40%) */}
            <div className="h-[40%] bg-white border-b border-titanium-200 p-6">
                <h1 className="text-xl font-bold text-titanium-800 mb-6">Painel de Ação</h1>

                <div className="grid grid-cols-4 gap-6 h-[80%]">
                    {activeCards.map((card) => (
                        <button
                            key={card.id}
                            onClick={() => setActiveModule(card.id as any)}
                            className="group relative flex flex-col justify-between p-6 rounded-2xl border border-titanium-100 hover:shadow-lg transition-all text-left bg-titanium-50 hover:bg-white"
                        >
                            <div className={`w-12 h-12 rounded-xl ${card.color} text-white flex items-center justify-center mb-4 shadow-md`}>
                                <card.icon className="w-6 h-6" />
                            </div>

                            <div>
                                <span className="text-xs font-bold uppercase text-titanium-400 tracking-wider block mb-1">{card.meta}</span>
                                <h3 className="text-2xl font-bold text-titanium-900 leading-tight group-hover:text-karteira-orange transition-colors">
                                    {card.title}
                                </h3>
                            </div>

                            {/* Hover Effect */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-karteira-orange/20 rounded-2xl transition-all" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Bottom Half: Calendar / Timeline (60%) */}
            <div className="flex-1 bg-platinum p-6 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-titanium-700">Linha do Tempo (Agenda)</h2>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 bg-white border border-titanium-200 rounded text-sm">Dia</button>
                        <button className="px-3 py-1 bg-titanium-800 text-white border border-titanium-800 rounded text-sm">Semana</button>
                    </div>
                </div>

                <div className="flex-1 bg-white rounded-xl border border-titanium-200 shadow-sm relative overflow-y-auto">
                    {/* Mock Calendar Grid */}
                    <div className="grid grid-cols-6 h-full divide-x divide-titanium-100 min-w-[800px]">
                        {/* Hour Column */}
                        <div className="col-span-1 bg-titanium-50 p-4 space-y-12 text-xs text-titanium-400 font-bold text-right border-r border-titanium-200">
                            <div>07:00</div>
                            <div>08:00</div>
                            <div>09:00</div>
                            <div>10:00 (Intervalo)</div>
                            <div>11:00</div>
                        </div>

                        {/* Days/Classes */}
                        {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'].map((day, i) => (
                            <div key={day} className="col-span-1 relative p-2">
                                <div className="text-center text-sm font-bold text-titanium-600 mb-4">{day}</div>

                                {/* Mock Event */}
                                {i === 0 && (
                                    <div className="absolute top-20 left-2 right-2 h-24 bg-orange-100 border-l-4 border-karteira-orange rounded p-2 text-xs">
                                        <strong className="text-orange-900 block">8º Ano B</strong>
                                        <span className="text-orange-700">Matemática</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
}
