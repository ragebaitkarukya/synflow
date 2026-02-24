import { create } from 'zustand';

interface FocusState {
    isFocusModeActive: boolean;
    fatigueScore: number;
    triggerFocusMode: () => void;
    updateFatigueScore: (score: number) => void;
    reset: () => void;
}

export const useFocusStore = create<FocusState>((set) => ({
    isFocusModeActive: false,
    fatigueScore: 0,
    triggerFocusMode: () => set({ isFocusModeActive: true }),
    updateFatigueScore: (score) => set((state) => {
        // Arbitrary threshold mapping for MVP:
        if (score > 50 && !state.isFocusModeActive) {
            return { fatigueScore: score, isFocusModeActive: true };
        }
        return { fatigueScore: score };
    }),
    reset: () => set({ isFocusModeActive: false, fatigueScore: 0 })
}));
