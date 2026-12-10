// MODULE
import { create } from 'zustand';
// TYPE
type UseScrollState = {
  useScrollEffect: boolean;
  setUseScrollEffect: (useScrollEffect: boolean) => void;
};

export const useScrollStore = create<UseScrollState>((set) => ({
  useScrollEffect: false,
  setUseScrollEffect: (status) => set({ useScrollEffect: status }),
}));
