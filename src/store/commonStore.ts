// MODULE
import { create } from 'zustand';
// TYPE
type UseHostnameState = {
  useHostname: boolean;
  setUseHostname: (useHostname: boolean) => void;
};

export const useHostnameStore = create<UseHostnameState>((set) => ({
  useHostname: false,
  setUseHostname: (status) => set({ useHostname: status }),
}));
