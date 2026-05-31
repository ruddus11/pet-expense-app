import { useState } from 'react'
import type { Pet } from '../types'
import { SPECIES_OPTIONS } from '../types'
import { WashiTape, PawPrint, MarginLine, LINED_PAPER_BG, SpeciesIcon } from './ui'
import { fileToResizedDataUrl } from '../utils/image'

// ── Avatar ────────────────────────────────────────────────────

export function PetAvatar({ pet, size = 48, ring = false }: { pet: { name: string; photo?: string | null; species?: string }; size?: number; ring?: boolean }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: 'linear-gradient(135deg,#E879F9,#9333EA)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0, boxShadow: ring ? '0 0 0 2.5px #FEF9F3, 0 0 0 4.5px #F0E4D4' : 'none' }}>
      {pet.photo
        ? <img src={pet.photo} alt={pet.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <SpeciesIcon species={pet.species ?? ''} size={size * 0.56} color="white" />}
    </div>
  )
}

// ── Header switcher ───────────────────────────────────────────

export function PetSwitcher({ pets, activePetId, onSwitch, onAddPet }: { pets: Pet[]; activePetId: string; onSwitch: (id: string) => void; onAddPet: () => void }) {
  const [open, setOpen] = useState(false)
  const pet = pets.find(p => p.id === activePetId) || pets[0]
  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setOpen(v => !v)}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ boxShadow: '0 3px 12px rgba(147,51,234,0.35)', borderRadius: '50%' }}>
            <PetAvatar pet={pet} size={52} ring />
          </div>
          <div style={{ position: 'absolute', bottom: -2, right: -2, width: 20, height: 20, borderRadius: '50%', background: 'white', border: '1.5px solid #F0E4D4', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
          </div>
        </div>
        <span className="jua" style={{ fontSize: 12, color: '#2C1810' }}>{pet.name}</span>
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 40 }} />
          <div className="pop-in" style={{ position: 'absolute', top: 60, right: 0, width: 192, background: '#FFFDF7', borderRadius: 16, border: '1.5px solid #EBDCC6', boxShadow: '3px 6px 20px rgba(90,60,30,0.22)', zIndex: 50, overflow: 'hidden', transformOrigin: 'top right' }}>
            <div style={{ padding: '9px 14px', borderBottom: '1.5px dashed #EBDCC6', display: 'flex', alignItems: 'center', gap: 6 }}>
              <PawPrint size={13} color="#9333EA" />
              <span className="jua" style={{ fontSize: 12, color: '#7A5C4A' }}>반려동물 전환</span>
            </div>
            {pets.map(p => {
              const active = p.id === activePetId
              return (
                <button key={p.id} onClick={() => { onSwitch(p.id); setOpen(false) }}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '9px 13px', background: active ? '#F5F0FF' : 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
                  <PetAvatar pet={p} size={34} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#2C1810' }}>{p.name}</div>
                    <div style={{ fontSize: 10.5, color: '#C0A888' }}>{p.species}</div>
                  </div>
                  {active && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#9333EA' }} />}
                </button>
              )
            })}
            <button onClick={() => { setOpen(false); onAddPet() }}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '11px 13px', background: '#FFF3C4', border: 'none', borderTop: '1.5px dashed #EBDCC6', cursor: 'pointer', fontFamily: 'inherit', color: '#8B6200', fontWeight: 700, fontSize: 12.5 }}>
              <span style={{ width: 20, height: 20, borderRadius: '50%', background: 'white', border: '1.5px solid #FFD970', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#D4A800" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </span>
              새 반려동물 추가
            </button>
          </div>
        </>
      )}
    </div>
  )
}

// ── Settings manager ──────────────────────────────────────────

export function PetManager({ pets, activePetId, onSwitch, onAddPet, onEditPet }: { pets: Pet[]; activePetId: string; onSwitch: (id: string) => void; onAddPet: () => void; onEditPet: (p: Pet) => void }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: LINED_PAPER_BG, borderRadius: 16, padding: 16, marginBottom: 14, border: '1px solid #EBDCC6', boxShadow: '1px 3px 10px rgba(90,60,30,0.09)' }}>
      <MarginLine />
      <div style={{ position: 'absolute', top: -6, right: 22 }}>
        <WashiTape c1="#FFD8A0" c2="#FFE8C0" width={50} angle={-1} />
      </div>
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span className="jua" style={{ fontSize: 14, color: '#2C1810' }}>내 반려동물 ({pets.length})</span>
      </div>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {pets.map(p => {
          const active = p.id === activePetId
          return (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 11px', borderRadius: 13, background: active ? '#F5F0FF' : '#FFFDF7', border: active ? '1.5px solid #C8B8FF' : '1.5px solid #EBDCC6' }}>
              <PetAvatar pet={p} size={40} />
              <div onClick={() => onSwitch(p.id)} style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className="jua" style={{ fontSize: 15, color: '#2C1810' }}>{p.name}</span>
                  {active && <span style={{ background: '#9333EA', color: 'white', borderRadius: 8, padding: '1px 7px', fontSize: 9, fontWeight: 700 }}>선택됨</span>}
                </div>
                <div style={{ fontSize: 11, color: '#C0A888', marginTop: 1 }}>{[p.breed || p.species, p.gender].filter(Boolean).join(' · ')}</div>
              </div>
              <button onClick={() => onEditPet(p)}
                style={{ width: 30, height: 30, borderRadius: 9, background: 'white', border: '1.5px solid #EBDCC6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
              </button>
            </div>
          )
        })}
      </div>
      <button onClick={onAddPet}
        style={{ position: 'relative', width: '100%', marginTop: 10, padding: 11, borderRadius: 13, background: 'white', border: '1.5px dashed #C8B8FF', cursor: 'pointer', fontFamily: 'inherit', color: '#9333EA', fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        반려동물 추가
      </button>
    </div>
  )
}

// ── Add / edit sheet ──────────────────────────────────────────

const NEW_PET: Pet = { id: '', name: '', species: '고양이', breed: '', birthday: '2024-01-01', gender: '여아', photo: undefined }

export function PetEditSheet({ pet, onClose, onSave, onDelete, canDelete }: { pet: Pet | null; onClose: () => void; onSave: (p: Pet) => void; onDelete: (id: string) => void; canDelete: boolean }) {
  const isEdit = !!(pet && pet.id)
  const [form, setForm] = useState<Pet>(pet || NEW_PET)
  function set<K extends keyof Pet>(k: K, v: Pet[K]) { setForm(f => ({ ...f, [k]: v })) }
  const canSave = form.name.trim().length > 0

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    fileToResizedDataUrl(file).then(photo => set('photo', photo)).catch(() => {})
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span className="jua" style={{ fontSize: 17, color: '#2C1810' }}>{isEdit ? '반려동물 정보 수정' : '새 반려동물'}</span>
            <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: '50%', background: '#F0E8D8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7A5C4A" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Avatar + photo upload */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <label style={{ position: 'relative', cursor: 'pointer' }}>
              <div style={{ boxShadow: '0 0 0 3px white, 0 0 0 5px #DDD0FF', borderRadius: '50%' }}>
                <PetAvatar pet={{ name: form.name || '?', photo: form.photo, species: form.species }} size={74} />
              </div>
              <div style={{ position: 'absolute', bottom: -2, right: -2, width: 26, height: 26, borderRadius: '50%', background: '#9333EA', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" /></svg>
              </div>
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhoto} />
            </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: '#C0A888', marginBottom: 5, fontWeight: 700 }}>이름</div>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="예: 루나" maxLength={10}
                style={{ width: '100%', border: '1.5px solid #DDD0FF', borderRadius: 11, padding: '10px 13px', fontSize: 14, fontFamily: 'inherit', color: '#2C1810', outline: 'none', boxSizing: 'border-box', background: 'white' }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#C0A888', marginBottom: 6, fontWeight: 700 }}>종류</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {SPECIES_OPTIONS.map(sp => {
                  const sel = form.species === sp
                  return (
                    <button key={sp} onClick={() => set('species', sp)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 13px', borderRadius: 11, border: '1.5px solid', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 700, borderColor: sel ? '#9333EA' : '#EBDCC6', background: sel ? '#F3E8FF' : 'white', color: sel ? '#9333EA' : '#7A5C4A' }}>
                      <SpeciesIcon species={sp} size={15} color={sel ? '#9333EA' : '#9A8468'} /> {sp}
                    </button>
                  )
                })}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <div style={{ fontSize: 11, color: '#C0A888', marginBottom: 5, fontWeight: 700 }}>품종</div>
                <input value={form.breed} onChange={e => set('breed', e.target.value)} placeholder="선택"
                  style={{ width: '100%', border: '1.5px solid #EBDCC6', borderRadius: 11, padding: '10px 13px', fontSize: 14, fontFamily: 'inherit', color: '#2C1810', outline: 'none', boxSizing: 'border-box', background: 'white' }} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#C0A888', marginBottom: 5, fontWeight: 700 }}>생일</div>
                <input type="date" value={form.birthday} onChange={e => set('birthday', e.target.value)}
                  style={{ width: '100%', border: '1.5px solid #EBDCC6', borderRadius: 11, padding: '10px 12px', fontSize: 13, fontFamily: 'inherit', color: '#2C1810', outline: 'none', boxSizing: 'border-box', background: 'white' }} />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#C0A888', marginBottom: 6, fontWeight: 700 }}>성별</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['남아', '여아'].map(g => {
                  const sel = form.gender === g
                  return (
                    <button key={g} onClick={() => set('gender', g)}
                      style={{ flex: 1, padding: 10, borderRadius: 11, border: '1.5px solid', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 700, borderColor: sel ? '#9333EA' : '#EBDCC6', background: sel ? '#F3E8FF' : 'white', color: sel ? '#9333EA' : '#7A5C4A' }}>{g}</button>
                  )
                })}
              </div>
            </div>
          </div>

          <button onClick={() => { if (canSave) onSave(form) }} disabled={!canSave}
            style={{ width: '100%', marginTop: 18, padding: 15, borderRadius: 14, border: 'none', background: canSave ? 'linear-gradient(135deg,#E879F9,#9333EA)' : '#F0E8D8', color: canSave ? 'white' : '#C0A888', fontSize: 16, fontWeight: 800, cursor: canSave ? 'pointer' : 'default', fontFamily: 'inherit', boxShadow: canSave ? '0 4px 16px rgba(147,51,234,0.4)' : 'none' }}>
            <span className="jua">{isEdit ? '저장하기' : '추가하기'}</span>
          </button>

          {isEdit && canDelete && (
            <button onClick={() => onDelete(form.id)}
              style={{ width: '100%', marginTop: 9, padding: 12, borderRadius: 13, border: '1.5px solid #FFB8B8', background: 'white', color: '#FF4D6A', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
              이 반려동물 삭제
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
