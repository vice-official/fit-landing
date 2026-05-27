export type Gender = 'male' | 'female';
export type Goal = 'loss' | 'maintain' | 'gain';
export type Tab = 'gym' | 'home' | 'street';

export interface Kbju {
    kcal: number;
    protein: number;
    fat: number;
    carbs: number;
}

export interface ExerciseDay {
    dayTitle: string;
    list: string[];
}

export interface DynamicProgram {
    title: string;
    description: string;
    days: ExerciseDay[];
}