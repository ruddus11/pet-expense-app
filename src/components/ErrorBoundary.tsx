import { Component } from 'react'
import type { ReactNode, ErrorInfo } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info)
  }

  handleReset = () => {
    this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div style={{ width: '100%', height: '100%', background: '#FEF9F3', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28, gap: 16, boxSizing: 'border-box' }}>
        <div style={{ fontSize: 56 }}>🐾</div>
        <div className="jua" style={{ fontSize: 22, color: '#2C1810', textAlign: 'center', lineHeight: 1.3 }}>
          앗, 문제가 생겼어요
        </div>
        <div style={{ fontSize: 13, color: '#7A5C4A', textAlign: 'center', lineHeight: 1.6, wordBreak: 'keep-all' }}>
          하루가 잠시 멈췄어요.<br />다시 시도해 주세요.
        </div>
        <button
          onClick={this.handleReset}
          style={{ padding: '12px 24px', borderRadius: 14, border: 'none', background: 'linear-gradient(135deg,#E879F9,#9333EA)', color: 'white', fontSize: 15, fontFamily: 'inherit', cursor: 'pointer', boxShadow: '0 4px 16px rgba(147,51,234,0.4)' }}>
          <span className="jua">다시 시도하기</span>
        </button>
        {import.meta.env.DEV && (
          <pre style={{ fontSize: 10, color: '#A8907A', maxWidth: '100%', overflow: 'auto', background: '#FFFDF7', padding: 10, borderRadius: 8, border: '1px solid #F0E4D4' }}>
            {this.state.error.message}
          </pre>
        )}
      </div>
    )
  }
}
