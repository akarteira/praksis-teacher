export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';

// --- Student Core ---
export interface Student {
    id: string;
    name: string;
    avatarUrl?: string; // URL or placeholder
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
    tags: string[]; // e.g., 'TDAH', 'Leader'

    // Neurodiversity Extension
    neuroProfile?: {
        isNeurodivergent: boolean;
        condition?: 'ASD' | 'ADHD' | 'DYSLEXIA' | 'OTHER';
        visualSupportNeeds: boolean;
        crisisProtocol?: string;
    };

    medical?: {
        medications: Array<{ name: string; time: string; atSchool: boolean }>;
        emergencyContact: string;
    };
}

// --- Planning & Evaluation ---
export interface LessonPlan {
    id: string;
    date: string;
    topic: string;
    bnccSkills: string[];
    resources: string[]; // Links or Book Pages
    location: 'CLASSROOM' | 'LAB' | 'LIBRARY' | 'OUTDOORS';
    evaluationMethod: 'OBSERVATION' | 'TEST' | 'PROJECT' | 'HOMEWORK';
    notes?: string;
    status: 'DRAFT' | 'SUBMITTED' | 'APPROVED';
}

// --- SaaS Admin ---
export interface SchoolClient {
    id: string;
    name: string;
    totalStudents: number;
    attendanceHealth: number; // 0-100
    engagementScore: number; // 0-100
    status: 'ACTIVE' | 'INACTIVE' | 'CHURN_RISK';
}

// --- Legacy Types ---
export interface ClassSession {
    id: string;
    subject: string;
    className: string;
    startTime: string;
    endTime: string;
    room: string;
    topic?: string;
    status: 'UPCOMING' | 'LIVE' | 'COMPLETED';
}

export interface AttendanceRecord {
    studentId: string;
    sessionId: string;
    status: AttendanceStatus;
    timestamp: string;
}

export interface TeacherProfile {
    id: string;
    name: string;
    schoolId: string;
}
