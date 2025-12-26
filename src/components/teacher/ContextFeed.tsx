"use client";

import { Bell, Calendar, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { MOCK_SESSIONS, MOCK_BRIEFING } from "@/lib/mock-data";

export function ContextFeed() {
    const currentSession = MOCK_SESSIONS[0]; // Logic would pick "Now"

    return (
        <div className="space-y-6">
            {/* Header */}
            <header className="flex justify-between items-center bg-white p-4 sticky top-0 z-10 shadow-sm">
                <div>
                    <h1 className="text-xl font-bold text-titanium-800">Olá, Professor Leonardo</h1>
                    <p className="text-sm text-titanium-400">Segunda, 22 Dez</p>
                </div>
                <button className="p-2 relative">
                    <Bell className="w-6 h-6 text-titanium-600" />
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-karteira-orange rounded-full border-2 border-white" />
                </button>
            </header>

            <div className="px-4 space-y-4">
                {/* The Briefing */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {MOCK_BRIEFING.map((b, i) => (
                        <div
                            key={i}
                            className={`flex-shrink-0 p-3 rounded-lg w-72 text-sm border-l-4 ${b.type === 'alert'
                                    ? 'bg-orange-50 border-karteira-orange text-orange-800'
                                    : 'bg-indigo-50 border-praksis-purple text-indigo-800'
                                }`}
                        >
                            {b.text}
                        </div>
                    ))}
                </div>

                {/* Current Class Card */}
                <div>
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-titanium-400 mb-2">Agora (08:00 - 08:50)</h2>
                    <Card className="border-l-4 border-l-karteira-orange overflow-hidden">
                        <CardContent className="p-5">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-titanium-900">{currentSession.className}</h3>
                                    <p className="text-titanium-500 font-medium">{currentSession.subject}</p>
                                </div>
                                <div className="bg-titanium-100 px-3 py-1 rounded-full text-xs font-bold text-titanium-600">
                                    {currentSession.status}
                                </div>
                            </div>

                            <div className="flex gap-4 text-sm text-titanium-600">
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    {currentSession.room}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {currentSession.startTime} - {currentSession.endTime}
                                </div>
                            </div>

                            {currentSession.topic && (
                                <div className="mt-4 pt-4 border-t border-titanium-100">
                                    <p className="text-xs text-titanium-400 mb-1">Conteúdo Previsto</p>
                                    <p className="text-sm font-medium">{currentSession.topic}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
