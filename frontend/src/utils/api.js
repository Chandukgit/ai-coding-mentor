import axios from 'axios'

const api = axios.create({
  baseURL: '/api/v1',
  timeout: 60000,
})

export const analyzeCode = async ({ problem, code, language, action }) => {
  const { data } = await api.post('/analyze', { problem, code, language, action })
  return data
}

export const sendChat = async ({ problem, code, language, question, history }) => {
  const { data } = await api.post('/chat', { problem, code, language, question, history })
  return data
}

export const executeCode = async ({ code, language }) => {
  const { data } = await api.post('/execute', { code, language })
  return data
}

export default api
