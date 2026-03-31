import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DiscoveryState {
    currentStep: number;
    answers: Record<string, string | string[]>;
    recommendedCourses: any[];
    selectedCourseId: string | null;
    setAnswer: (questionId: string, answer: string | string[]) => void;
    setRecommendedCourses: (courses: any[]) => void;
    setSelectedCourseId: (courseId: string | null) => void;
    nextStep: () => void;
    prevStep: () => void;
    reset: () => void;
}

export const useDiscoveryStore = create<DiscoveryState>()(
    persist(
        (set) => ({
            currentStep: 0,
            answers: {},
            recommendedCourses: [],
            selectedCourseId: null,
            setAnswer: (id, answer) =>
                set((state) => ({
                    answers: { ...state.answers, [id]: answer }
                })),
            setRecommendedCourses: (courses) => set({ recommendedCourses: courses }),
            setSelectedCourseId: (id) => set({ selectedCourseId: id }),
            nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
            prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
            reset: () => set({ currentStep: 0, answers: {}, recommendedCourses: [], selectedCourseId: null }),
        }),
        {
            name: 'aiviio-discovery-storage',
        }
    )
);
