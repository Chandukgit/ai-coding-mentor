import { useState } from 'react'
import { FileText, ChevronDown } from 'lucide-react'
import { SAMPLE_PROBLEMS } from '../utils/constants'

export default function ProblemPanel({ problem, onProblemChange, onLoadSample }) {
  const [showSamples, setShowSamples] = useState(false)

  return (
    <div style={{
      width: '290px',
      flexShrink: 0,
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Panel header */}
      <div style={{
        padding: '14px 18px 10px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FileText size={14} color="var(--accent-blue)" />
          <span style={{ fontWeight: 700, fontSize: '13px', letterSpacing: '0.1px', color: 'var(--text-primary)' }}>
            Problem Description
          </span>
        </div>
        <button
          onClick={() => setShowSamples(!showSamples)}
          style={{
            display: 'flex', alignItems: 'center', gap: 4,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            padding: '4px 10px',
            color: 'var(--text-secondary)',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            transition: 'var(--transition)',
            outline: 'none',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--accent-blue)'
            e.currentTarget.style.color = 'var(--text-primary)'
            e.currentTarget.style.boxShadow = 'var(--glow-blue)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.color = 'var(--text-secondary)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Samples 
          <ChevronDown size={11} style={{ 
            transform: showSamples ? 'rotate(180deg)' : 'none', 
            transition: 'transform 0.2s' 
          }} />
        </button>
      </div>

      {/* Sample dropdown with slide-down effect */}
      <div style={{
        maxHeight: showSamples ? '200px' : '0px',
        overflow: 'hidden',
        transition: 'max-height 0.25s ease-in-out',
        background: 'rgba(7, 9, 14, 0.4)',
        borderBottom: showSamples ? '1px solid var(--border)' : 'none',
        flexShrink: 0,
      }}>
        {SAMPLE_PROBLEMS.map((s, i) => (
          <button
            key={i}
            onClick={() => { onLoadSample(s); setShowSamples(false) }}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '10px 18px',
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '12px',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              transition: 'var(--transition)',
              borderBottom: i < SAMPLE_PROBLEMS.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              outline: 'none',
            }}
            onMouseEnter={e => { 
              e.currentTarget.style.background = 'rgba(56, 189, 248, 0.05)'
              e.currentTarget.style.color = 'var(--accent-blue)' 
            }}
            onMouseLeave={e => { 
              e.currentTarget.style.background = 'none'
              e.currentTarget.style.color = 'var(--text-secondary)' 
            }}
          >
            🚀 {s.title}
          </button>
        ))}
      </div>

      {/* Problem textarea */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', padding: '14px' }}>
        <textarea
          value={problem}
          onChange={e => onProblemChange(e.target.value)}
          placeholder="Enter problem description, constraints, and examples..."
          style={{
            flex: 1,
            background: '#07090e',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
            color: 'var(--text-primary)',
            fontSize: '12.5px',
            lineHeight: 1.7,
            fontFamily: 'var(--font-sans)',
            resize: 'none',
            outline: 'none',
            transition: 'var(--transition)',
            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.5)',
          }}
          onFocus={e => {
            e.target.style.borderColor = 'var(--accent-blue)'
            e.target.style.boxShadow = 'inset 0 2px 8px rgba(0,0,0,0.5), var(--glow-blue)'
          }}
          onBlur={e => {
            e.target.style.borderColor = 'var(--border)'
            e.target.style.boxShadow = 'inset 0 2px 8px rgba(0,0,0,0.5)'
          }}
        />
      </div>
    </div>
  )
}
