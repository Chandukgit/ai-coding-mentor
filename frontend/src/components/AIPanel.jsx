import { useState, useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Bot, Send, Loader2, Sparkles, RotateCcw } from 'lucide-react'
import { ACTIONS } from '../utils/constants'

const MarkdownRenderer = ({ content }) => (
  <div className="markdown-body">
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ node, inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '')
          return !inline && match ? (
            <SyntaxHighlighter
              style={vscDarkPlus}
              language={match[1]}
              PreTag="div"
              customStyle={{
                margin: '0.8em 0',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                fontSize: '0.87em',
                background: '#090d13',
              }}
              {...props}
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          ) : (
            <code className={className} {...props}>{children}</code>
          )
        }
      }}
    >
      {content}
    </ReactMarkdown>
  </div>
)

export default function AIPanel({ onAction, isLoading, activeAction, result, chatHistory, onChat, onClear }) {
  const [chatInput, setChatInput] = useState('')
  const [isChatLoading, setIsChatLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('assistant') // 'assistant' | 'chat'
  const messagesEndRef = useRef(null)
  const chatInputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory, result])

  const handleChat = async () => {
    if (!chatInput.trim() || isChatLoading) return
    const msg = chatInput.trim()
    setChatInput('')
    setIsChatLoading(true)
    setActiveTab('chat')
    await onChat(msg)
    setIsChatLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleChat()
    }
  }

  const activeActionDef = ACTIONS.find(a => a.id === activeAction)

  return (
    <div style={{
      width: '390px',
      flexShrink: 0,
      background: 'var(--bg-secondary)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Panel header */}
      <div style={{
        padding: '14px 16px 0',
        borderBottom: '1px solid var(--border)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'stretch', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 28, height: 28,
              background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--glow-blue)',
            }}>
              <Bot size={14} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '13.5px', color: 'var(--text-primary)' }}>AI Assistant</span>
          </div>
          {(result || chatHistory.length > 0) && (
            <button
              onClick={onClear}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                background: 'none', border: 'none',
                color: 'var(--text-muted)', cursor: 'pointer',
                fontSize: '11px', padding: '4px 8px',
                borderRadius: 6,
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                transition: 'var(--transition)',
                outline: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--text-primary)'
                e.currentTarget.style.background = 'var(--bg-card)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--text-muted)'
                e.currentTarget.style.background = 'none'
              }}
            >
              <RotateCcw size={11} /> Clear
            </button>
          )}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
          {ACTIONS.map(action => (
            <button
              key={action.id}
              onClick={() => { onAction(action.id); setActiveTab('assistant') }}
              disabled={isLoading}
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '10px 12px',
                background: activeAction === action.id ? `${action.color}22` : 'var(--bg-card)',
                border: `1px solid ${activeAction === action.id ? action.color : 'var(--border)'}`,
                borderRadius: 10,
                color: activeAction === action.id ? '#fff' : 'var(--text-secondary)',
                fontSize: '12px',
                fontWeight: 600,
                cursor: isLoading ? 'not-allowed' : 'pointer',
                fontFamily: 'var(--font-sans)',
                transition: 'var(--transition)',
                textAlign: 'left',
                boxShadow: activeAction === action.id ? `0 0 12px ${action.color}22` : 'none',
                outline: 'none',
              }}
              onMouseEnter={e => { 
                if (!isLoading && activeAction !== action.id) { 
                  e.currentTarget.style.borderColor = action.color
                  e.currentTarget.style.color = 'var(--text-primary)' 
                  e.currentTarget.style.boxShadow = `0 0 10px ${action.color}15`
                }
              }}
              onMouseLeave={e => { 
                if (activeAction !== action.id) { 
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--text-secondary)'
                  e.currentTarget.style.boxShadow = 'none'
                }
              }}
            >
              <span style={{ fontSize: '14px' }}>{action.icon}</span>
              <span>{action.label}</span>
            </button>
          ))}
        </div>

        {/* Tab switcher */}
        {chatHistory.length > 0 && (
          <div style={{ display: 'flex', gap: 4, marginBottom: -1 }}>
            {['assistant', 'chat'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '8px 14px',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === tab ? '2px solid var(--accent-blue)' : '2px solid transparent',
                  color: activeTab === tab ? 'var(--accent-blue)' : 'var(--text-muted)',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  textTransform: 'capitalize',
                  outline: 'none',
                }}
              >
                {tab === 'assistant' ? '🤖 Analysis' : '💬 Chat'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content area */}
      <div style={{ 
        flex: 1, 
        overflow: 'auto', 
        padding: '16px 16px 4px',
        background: 'rgba(7, 9, 14, 0.2)' 
      }}>
        {/* Loading state */}
        {isLoading && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            marginBottom: 12,
            boxShadow: 'var(--glow-blue)',
          }}>
            <Loader2 size={16} color="var(--accent-blue)" style={{ animation: 'spin 1s linear infinite' }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {activeActionDef?.label || 'Analyzing'}...
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: 2 }}>
                Groq is reviewing your solution
              </div>
            </div>
          </div>
        )}

        {/* Result (assistant tab) */}
        {activeTab === 'assistant' && result && !isLoading && (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            marginBottom: 16,
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              marginBottom: 12,
              paddingBottom: 10,
              borderBottom: '1px solid var(--border-subtle)',
            }}>
              <span style={{ fontSize: '14px' }}>{activeActionDef?.icon}</span>
              <span style={{
                fontSize: '12px', 
                fontWeight: 700,
                color: activeActionDef?.color || 'var(--accent-blue)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
              }}>
                {activeActionDef?.label}
              </span>
            </div>
            <MarkdownRenderer content={result} />
          </div>
        )}

        {/* Chat messages */}
        {activeTab === 'chat' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 10 }}>
            {chatHistory.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                {msg.role === 'assistant' && (
                  <div style={{
                    width: 24, height: 24, borderRadius: 6,
                    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, marginRight: 8, marginTop: 2,
                    boxShadow: 'var(--glow-blue)',
                  }}>
                    <Bot size={12} color="white" />
                  </div>
                )}
                <div style={{
                  maxWidth: '85%',
                  background: msg.role === 'user' ? 'linear-gradient(135deg, var(--accent-blue-hover), var(--accent-blue))' : 'var(--bg-card)',
                  border: msg.role === 'user' ? 'none' : '1px solid var(--border)',
                  borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '4px 12px 12px 12px',
                  padding: '10px 14px',
                  fontSize: '13px',
                  lineHeight: 1.6,
                  color: msg.role === 'user' ? '#fff' : 'var(--text-primary)',
                  boxShadow: msg.role === 'user' ? '0 4px 12px rgba(14, 165, 233, 0.2)' : '0 4px 12px rgba(0,0,0,0.15)',
                }}>
                  {msg.role === 'user' ? (
                    msg.content
                  ) : (
                    <MarkdownRenderer content={msg.content} />
                  )}
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: 6,
                  background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Bot size={12} color="white" />
                </div>
                <div style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px 12px 12px 12px',
                  padding: '10px 16px',
                  display: 'flex', gap: 5, alignItems: 'center',
                }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 6, height: 6,
                      borderRadius: '50%',
                      background: 'var(--accent-blue)',
                      animation: `bounce 1.2s ${i * 0.2}s ease-in-out infinite`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !result && chatHistory.length === 0 && (
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', padding: '60px 20px',
            textAlign: 'center',
          }}>
            <div style={{
              width: 56, height: 56,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 16,
              boxShadow: 'var(--glow-blue)',
            }}>
              <Sparkles size={24} color="var(--accent-blue)" />
            </div>
            <p style={{ color: 'var(--text-primary)', fontWeight: 800, fontSize: '15px', marginBottom: 6 }}>
              Your AI Mentor is Ready
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.6, maxWidth: 240 }}>
              Select an analysis tool above or type a question below to start learning.
            </p>
          </div>
        )}
      </div>

      {/* Chat input */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid var(--border)',
        flexShrink: 0,
        background: 'var(--bg-secondary)',
      }}>
        <div style={{
          display: 'flex', gap: 8, alignItems: 'flex-end',
          background: '#07090e',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: '8px 10px',
          transition: 'var(--transition)',
        }}
          onFocusCapture={e => {
            e.currentTarget.style.borderColor = 'var(--accent-blue)'
            e.currentTarget.style.boxShadow = 'var(--glow-blue)'
          }}
          onBlurCapture={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <textarea
            ref={chatInputRef}
            value={chatInput}
            onChange={e => setChatInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about your code..."
            rows={1}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '13px',
              fontFamily: 'var(--font-sans)',
              resize: 'none',
              lineHeight: 1.5,
              maxHeight: 100,
              overflow: 'auto',
            }}
          />
          <button
            onClick={handleChat}
            disabled={!chatInput.trim() || isChatLoading}
            style={{
              width: 30, height: 30, flexShrink: 0,
              background: chatInput.trim() ? 'var(--accent-blue)' : 'var(--bg-hover)',
              border: 'none',
              borderRadius: 8,
              cursor: chatInput.trim() ? 'pointer' : 'not-allowed',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'var(--transition)',
              outline: 'none',
            }}
          >
            {isChatLoading ? (
              <Loader2 size={14} color="var(--text-muted)" style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <Send size={13} color={chatInput.trim() ? '#fff' : 'var(--text-muted)'} />
            )}
          </button>
        </div>
        <p style={{ fontSize: '10px', color: 'var(--text-muted)', textAlign: 'center', marginTop: 6 }}>
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}
