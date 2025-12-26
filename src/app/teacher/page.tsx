"use client";

import { useState } from "react";
import { ContextFeed } from "@/components/teacher/ContextFeed";
import { SwipeCall } from "@/components/teacher/SwipeCall";
import { QuickOccurrence } from "@/components/teacher/QuickOccurrence";
import { ListChecks, Home, MessageSquare } from "lucide-react";

export default function TeacherPage() {
    const [activeTab, setActiveTab] = useState<'feed' | 'call'>('feed');
    const [showOccurrence, setShowOccurrence] = useState(false);

    return (
        <div className="bg-platinum min-h-screen pb-20">

            {/* Content Switcher */}
            {activeTab === 'feed' ? (
                <ContextFeed />
            ) : (
                <SwipeCall />
            )}

            {/* Floating Action / Navigation Bar */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-titanium-100 p-2 pb-6 px-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                <div className="flex justify-around items-center max-w-md mx-auto">

                    <button
                        onClick={() => setActiveTab('feed')}
                        className={`flex flex-col items-center gap-1 ${activeTab === 'feed' ? 'text-karteira-orange' : 'text-titanium-400'}`}
                    >
                        <Home className="w-6 h-6" />
                        <span className="text-[10px] font-medium">Hoje</span>
                    </button>

                    {/* Large Action Button */}
                    <button
                        onClick={() => setActiveTab('call')}
                        className="relative -top-6 bg-titanium-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-titanium-900/20 active:scale-95 transition-transform"
                    >
                        <ListChecks className="w-7 h-7" />
                    </button>

                    <button
                        onClick={() => setShowOccurrence(true)}
                        className="flex flex-col items-center gap-1 text-titanium-400 hover:text-karteira-orange transition-colors"
                    >
                        <MessageSquare className="w-6 h-6" />
                        <span className="text-[10px] font-medium">Ocorrência</span>
                    </button>
                </div>
            </div>

            {showOccurrence && <QuickOccurrence onClose={() => setShowOccurrence(false)} />}
        </div>
    );
}
