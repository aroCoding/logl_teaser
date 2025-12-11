import axios from 'axios'

const api = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL || '/api',  // ✅ 환경변수 사용
    timeout: 10000,   // 10초 타임아웃
})

export const translateService = {
  // 번역 API 호출
    translate: async (texts, sourceLang = 'ko', targetLang = 'en') => {
        try {
            const response = await api.post('/translate/', {
            texts: Array.isArray(texts) ? texts : [texts],
            source_lang: sourceLang,
            target_lang: targetLang
            })
            return response.data
        } catch (error) {
            console.error('번역 오류:', error)
            throw error
        }
    },

    // 지원 언어 목록
    getSupportedLanguages: async () => {
        try {
            const response = await api.get('/translate/languages/')
            return response.data
        } catch (error) {
            console.error('언어 목록 조회 오류:', error)
            throw error
        }
    }
}

export default api
