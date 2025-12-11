import { useState, useCallback } from 'react'
import { translateService } from './api'
import { koreanTranslations } from '../data/translations'

export const useTranslations = () => {
    const [currentLang, setCurrentLang] = useState('ko')
    const [translations, setTranslations] = useState(koreanTranslations)
    const [isTranslating, setIsTranslating] = useState(false)

    const translateToLanguage = useCallback(async (targetLang) => {
        if (targetLang === 'ko') {
        // 한국어로 돌아가면 원본 사용
        setTranslations(koreanTranslations)
        setCurrentLang(targetLang)
        return
        }

        if (targetLang === currentLang) return

        setIsTranslating(true)
        try {
        // 1. 모든 한국어 텍스트를 배열로 추출
        const textsToTranslate = Object.values(koreanTranslations)
        const keys = Object.keys(koreanTranslations)

        // 2. 백엔드로 번역 요청
        const result = await translateService.translate(
            textsToTranslate,
            'ko',
            targetLang
        )

        // 3. 번역된 결과를 다시 key-value 객체로 재구성
        const translatedObject = {}
        keys.forEach((key, index) => {
            translatedObject[key] = result.translations[index] || koreanTranslations[key]
        })

        setTranslations(translatedObject)
        setCurrentLang(targetLang)
        } catch (error) {
        console.error('번역 실패:', error)
        alert('번역에 실패했습니다. 다시 시도해주세요.')
        } finally {
        setIsTranslating(false)
        }
    }, [currentLang])

    return {
        translations,
        currentLang,
        translateToLanguage,
        isTranslating
    }
}