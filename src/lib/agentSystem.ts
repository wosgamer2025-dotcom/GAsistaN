import { get, set } from 'idb-keyval';


export interface Agent {
    id: string;
    name: string;
    role: 'planner' | 'tracker' | 'email' | 'calendar' | 'researcher' | 'notes' | 'automation';
    status: 'idle' | 'busy' | 'offline';
}


export interface AgentTask {
    id: string;
    agentId: string;
    input: string;
    status: 'queued' | 'processing' | 'done' | 'failed';
}


export const coordinateAgents = async (task: string) => {
    console.log('Ajanlar koordine ediliyor:', task);
};


export const initializeAgentSystem = () => {
    console.log('Agent sistemi başlatıldı.');
};





















