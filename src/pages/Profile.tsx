import { useState } from 'react'
import { SpiralRings, WashiTape, MarginLine, LINED_PAPER_BG, CategoryBadge } from '../components/ui'
import { PetManager } from '../components/Pets'
import { RecurringManager, RecurringEditSheet } from '../components/Recurring'
import { BackupSection } from '../components/Backup'
import { CATEGORY_OPTIONS, formatAmount } from '../types'
import type { Pet, Budget, Recurring, Expense } from '../types'
import type { BackupData } from '../store/usePetStore'

interface Props {
  pet: Pet
  pets: Pet[]
  activePetId: string
  budget: Budget
  recurring: Recurring[]
  allExpenses: Expense[]
  lastBackup: string | null
  onSwitchPet: (id: string) => void
  onOpenPetSheet: (v: false | null | Pet) => void
  onUpdateBudget: (budget: Budget) => void
  onAddRecurring: (r: Pick<Recurring, 'category' | 'amount' | 'day' | 'memo'>) => void
  onToggleRecurring: (id: string) => void
  onDeleteRecurring: (id: string) => void
  onExport: () => void
  onImport: (data: Partial<BackupData>) => void
  onResetPet: () => void
}

export default function ProfileScreen({ pets, activePetId, budget, recurring, allExpenses, lastBackup, onSwitchPet, onOpenPetSheet, onUpdateBudget, onAddRecurring, onToggleRecurring, onDeleteRecurring, onExport, onImport, onResetPet }: Props) {
  const [showSettings, setShowSettings] = useState(false)
  const [editBudget, setEditBudget] = useState(false)
  const [budgetForm, setBudgetForm] = useState(budget)
  const [recSheet, setRecSheet] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  function saveBudget() {
    const sum = CATEGORY_OPTIONS.reduce((acc, c) => acc + (parseInt(String(budgetForm[c.category]), 10) || 0), 0)
    onUpdateBudget({ ...budgetForm, total: sum || budgetForm.total })
    setEditBudget(false)
  }

  function closeSettings() {
    setShowSettings(false)
    setEditBudget(false)
    setConfirmReset(false)
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#FEF9F3' }}>

      <div style={{ background: '#FFFDF7', borderBottom: '2px solid #F0E4D4', flexShrink: 0 }}>
        <SpiralRings />
        <div style={{ padding: '10px 20px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 4, height: 18, background: '#FF6B4A', borderRadius: 2 }} />
            <span className="jua" style={{ fontSize: 16, color: '#2C1810' }}>프로필</span>
          </div>
          <button onClick={() => setShowSettings(true)} aria-label="설정"
            style={{ width: 34, height: 34, borderRadius: '50%', background: '#F5F0FF', border: '1.5px solid #E8DCF5', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#9333EA">
              <circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" />
            </svg>
          </button>
        </div>
      </div>

      <div className="scroll-area" style={{ flex: 1, overflowY: 'auto', padding: '14px 16px 20px' }}>
        {/* Profile content: pets */}
        <PetManager pets={pets} activePetId={activePetId} onSwitch={onSwitchPet}
          onAddPet={() => onOpenPetSheet(null)} onEditPet={(p) => onOpenPetSheet(p)} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 4, color: '#C0A888', fontSize: 12 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#C0A888"><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>
          오른쪽 위 점 3개에서 설정을 열 수 있어요
        </div>
      </div>

      {/* Settings sheet (hidden behind the 3-dot button) */}
      {showSettings && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 200, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div onClick={closeSettings} style={{ position: 'absolute', inset: 0, background: 'rgba(44,24,16,0.45)', backdropFilter: 'blur(3px)' }} />
          <div className="scroll-area" style={{ position: 'relative', background: '#FEF9F3', borderRadius: '26px 26px 0 0', paddingBottom: 30, zIndex: 1, animation: 'slideUp 0.3s cubic-bezier(0.34,1.1,0.64,1)', maxHeight: '92%', overflowY: 'auto', borderTop: '3px solid #F0E4D4' }}>
            <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10, paddingBottom: 6, position: 'relative' }}>
              <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)' }}>
                <WashiTape c1="#C8B8FF" c2="#DDD0FF" width={80} angle={0} />
              </div>
              <div style={{ width: 36, height: 4, borderRadius: 99, background: '#F0E4D4', position: 'relative', zIndex: 1, marginTop: 4 }} />
            </div>

            <div style={{ padding: '6px 16px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, padding: '0 4px' }}>
                <span className="jua" style={{ fontSize: 17, color: '#2C1810' }}>설정</span>
                <button onClick={closeSettings} style={{ width: 30, height: 30, borderRadius: '50%', background: '#F0E8D8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7A5C4A" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
                </button>
              </div>

              {/* Budget settings */}
              <div style={{ background: LINED_PAPER_BG, borderRadius: 16, padding: 16, marginBottom: 14, border: '1px solid #EBDCC6', boxShadow: '1px 3px 10px rgba(90,60,30,0.09)', position: 'relative', overflow: 'hidden' }}>
                <MarginLine />
                <div style={{ position: 'absolute', top: -6, right: 22 }}>
                  <WashiTape c1="#B8FFDA" c2="#D0FFE8" width={52} angle={1} />
                </div>
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span className="jua" style={{ fontSize: 14, color: '#2C1810' }}>월 예산 설정</span>
                  <button onClick={() => editBudget ? saveBudget() : (setBudgetForm(budget), setEditBudget(true))}
                    style={{ background: editBudget ? '#9333EA' : 'white', color: editBudget ? 'white' : '#9333EA', border: '2px solid #9333EA', borderRadius: 20, padding: '4px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                    {editBudget ? '저장' : '편집'}
                  </button>
                </div>
                {!editBudget ? (
                  <div style={{ position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 12, marginBottom: 12, borderBottom: '1px dashed #F0E4D4' }}>
                      <span style={{ fontSize: 13, color: '#7A5C4A' }}>총 월 예산</span>
                      <span className="jua" style={{ fontSize: 18, color: '#2C1810' }}>{formatAmount(budget.total)}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                      {CATEGORY_OPTIONS.map(cat => {
                        const amt = budget[cat.category] || 0
                        const p = budget.total > 0 ? amt / budget.total : 0
                        return (
                          <div key={cat.category} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <CategoryBadge catId={cat.category} size={30} />
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                <span style={{ fontSize: 12, color: '#7A5C4A' }}>{cat.name}</span>
                                <span className="jua" style={{ fontSize: 12, color: '#2C1810' }}>{formatAmount(amt)}</span>
                              </div>
                              <div style={{ height: 3, background: '#F0E4D4', borderRadius: 99 }}>
                                <div style={{ height: '100%', width: `${p * 100}%`, background: cat.color, borderRadius: 99 }} />
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {CATEGORY_OPTIONS.map(cat => (
                      <div key={cat.category} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <CategoryBadge catId={cat.category} size={30} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 11, color: '#C0A888', marginBottom: 4 }}>{cat.name}</div>
                          <input type="number" value={budgetForm[cat.category] || ''} placeholder="0"
                            onChange={e => setBudgetForm({ ...budgetForm, [cat.category]: parseInt(e.target.value, 10) || 0 })}
                            style={{ width: '100%', border: '1.5px solid #F0E4D4', borderRadius: 10, padding: '8px 12px', fontSize: 14, fontFamily: 'inherit', color: '#2C1810', outline: 'none', boxSizing: 'border-box' }} />
                        </div>
                      </div>
                    ))}
                    <div style={{ paddingTop: 8, borderTop: '1px dashed #F0E4D4', fontSize: 12, color: '#9333EA', textAlign: 'right', fontWeight: 700 }}>
                      합계: {formatAmount(CATEGORY_OPTIONS.reduce((s, c) => s + (parseInt(String(budgetForm[c.category]), 10) || 0), 0))}
                    </div>
                  </div>
                )}
              </div>

              {/* Recurring */}
              <RecurringManager recurring={recurring} onToggle={onToggleRecurring} onDelete={onDeleteRecurring} onAdd={() => setRecSheet(true)} />

              {/* Backup */}
              <BackupSection lastBackup={lastBackup} onExport={onExport} onImport={onImport} petCount={pets.length} expenseCount={allExpenses.length} />

              {/* Reset */}
              <div style={{ background: '#FFFDF7', borderRadius: 16, padding: 16, marginBottom: 14, border: '1px solid #F0E4D4', boxShadow: '1px 3px 10px rgba(0,0,0,0.07)' }}>
                <span className="jua" style={{ fontSize: 14, color: '#2C1810' }}>처음부터 다시 시작</span>
                <div style={{ fontSize: 12, color: '#7A5C4A', marginTop: 6, lineHeight: 1.6, wordBreak: 'keep-all' }}>
                  반려동물 정보를 초기화하고 온보딩부터 다시 시작해요.
                </div>
                {!confirmReset ? (
                  <button onClick={() => setConfirmReset(true)}
                    style={{ marginTop: 12, width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #FFB8D8', background: 'white', color: '#FF4D90', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                    프로필 초기화
                  </button>
                ) : (
                  <div style={{ marginTop: 12, background: '#FFF0F5', borderRadius: 12, padding: 12, border: '1px solid #FFB8D8' }}>
                    <div style={{ fontSize: 12, color: '#FF4D90', fontWeight: 700, marginBottom: 10, textAlign: 'center' }}>정말 초기화할까요? 되돌릴 수 없어요.</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => setConfirmReset(false)}
                        style={{ flex: 1, padding: 10, borderRadius: 11, border: '1.5px solid #E8DCF5', background: 'white', color: '#7A5C4A', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>취소</button>
                      <button onClick={() => { setConfirmReset(false); onResetPet() }}
                        style={{ flex: 1, padding: 10, borderRadius: 11, border: 'none', background: '#FF4D90', color: 'white', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>초기화</button>
                    </div>
                  </div>
                )}
              </div>

              {/* App info */}
              <div style={{ background: '#FFF3C4', borderRadius: 14, padding: '14px 16px', border: '1px solid #FFD970', boxShadow: '1px 2px 6px rgba(0,0,0,0.07)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="jua" style={{ fontSize: 14, color: '#2C1810' }}>하루 가계부</span>
                  <span style={{ fontSize: 11, color: '#C0A888' }}>v1.1.0</span>
                </div>
                <div style={{ fontSize: 12, color: '#8B6200', marginTop: 4 }}>반려동물과 함께하는 똑똑한 지출 기록</div>
              </div>
            </div>
          </div>

          {recSheet && <RecurringEditSheet onClose={() => setRecSheet(false)} onSave={onAddRecurring} />}
        </div>
      )}
    </div>
  )
}
