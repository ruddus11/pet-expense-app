import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Pet, Expense, Budget, Recurring } from '../types'
import { buildRecurringExpenses } from '../types'
import { Storage } from '@apps-in-toss/web-framework'

const aitStorage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      const val = await Storage.getItem(key)
      if (val !== null && val !== undefined) return val
    } catch {}
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await Storage.setItem(key, value)
      return
    } catch {}
    try {
      localStorage.setItem(key, value)
    } catch {}
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await Storage.removeItem(key)
      return
    } catch {}
    try {
      localStorage.removeItem(key)
    } catch {}
  },
}

function genId(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return Date.now().toString(36) + Math.random().toString(36).slice(2)
  }
}

const PRIMARY_PET_ID = '1'

const INITIAL_PET: Pet = {
  id: PRIMARY_PET_ID,
  name: '',
  species: '',
  breed: '',
  birthday: '',
  gender: '',
}

// ── Sample (demo) data ────────────────────────────────────────
// Shown on a fresh install so the app looks populated; wiped the
// moment the user records their own first expense.
const SAMPLE_BUDGET: Budget = {
  total: 350000,
  food: 100000, vet: 100000, groom: 50000, toys: 50000, insurance: 30000, training: 20000,
}

function sampleExpenses(): Expense[] {
  const ym = new Date().toISOString().slice(0, 7)
  const mk = (day: number, category: Expense['category'], amount: number, memo: string, n: number): Expense => ({
    id: `sample-${n}`, petId: PRIMARY_PET_ID, category, amount, date: `${ym}-${String(day).padStart(2, '0')}`, memo, sample: true,
  })
  return [
    mk(2, 'food', 45000, '사료 정기구매', 1),
    mk(5, 'vet', 38000, '예방접종', 2),
    mk(9, 'groom', 30000, '미용·목욕', 3),
    mk(12, 'food', 12000, '간식', 4),
    mk(16, 'toys', 18000, '장난감', 5),
    mk(20, 'insurance', 30000, '펫보험', 6),
  ]
}

export interface BackupData {
  version: number
  exportedAt: string
  pets: Pet[]
  expenses: Expense[]
  recurring: Recurring[]
  budget: Budget
}

interface PetStore {
  pets: Pet[]
  activePetId: string
  expenses: Expense[]
  recurring: Recurring[]
  budget: Budget
  onboarded: boolean
  hydrated: boolean
  usingSample: boolean

  // pet management
  setActivePet: (id: string) => void
  addPet: (pet: Omit<Pet, 'id'>) => string
  updatePet: (id: string, patch: Partial<Pet>) => void
  deletePet: (id: string) => void

  // expenses
  addExpense: (expense: Expense) => void
  updateExpense: (expense: Expense) => void
  deleteExpense: (id: string) => void

  // recurring
  addRecurring: (r: Omit<Recurring, 'id' | 'petId' | 'active'>) => void
  toggleRecurring: (id: string) => void
  deleteRecurring: (id: string) => void
  materializeRecurring: (ym: string) => void

  // misc
  updateBudget: (budget: Budget) => void
  setOnboarded: (v: boolean) => void
  resetPet: () => void
  importData: (data: Partial<BackupData>) => void
}

export const usePetStore = create<PetStore>()(
  persist(
    (set) => ({
      pets: [INITIAL_PET],
      activePetId: PRIMARY_PET_ID,
      expenses: sampleExpenses(),
      recurring: [],
      budget: SAMPLE_BUDGET,
      onboarded: false,
      hydrated: false,
      usingSample: true,

      setActivePet: (id) => set({ activePetId: id }),

      addPet: (pet) => {
        const id = genId()
        set((s) => ({ pets: [...s.pets, { ...pet, id }], activePetId: id }))
        return id
      },

      updatePet: (id, patch) =>
        set((s) => ({ pets: s.pets.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),

      deletePet: (id) =>
        set((s) => {
          if (s.pets.length <= 1) return s
          const pets = s.pets.filter((p) => p.id !== id)
          const activePetId = s.activePetId === id ? pets[0].id : s.activePetId
          return {
            pets,
            activePetId,
            expenses: s.expenses.filter((e) => e.petId !== id),
            recurring: s.recurring.filter((r) => r.petId !== id),
          }
        }),

      addExpense: (expense) =>
        set((s) => {
          // First real expense wipes all demo/sample data.
          const base = s.usingSample ? s.expenses.filter((e) => !e.sample) : s.expenses
          return {
            expenses: [{ ...expense, petId: expense.petId || s.activePetId }, ...base],
            usingSample: false,
          }
        }),

      updateExpense: (expense) =>
        set((s) => ({ expenses: s.expenses.map((e) => (e.id === expense.id ? { ...e, ...expense } : e)) })),

      deleteExpense: (id) => set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),

      addRecurring: (r) =>
        set((s) => ({
          recurring: [...s.recurring, { ...r, id: genId(), petId: s.activePetId, active: true }],
        })),

      toggleRecurring: (id) =>
        set((s) => ({
          recurring: s.recurring.map((r) => (r.id === id ? { ...r, active: !r.active } : r)),
        })),

      deleteRecurring: (id) =>
        set((s) => ({
          recurring: s.recurring.filter((r) => r.id !== id),
          expenses: s.expenses.filter((e) => e.recurringId !== id),
        })),

      materializeRecurring: (ym) =>
        set((s) => {
          const missing = buildRecurringExpenses(s.recurring, s.expenses, ym, s.activePetId)
          return missing.length ? { expenses: [...missing, ...s.expenses] } : s
        }),

      updateBudget: (budget) => set({ budget }),
      setOnboarded: (v) => set({ onboarded: v }),

      resetPet: () =>
        set({
          pets: [INITIAL_PET],
          activePetId: PRIMARY_PET_ID,
          expenses: sampleExpenses(),
          recurring: [],
          budget: SAMPLE_BUDGET,
          onboarded: false,
          usingSample: true,
        }),

      importData: (data) =>
        set((s) => ({
          pets: data.pets && data.pets.length ? data.pets : s.pets,
          activePetId: data.pets && data.pets.length ? data.pets[0].id : s.activePetId,
          expenses: data.expenses ?? s.expenses,
          recurring: data.recurring ?? s.recurring,
          budget: data.budget ?? s.budget,
          usingSample: false,
        })),
    }),
    {
      name: 'harufriend-storage-v1',
      version: 3,
      storage: createJSONStorage(() => aitStorage),
      partialize: (s) => ({
        pets: s.pets,
        activePetId: s.activePetId,
        expenses: s.expenses,
        recurring: s.recurring,
        budget: s.budget,
        onboarded: s.onboarded,
        usingSample: s.usingSample,
      }),
      migrate: (persisted: unknown, version: number) => {
        const state = (persisted ?? {}) as Record<string, unknown>
        // v0/v1 stored a single `pet`; convert to pets[] + activePetId.
        if (version < 2 && state.pet && !state.pets) {
          const pet = state.pet as Pet
          state.pets = [pet]
          state.activePetId = pet.id
          delete state.pet
        }
        if (!state.recurring) state.recurring = []
        // Existing users keep their own data — never inject sample data.
        if (version < 3 && state.usingSample === undefined) state.usingSample = false
        return state as unknown as PetStore
      },
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true
      },
    }
  )
)
