
export enum AppState {
    INPUT = 'INPUT',
    CHAT = 'CHAT',
}

export interface Message {
    role: 'user' | 'model';
    content: string;
}
