import { Code2, Zap } from 'lucide-react'

export default function Header() {
  return (
    <header style={{
      height: '52px',
      background: 'rgba(13, 17, 26, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      flexShrink: 0,
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
      zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 32, height: 32,
          background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
          borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--glow-blue)',
        }}>
          <Code2 size={17} color="white" />
        </div>
        <div>
          <span style={{ 
            fontWeight: 800, 
            fontSize: '15px', 
            letterSpacing: '-0.3px',
            background: 'linear-gradient(90deg, #fff, var(--text-secondary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            AI Coding Mentor
          </span>
          <span style={{ 
            color: 'var(--accent-blue)', 
            fontSize: '10px', 
            fontWeight: 600,
            background: 'rgba(56, 189, 248, 0.1)',
            padding: '2px 8px',
            borderRadius: 12,
            marginLeft: 12 
          }}>
            Powered by Groq
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          borderRadius: 20,
          padding: '4px 12px',
          fontSize: '11px',
          color: 'var(--accent-green)',
          fontWeight: 600,
          letterSpacing: '0.2px',
          boxShadow: 'var(--glow-green)',
        }}>
          <Zap size={11} fill="currentColor" style={{ animation: 'pulse 1.5s infinite' }} />
          LIVE SESSION
        </div>

        <div style={{
          width: 30, height: 30,
          background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '12px',
          fontWeight: 800,
          color: 'white',
          cursor: 'pointer',
          border: '2px solid var(--border)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
          transition: 'transform var(--transition)',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          C
        </div>
      </div>
    </header>
  )
}
