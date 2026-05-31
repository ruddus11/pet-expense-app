import { useState } from 'react'
import type { ExpenseCategory, Recurring } from '../types'
import { CATEGORY_OPTIONS, STICKY_COLORS, formatAmount } from '../types'
import { WashiTape, MarginLine, LINED_PAPER_BG, CategoryBadge, Toggle } from './ui'

type RecurringDraft = Pick<Recurring, 'category' | 'amount' | 'day' | 'memo'>

function catName(id: ExpenseCategory) {
  return CATEGORY_OPTIONS.find(c => c.category === id)?.name ?? ''
}

// ── Settings card ─────────────────────────────────────────────

export function RecurringManager({ recurring, onToggle, onAdd, onDelete }: { recurring: Recurring[]; onToggle: (id: string) => void; onAdd: () => void; onDelete: (id: string) => void }) {
  const [confirmDel, setConfirmDel] = useState<string | null>(null)
  const activeCount = recurring.filter(r => r.active).length
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: LINED_PAPER_BG, borderRadius: 16, padding: 16, marginBottom: 14, border: '1px solid #EBDCC6', boxShadow: '1px 3px 10px rgba(90,60,30,0.09)' }}>
      <MarginLine />
      <div style={{ position: 'absolute', top: -6, right: 22 }}>
        <WashiTape c1="#C8B8FF" c2="#DDD0FF" width={52} angle={1} />
      </div>
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div>
          <span className="jua" style={{ fontSize: 14, color: '#2C1810' }}>정기 지출 자동등록</span>
          <div style={{ fontSize: 11, color: '#C0A888', marginTop: 2 }}>보험·정기배송을 매달 자동으로 기록해요</div>
        </div>
        <span style={{ background: '#F2ECFF', border: '1px solid #DDD0FF', borderRadius: 10, padding: '2px 9px', fontSize: 10, fontWeight: 700, color: '#9333EA', whiteSpace: 'nowrap', marginTop: 2 }}>{activeCount}개 켜짐</span>
      </div>

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
        {recurring.length === 0 && (
          <div style={{ textAlign: 'center', padding: '14px 0', color: '#C0A888', fontSize: 12 }}>아직 등록된 정기 지출이 없어요</div>
        )}
        {recurring.map(r => (
          <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 11px', borderRadius: 13, background: r.active ? '#FFFDF7' : '#F6F0E6', border: '1.5px solid #EBDCC6', opacity: r.active ? 1 : 0.7 }}>
            <CategoryBadge catId={r.category} size={36} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#2C1810', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.memo || catName(r.category)}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <span className="jua" style={{ fontSize: 12, color: '#2C1810' }}>{formatAmount(r.amount)}</span>
                <span style={{ fontSize: 10, color: '#9333EA', background: '#F5F0FF', borderRadius: 7, padding: '1px 6px', fontWeight: 700 }}>매월 {r.day}일</span>
              </div>
            </div>
            {confirmDel === r.id ? (
              <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
                <button onClick={() => { onDelete(r.id); setConfirmDel(null) }} style={{ background: '#FF4D6A', color: 'white', border: 'none', borderRadius: 9, padding: '6px 9px', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>삭제</button>
                <button onClick={() => setConfirmDel(null)} style={{ background: '#F0E8D8', color: '#7A5C4A', border: 'none', borderRadius: 9, padding: '6px 9px', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>취소</button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                <Toggle on={r.active} onChange={() => onToggle(r.id)} />
                <button onClick={() => setConfirmDel(r.id)} style={{ width: 26, height: 26, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C0A888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" /></svg>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <button onClick={onAdd}
        style={{ position: 'relative', width: '100%', marginTop: 10, padding: 11, borderRadius: 13, background: 'white', border: '1.5px dashed #C8B8FF', cursor: 'pointer', fontFamily: 'inherit', color: '#9333EA', fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        정기 지출 추가
      </button>
    </div>
  )
}

// ── Add sheet ─────────────────────────────────────────────────

export function RecurringEditSheet({ onClose, onSave }: { onClose: () => void; onSave: (r: RecurringDraft) => void }) {
  const [cat, setCat] = useState<ExpenseCategory>('insurance')
  const [amount, setAmount] = useState('')
  const [day, setDay] = useState(15)
  const [memo, setMemo] = useState('')
  const canSave = !!cat && parseInt(amount, 10) > 0

  function handleSave() {
    if (!canSave) return
    onSave({ category: cat, amount: parseInt(amount, 10), day, memo: memo || `${catName(cat)} 정기지출` })
    onClose()
  }

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 300, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(44,24,16,0.45)', backdropFilter: 'blur(3px)' }} />
      <div className="scroll-area" style={{ position: 'relative', background: '#FFFDF7', borderRadius: '26px 26px 0 0', paddingBottom: 30, zIndex: 1, animation: 'slideUp 0.3s cubic-bezier(0.34,1.1,0.64,1)', maxHeight: '92%', overflowY: 'auto', borderTop: '3px solid #F0E4D4' }}>
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10, paddingBottom: 6, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)' }}>
            <WashiTape c1="#C8B8FF" c2="#DDD0FF" width={80} angle={0} />
          </div>
          <div style={{ width: 36, height: 4, borderRadius: 99, background: '#F0E4D4', position: 'relative', zIndex: 1, marginTop: 4 }} />
        </div>
        <div style={{ padding: '8px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span className="jua" style={{ fontSize: 17, color: '#2C1810' }}>정기 지출 추가</span>
            <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: '50%', background: '#F0E8D8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7A5C4A" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>
          <div style={{ fontSize: 12, color: '#C0A888', marginBottom: 16 }}>매월 지정한 날짜에 자동으로 기록돼요</div>

          <div style={{ fontSize: 11, color: '#C0A888', fontWeight: 700, letterSpacing: '0.04em', marginBottom: 10 }}>카테고리</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 16 }}>
            {CATEGORY_OPTIONS.map(c => {
              const active = cat === c.category
              const sc = STICKY_COLORS[c.category]
              return (
                <button key={c.category} onClick={() => setCat(c.category)}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, padding: '11px 6px 9px', borderRadius: 14, background: active ? sc.bg : '#F8F4EE', border: active ? `2px solid ${c.color}` : '2px solid transparent', cursor: 'pointer', fontFamily: 'inherit' }}>
                  <CategoryBadge catId={c.category} size={36} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: active ? c.color : '#7A5C4A', textAlign: 'center', lineHeight: 1.2 }}>{c.name}</span>
                </button>
              )
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 10, marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 11, color: '#C0A888', fontWeight: 700, marginBottom: 5 }}>금액</div>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0"
                style={{ width: '100%', border: '1.5px solid #F0E4D4', borderRadius: 11, padding: '11px 13px', fontSize: 15, fontFamily: 'inherit', color: '#2C1810', outline: 'none', boxSizing: 'border-box', background: 'white' }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#C0A888', fontWeight: 700, marginBottom: 5 }}>매월 날짜</div>
              <select value={day} onChange={e => setDay(parseInt(e.target.value, 10))}
                style={{ width: '100%', border: '1.5px solid #F0E4D4', borderRadius: 11, padding: '11px 10px', fontSize: 14, fontFamily: 'inherit', color: '#2C1810', outline: 'none', boxSizing: 'border-box', background: 'white', appearance: 'none' }}>
                {Array.from({ length: 28 }, (_, i) => i + 1).map(d => <option key={d} value={d}>{d}일</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: '#C0A888', fontWeight: 700, marginBottom: 5 }}>메모</div>
            <input value={memo} onChange={e => setMemo(e.target.value)} placeholder={`${catName(cat)} 정기지출`}
              style={{ width: '100%', border: '1.5px solid #F0E4D4', borderRadius: 11, padding: '11px 13px', fontSize: 14, fontFamily: 'inherit', color: '#2C1810', outline: 'none', boxSizing: 'border-box', background: 'white' }} />
          </div>

          <button onClick={handleSave} disabled={!canSave}
            style={{ width: '100%', padding: 15, borderRadius: 14, border: 'none', background: canSave ? 'linear-gradient(135deg,#E879F9,#9333EA)' : '#F0E8D8', color: canSave ? 'white' : '#C0A888', fontSize: 16, fontWeight: 800, cursor: canSave ? 'pointer' : 'default', fontFamily: 'inherit', boxShadow: canSave ? '0 4px 16px rgba(147,51,234,0.4)' : 'none' }}>
            <span className="jua">등록하기</span>
          </button>
        </div>
      </div>
    </div>
  )
}
