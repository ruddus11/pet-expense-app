import { useState } from 'react'
import type { BackupData } from '../store/usePetStore'
import { WashiTape, MarginLine, LINED_PAPER_BG, Toggle } from './ui'

type Status = { type: 'ok' | 'err'; msg: string } | null

export function BackupSection({ lastBackup, onExport, onImport, petCount, expenseCount }: { lastBackup: string | null; onExport: () => void; onImport: (data: Partial<BackupData>) => void; petCount: number; expenseCount: number }) {
  const [status, setStatus] = useState<Status>(null)
  const [auto, setAuto] = useState(() => {
    try { return localStorage.getItem('haru_auto_backup') === 'true' } catch { return false }
  })

  function flash(type: 'ok' | 'err', msg: string) {
    setStatus({ type, msg })
    setTimeout(() => setStatus(null), 2600)
  }

  function doExport() {
    onExport()
    flash('ok', '백업 파일을 내보냈어요')
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = ev => {
      try {
        const data = JSON.parse(String(ev.target?.result))
        onImport(data)
        flash('ok', '백업을 불러왔어요')
      } catch {
        flash('err', '파일을 읽을 수 없어요')
      }
    }
    reader.readAsText(f)
    e.target.value = ''
  }

  function toggleAuto() {
    setAuto(v => {
      const nv = !v
      try { localStorage.setItem('haru_auto_backup', String(nv)) } catch {}
      return nv
    })
  }

  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: LINED_PAPER_BG, borderRadius: 16, padding: 16, marginBottom: 14, border: '1px solid #EBDCC6', boxShadow: '1px 3px 10px rgba(90,60,30,0.09)' }}>
      <MarginLine />
      <div style={{ position: 'absolute', top: -6, right: 22 }}>
        <WashiTape c1="#B8FFDA" c2="#D0FFE8" width={50} angle={-1} />
      </div>
      <div style={{ position: 'relative', marginBottom: 12 }}>
        <span className="jua" style={{ fontSize: 14, color: '#2C1810' }}>데이터 백업</span>
        <div style={{ fontSize: 11, color: '#C0A888', marginTop: 2 }}>기록을 파일로 저장하거나 복원해요</div>
      </div>

      {/* Summary chip row */}
      <div style={{ position: 'relative', display: 'flex', gap: 8, marginBottom: 12 }}>
        <div style={{ flex: 1, background: '#FFFDF7', border: '1.5px solid #EBDCC6', borderRadius: 12, padding: '9px 12px' }}>
          <div style={{ fontSize: 10, color: '#C0A888', fontWeight: 700 }}>반려동물</div>
          <div className="jua" style={{ fontSize: 18, color: '#2C1810' }}>{petCount}<span style={{ fontSize: 11, color: '#C0A888' }}> 마리</span></div>
        </div>
        <div style={{ flex: 1, background: '#FFFDF7', border: '1.5px solid #EBDCC6', borderRadius: 12, padding: '9px 12px' }}>
          <div style={{ fontSize: 10, color: '#C0A888', fontWeight: 700 }}>지출 기록</div>
          <div className="jua" style={{ fontSize: 18, color: '#2C1810' }}>{expenseCount}<span style={{ fontSize: 11, color: '#C0A888' }}> 건</span></div>
        </div>
      </div>

      {/* Last backup */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12, fontSize: 12, color: '#7A5C4A' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        마지막 백업: <strong style={{ color: '#2C1810' }}>{lastBackup || '없음'}</strong>
      </div>

      {/* Buttons */}
      <div style={{ position: 'relative', display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={doExport}
          style={{ flex: 1, padding: 12, borderRadius: 13, border: 'none', background: 'linear-gradient(135deg,#E879F9,#9333EA)', color: 'white', fontSize: 13, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: '0 4px 14px rgba(147,51,234,0.35)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><path d="M7 10l5 5 5-5M12 15V3" /></svg>
          내보내기
        </button>
        <label style={{ flex: 1, padding: 12, borderRadius: 13, border: '1.5px solid #C8B8FF', background: '#FFFDF7', color: '#9333EA', fontSize: 13, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxSizing: 'border-box' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><path d="M17 8l-5-5-5 5M12 3v12" /></svg>
          가져오기
          <input type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={handleFile} />
        </label>
      </div>

      {/* Auto-backup toggle */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: 12, background: '#FFFDF7', border: '1.5px solid #EBDCC6' }}>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#2C1810' }}>자동 백업</div>
          <div style={{ fontSize: 10.5, color: '#C0A888', marginTop: 1 }}>매주 일요일 자동 저장</div>
        </div>
        <Toggle on={auto} onChange={toggleAuto} />
      </div>

      {status && (
        <div style={{ position: 'relative', marginTop: 10, padding: '9px 12px', borderRadius: 11, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7, background: status.type === 'ok' ? '#E8FAF0' : '#FFEAEA', color: status.type === 'ok' ? '#0E9F6E' : '#E04848', border: `1px solid ${status.type === 'ok' ? '#A8E8C0' : '#FFC2C2'}` }}>
          {status.type === 'ok'
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0E9F6E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E04848" strokeWidth="3" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>}
          {status.msg}
        </div>
      )}
    </div>
  )
}
