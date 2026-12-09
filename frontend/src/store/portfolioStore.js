import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Storage that never throws (private mode, blocked storage, etc.).
const safeStorage = {
  getItem: (k) => { try { return window.localStorage.getItem(k); } catch { return null; } },
  setItem: (k, v) => { try { window.localStorage.setItem(k, v); } catch { /* ignore */ } },
  removeItem: (k) => { try { window.localStorage.removeItem(k); } catch { /* ignore */ } }
};

const usePortfolioStore = create(
  persist(
    (set) => ({
      // Which "Who's watching?" profile is active: recruiter | pm | engineer | explorer
      role: null,
      setRole: (role) => set({ role }),
      clearRole: () => set({ role: null }),

      // "My List": saved by the visitor, kept between visits
      myList: [],
      toggleMyList: (item) => set((state) => ({
        myList: state.myList.some((i) => i.id === item.id)
          ? state.myList.filter((i) => i.id !== item.id)
          : [...state.myList, item]
      })),

      // Detail pop-up (experience / project / award)
      detail: null,
      openDetail: (detail) => set({ detail }),
      closeDetail: () => set({ detail: null }),

      // Active nav item
      activeNav: 'home',
      setActiveNav: (activeNav) => set({ activeNav })
    }),
    {
      name: 'manaswin-portfolio',
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => ({ role: s.role, myList: s.myList })
    }
  )
);

export default usePortfolioStore;
