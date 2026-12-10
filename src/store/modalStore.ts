// MODULE
import { create } from 'zustand';
// TYPE
type UseExtraState = {
  useExtra: number;
  setUseExtra: (useExtra: number) => void;
};

export const useExtraStore = create<UseExtraState>((set) => ({
  useExtra: -1,
  setUseExtra: (status) => set({ useExtra: status }),
}));
