import { useMemo, useState, useEffect, useRef } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { oneDark } from '@codemirror/theme-one-dark'
import { python } from '@codemirror/lang-python'
import { javascript } from '@codemirror/lang-javascript'
import { java } from '@codemirror/lang-java'
import { cpp } from '@codemirror/lang-cpp'
import { EditorView } from '@codemirror/view'
import { Play, ChevronDown, Terminal, Trash2 } from 'lucide-react'
import { LANGUAGES } from '../utils/constants'

const langExtensions = {
  python: python(),
  javascript: javascript(),
  java: java(),
  cpp: cpp(),
}

const customTheme = EditorView.theme({
  '&': { background: '#0d1117 !important', height: '100%' },
  '.cm-scroller': { fontFamily: "'JetBrains Mono', monospace", fontSize: '13.5px', lineHeight: '1.7' },
  '.cm-gutters': { background: '#0d1117', borderRight: '1px solid #21262d', color: '#6e7681' },
  '.cm-activeLineGutter': { background: '#161b22' },
  '.cm-activeLine': { background: '#161b22' },
  '.cm-cursor': { borderLeftColor: '#2f81f7' },
  '.cm-selectionBackground': { background: 'rgba(47, 129, 247, 0.2) !important' },
  '.cm-focused .cm-selectionBackground': { background: 'rgba(47, 129, 247, 0.3) !important' },
})

export default function EditorPanel({ 
  code, 
  language, 
  onCodeChange, 
  onLanguageChange, 
  onRun, 
  isLoading,
  executionResult,
  clearExecutionResult
}) {
  const [isConsoleOpen, setIsConsoleOpen] = useState(false)
  const terminalEndRef = useRef(null)

  const extensions = useMemo(() => [
    langExtensions[language] || python(),
    customTheme,
    EditorView.lineWrapping,
  ], [language])

  // Auto-open terminal drawer when execution starts or finishes
  useEffect(() => {
    if (isLoading || executionResult) {
      setIsConsoleOpen(true)
    }
  }, [isLoading, executionResult])

  // Scroll to bottom of terminal whenever result output changes
  useEffect(() => {
    if (isConsoleOpen) {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [executionResult, isConsoleOpen, isLoading])

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: '#0d1117',
      borderRight: '1px solid var(--border)',
      overflow: 'hidden',
      minWidth: 0,
    }}>
      {/* Toolbar */}
      <div style={{
        padding: '10px 16px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--bg-secondary)',
        flexShrink: 0,
        gap: 12,
      }}>
        {/* Language selector */}
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <select
            value={language}
            onChange={e => onLanguageChange(e.target.value)}
            style={{
              appearance: 'none',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '6px 32px 6px 36px',
              color: 'var(--text-primary)',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              outline: 'none',
              transition: 'border-color var(--transition)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent-blue)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          >
            {LANGUAGES.map(l => (
              <option key={l.id} value={l.id}>{l.icon} {l.label}</option>
            ))}
          </select>
          <span style={{ position: 'absolute', left: 10, fontSize: '14px', pointerEvents: 'none' }}>
            {LANGUAGES.find(l => l.id === language)?.icon}
          </span>
          <ChevronDown size={12} color="var(--text-muted)" style={{ position: 'absolute', right: 10, pointerEvents: 'none' }} />
        </div>

        {/* Filename tab */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}>
          <div style={{
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border)',
            borderBottom: 'none',
            borderRadius: '6px 6px 0 0',
            padding: '4px 12px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-mono)',
          }}>
            solution.{language === 'python' ? 'py' : language === 'javascript' ? 'js' : language === 'java' ? 'java' : 'cpp'}
          </div>
        </div>

        {/* Run button */}
        <button
          onClick={onRun}
          disabled={isLoading}
          style={{
            display: 'flex', alignItems: 'center', gap: 7,
            background: isLoading ? 'var(--bg-card)' : 'var(--accent-green)',
            border: 'none',
            borderRadius: 8,
            padding: '7px 18px',
            color: isLoading ? 'var(--text-muted)' : '#fff',
            fontSize: '13px',
            fontWeight: 600,
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontFamily: 'var(--font-sans)',
            transition: 'all var(--transition)',
            letterSpacing: '0.2px',
          }}
          onMouseEnter={e => { if (!isLoading) e.currentTarget.style.background = '#46c957' }}
          onMouseLeave={e => { if (!isLoading) e.currentTarget.style.background = 'var(--accent-green)' }}
        >
          <Play size={13} fill="currentColor" />
          {isLoading ? 'Running...' : 'Run Code'}
        </button>
      </div>

      {/* Editor & Console Wrapper */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Editor */}
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <CodeMirror
            value={code}
            height="100%"
            extensions={extensions}
            theme={oneDark}
            onChange={onCodeChange}
            style={{ height: '100%', overflow: 'auto' }}
            basicSetup={{
              lineNumbers: true,
              highlightActiveLine: true,
              bracketMatching: true,
              autocompletion: true,
              foldGutter: true,
              indentOnInput: true,
              syntaxHighlighting: true,
            }}
          />
        </div>

        {/* Collapsible Console Drawer */}
        <div style={{
          background: '#090d13',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          height: isConsoleOpen ? '220px' : '38px',
          transition: 'height 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
          position: 'relative',
        }}>
          {/* Console Header */}
          <div 
            onClick={() => setIsConsoleOpen(!isConsoleOpen)}
            style={{
              height: '38px',
              padding: '0 16px',
              background: '#161b22',
              borderBottom: isConsoleOpen ? '1px solid var(--border)' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              userSelect: 'none',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Terminal size={14} color={isConsoleOpen ? 'var(--accent-blue)' : 'var(--text-muted)'} />
              <span>Console Output</span>
              {isLoading && (
                <span style={{
                  background: 'rgba(47, 129, 247, 0.15)',
                  color: 'var(--accent-blue)',
                  padding: '2px 6px',
                  borderRadius: 4,
                  fontSize: '10px',
                  animation: 'pulse 1.5s infinite',
                }}>Running...</span>
              )}
              {!isLoading && executionResult && (
                <span style={{
                  background: executionResult.exit_code === 0 ? 'rgba(63, 185, 80, 0.15)' : 'rgba(248, 81, 73, 0.15)',
                  color: executionResult.exit_code === 0 ? 'var(--accent-green)' : 'var(--accent-red)',
                  padding: '2px 6px',
                  borderRadius: 4,
                  fontSize: '10px',
                }}>
                  {executionResult.exit_code === 0 ? 'Success' : 'Error'}
                </span>
              )}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} onClick={e => e.stopPropagation()}>
              {executionResult && (
                <button
                  onClick={clearExecutionResult}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontFamily: 'var(--font-sans)',
                    outline: 'none',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Trash2 size={12} />
                  Clear
                </button>
              )}
              <span style={{
                color: 'var(--text-muted)',
                fontSize: '11px',
                padding: '2px 4px',
              }}>
                {isConsoleOpen ? '▼ Close' : '▲ Open'}
              </span>
            </div>
          </div>

          {/* Console Body */}
          <div style={{
            flex: 1,
            overflow: 'auto',
            padding: '12px 16px',
            fontFamily: 'var(--font-mono)',
            fontSize: '12.5px',
            lineHeight: '1.6',
            color: '#e6edf3',
          }}>
            {isLoading && (
              <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="spinner">⏳</span>
                <span>Executing solution.{language === 'python' ? 'py' : language === 'javascript' ? 'js' : language === 'java' ? 'java' : 'cpp'}...</span>
              </div>
            )}
            
            {!isLoading && !executionResult && (
              <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '30px' }}>
                No execution logs. Write code and click "Run Code" above to execute.
              </div>
            )}

            {!isLoading && executionResult && (
              <div>
                {/* Stdout */}
                {executionResult.stdout && (
                  <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all', marginBottom: '8px' }}>
                    {executionResult.stdout}
                  </div>
                )}
                
                {/* Stderr */}
                {executionResult.stderr && (
                  <div style={{ 
                    color: 'var(--accent-red)', 
                    whiteSpace: 'pre-wrap', 
                    wordBreak: 'break-all',
                    background: 'rgba(248, 81, 73, 0.04)',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 81, 73, 0.15)',
                    marginBottom: '8px',
                  }}>
                    {executionResult.stderr}
                  </div>
                )}

                {/* Exit Code / Performance */}
                <div style={{
                  color: 'var(--text-muted)',
                  borderTop: '1px solid rgba(48, 54, 61, 0.3)',
                  paddingTop: '8px',
                  marginTop: '12px',
                  fontSize: '11px',
                }}>
                  Process exited with code {executionResult.exit_code}
                </div>
              </div>
            )}
            <div ref={terminalEndRef} />
          </div>
        </div>
      </div>
    </div>
  )
}
