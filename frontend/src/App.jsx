import { useState, useCallback } from 'react'
import Header from './components/Header'
import ProblemPanel from './components/ProblemPanel'
import EditorPanel from './components/EditorPanel'
import AIPanel from './components/AIPanel'
import { analyzeCode, sendChat, executeCode } from './utils/api'
import { SAMPLE_PROBLEMS } from './utils/constants'

const DEFAULT_PROBLEM = SAMPLE_PROBLEMS[0].problem
const DEFAULT_CODE = SAMPLE_PROBLEMS[0].code.python

export default function App() {
  const [problem, setProblem] = useState(DEFAULT_PROBLEM)
  const [code, setCode] = useState(DEFAULT_CODE)
  const [language, setLanguage] = useState('python')
  const [isLoading, setIsLoading] = useState(false)
  const [isExecuting, setIsExecuting] = useState(false)
  const [executionResult, setExecutionResult] = useState(null)
  const [activeAction, setActiveAction] = useState(null)
  const [result, setResult] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [error, setError] = useState('')

  const handleLoadSample = useCallback((sample) => {
    setProblem(sample.problem)
    setCode(sample.code[language] || sample.code.python)
    setResult('')
    setChatHistory([])
    setActiveAction(null)
    setExecutionResult(null)
  }, [language])

  const handleLanguageChange = useCallback((lang) => {
    setLanguage(lang)
    // Try to find matching sample code
    const currentSample = SAMPLE_PROBLEMS.find(s => s.problem === problem)
    if (currentSample?.code[lang]) {
      setCode(currentSample.code[lang])
    }
  }, [problem])

  const handleAction = useCallback(async (action) => {
    if (!code.trim()) return
    setIsLoading(true)
    setActiveAction(action)
    setResult('')
    setError('')
    try {
      const data = await analyzeCode({ problem, code, language, action })
      setResult(data.result)
    } catch (e) {
      setError(e.response?.data?.detail || e.message || 'Something went wrong')
      setResult(`❌ **Error:** ${e.response?.data?.detail || e.message || 'Failed to connect to AI backend. Make sure the FastAPI server is running.'}`)
    } finally {
      setIsLoading(false)
    }
  }, [problem, code, language])

  const handleChat = useCallback(async (question) => {
    const userMsg = { role: 'user', content: question }
    setChatHistory(prev => [...prev, userMsg])
    try {
      const data = await sendChat({
        problem, code, language, question,
        history: chatHistory.slice(-6)
      })
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.result }])
    } catch (e) {
      setChatHistory(prev => [...prev, {
        role: 'assistant',
        content: `❌ Failed to get response. Make sure the FastAPI server is running.\n\n\`${e.message}\``
      }])
    }
  }, [problem, code, language, chatHistory])

  const handleClear = useCallback(() => {
    setResult('')
    setChatHistory([])
    setActiveAction(null)
    setError('')
  }, [])

  // Run = Execute the code locally and display the stdout/stderr
  const handleRun = useCallback(async () => {
    if (!code.trim()) return
    setIsExecuting(true)
    setExecutionResult(null)
    try {
      const data = await executeCode({ code, language })
      setExecutionResult({
        stdout: data.stdout,
        stderr: data.stderr,
        exit_code: data.exit_code,
      })
    } catch (e) {
      setExecutionResult({
        stdout: '',
        stderr: `Failed to connect to backend runner:\n${e.message}`,
        exit_code: -1,
      })
    } finally {
      setIsExecuting(false)
    }
  }, [code, language])

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header />
      <main style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <ProblemPanel
          problem={problem}
          onProblemChange={setProblem}
          onLoadSample={handleLoadSample}
        />
        <EditorPanel
          code={code}
          language={language}
          onCodeChange={setCode}
          onLanguageChange={handleLanguageChange}
          onRun={handleRun}
          isLoading={isExecuting}
          executionResult={executionResult}
          clearExecutionResult={() => setExecutionResult(null)}
        />
        <AIPanel
          onAction={handleAction}
          isLoading={isLoading}
          activeAction={activeAction}
          result={result}
          chatHistory={chatHistory}
          onChat={handleChat}
          onClear={handleClear}
        />
      </main>
    </div>
  )
}
