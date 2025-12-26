import { ClassSession, Student } from "./types";

export const MOCK_STUDENTS: Student[] = [
    { id: '1', name: 'Ana Beatriz da Silva', riskLevel: 'LOW', tags: ['Participativo'] },
    { id: '2', name: 'Bruno Henrique Souza', riskLevel: 'HIGH', tags: ['Risco Evasão'] },
    { id: '3', name: 'Carlos Eduardo Lima', riskLevel: 'MEDIUM', tags: ['Disperso'] },
    { id: '4', name: 'Daniela Alcantara', riskLevel: 'LOW', tags: ['Liderança'] },
    { id: '5', name: 'Eduardo Mello', riskLevel: 'LOW', tags: [] },
];

export const MOCK_SESSIONS: ClassSession[] = [
    {
        id: 's1',
        subject: 'Matemática',
        className: '8º Ano B',
        room: 'Sala 04',
        startTime: '08:00',
        endTime: '08:50',
        status: 'LIVE',
        topic: 'Equações de 2º Grau (Intro)'
    },
    {
        id: 's2',
        subject: 'Matemática',
        className: '9º Ano A',
        room: 'Sala 02',
        startTime: '08:55',
        endTime: '09:45',
        status: 'UPCOMING',
        topic: 'Teorema de Pitágoras'
    }
];

export const MOCK_BRIEFING = [
    { type: 'info', text: 'Reunião pedagógica hoje às 17h.' },
    { type: 'alert', text: 'Aluno Bruno (8º B) retornou de licença médica.' }
];
