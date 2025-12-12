import os
from pathlib import Path
from dotenv import load_dotenv
from google.cloud import translate_v2 as translate
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

# backend/.env 파일 로드
# views.py 위치: backend/apps/translate/views.py
# .parent.parent.parent = backend/
# 개발용 환경 변수 로드
BASE_DIR = Path(__file__).resolve().parent.parent.parent
env_path = BASE_DIR / '.env'
load_dotenv(env_path)

# Google Translation API 클라이언트 초기화
def get_translate_client():
    api_key = os.environ.get('GOOGLE_TRANSLATE_API_KEY')
    return translate.Client(credentials=None, key=api_key)

@api_view(['POST'])
def translate_text(request):
    try:
        # 요청 데이터 파싱
        texts = request.data.get('texts', [])
        source_lang = request.data.get('source_lang', 'ko')
        target_lang = request.data.get('target_lang', 'en')
        
        if not texts:
            return Response(
                {'error': 'texts 필드가 필요합니다'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Google Translation API 호출
        translate_client = get_translate_client()
        
        # 텍스트 배열을 한 번에 번역
        results = translate_client.translate(
            texts,
            source_language=source_lang,
            target_language=target_lang
        )
        
        # 번역 결과 추출
        translations = []
        if isinstance(results, list):
            translations = [result['translatedText'] for result in results]
        else:
            translations = [results['translatedText']]
            
        return Response({
            'translations': translations,
            'source_lang': source_lang,
            'target_lang': target_lang,
            'count': len(translations)
        })
        
    except Exception as e:
        return Response(
            {'error': f'번역 오류: {str(e)}'}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
def supported_languages(request):
    """Google Translation API가 지원하는 언어 목록 반환"""
    try:
        translate_client = get_translate_client()
        languages = translate_client.get_languages()
        
        # Google API에서 반환된 언어 목록을 그대로 반환
        # 프론트엔드에서 필요한 언어만 필터링하여 사용
        return Response({
            'languages': languages
        })
        
    except Exception as e:
        return Response(
            {'error': f'언어 목록 조회 오류: {str(e)}'}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
