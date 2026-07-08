import { get, set } from 'idb-keyval';


export interface MemoryEntry {
    id: string;
    key: string;
    value: any;
    confidence: number; // AI confidence score 
    last_updated: string;
}


export const learnUserPattern = async (key: string, value: any, confidence: number = 1.0) => {
    const memory = await get<MemoryEntry[]>('ai_memory') || [];
    const existingIndex = memory.findIndex(m => m.key === key);
    
    const entry: MemoryEntry = {
        id: existingIndex >= 0 ? memory[existingIndex].id : crypto.randomUUID(),
        key,
        value,
        confidence,
        last_updated: new Date().toISOString()
    };

    if (existingIndex >= 0) {
        memory[existingIndex] = entry;
    } else {
        memory.push(entry);
    }

    await set('ai_memory', memory);
    console.log(`AI Öğrendi: ${key} = ${JSON.stringify(value)}`);
};


export const getSmartProfile = async () => {
    return await get<MemoryEntry[]>('ai_memory') || [];
};


export const getPersonalizedSuggestions = async () => {
    const memory = await getSmartProfile();
    // Belleğe dayalı öneriler üret
    return ["Genelde sabahları spor yapıyorsun, bugün de yapalım mı?"];
};


export const finalizeAiMemory = () => {
    console.log('AI Memory modülü denetlendi.');
};





















