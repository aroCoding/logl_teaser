# Logl.ai 티저 페이지

## 프로젝트 개요

logl.ai 서비스 출시를 위한 원페이지 티저 웹사이트

- **Frontend**: React (원페이지 레이아웃) → Cloudflare Pages
- **Backend**: Django (번역 API) → Railways
- **배포**: 분리 배포 (Frontend: Cloudflare, Backend: Railways)

## 프로젝트 구조

```
logl-teaser/
├── backend/                     # Django 프로젝트
│   ├── config/                  # Django 설정
│   │   ├── __init__.py
│   │   ├── settings.py          # 프로젝트 설정
│   │   ├── urls.py              # 메인 URL 라우팅
│   │   ├── wsgi.py              # WSGI 설정
│   │   └── asgi.py              # ASGI 설정
│   ├── apps/
│   │   └── translate/           # Google Translation API 앱
│   │       ├── __init__.py
│   │       ├── views.py         # 번역 API 뷰
│   │       └── urls.py          # 번역 URL 라우팅
│   ├── requirements.txt         # Python 의존성
│   └── manage.py                # Django 관리 스크립트
├── frontend/                    # React 프로젝트
│   ├── src/
│   │   ├── components/          # 재사용 가능한 컴포넌트
│   │   │   ├── Header.jsx       # 헤더 컴포넌트
│   │   │   ├── Button.jsx       # 버튼 컴포넌트
│   │   │   ├── Input.jsx        # 입력 컴포넌트
│   │   │   ├── Select.jsx       # 셀렉트 컴포넌트
│   │   │   ├── AppIcon.jsx     # 아이콘 컴포넌트
│   │   │   ├── ScrollProgressIndicator.jsx
│   │   │   ├── ConversionProgressIndicator.jsx
│   │   │   ├── FloatingWaitlistPopup.jsx
│   │   │   ├── AnimatedFooterNavigation.jsx
│   │   │   └── MobileDemoPhone.jsx
│   │   ├── pages/               # 페이지 컴포넌트
│   │   │   ├── landing-page/    # 랜딩 페이지
│   │   │   │   ├── index.jsx
│   │   │   │   ├── HeroSection.jsx
│   │   │   │   ├── IntroductionSection.jsx
│   │   │   │   ├── AppMenuSection.jsx
│   │   │   │   ├── PositionedMobileDemo.jsx
│   │   │   │   ├── LoglVideoSection.jsx
│   │   │   │   └── FooterSection.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/            # API 및 비즈니스 로직
│   │   │   ├── api.js           # Django API 클라이언트
│   │   │   ├── useTranslations.js  # 번역 훅
│   │   │   └── useAutoSlide.js    # 자동 슬라이드 훅
│   │   ├── utils/               # 유틸리티 함수
│   │   │   ├── cn.js            # 클래스명 유틸
│   │   │   └── analytics.js     # 분석 유틸
│   │   ├── data/                # 정적 데이터
│   │   │   └── translations.js # 한국어 원본 번역 데이터
│   │   ├── styles/              # 스타일 파일
│   │   ├── App.jsx              # 메인 앱 컴포넌트
│   │   ├── Routes.jsx           # 라우팅 설정
│   │   └── index.jsx            # 진입점
│   ├── public/                  # 정적 파일
│   │   ├── _redirects           # Cloudflare Pages 리다이렉트
│   │   ├── manifest.json       # PWA 매니페스트
│   │   └── robots.txt
│   ├── index.html               # HTML 템플릿
│   ├── preview.html
│   └── package.json             # Node.js 의존성
└── README.md
```

## 백엔드 주요 기능

### 번역 서비스 (Google Translation API 연동)

**목적**: 티저 페이지 콘텐츠를 드롭다운으로 선택한 언어로 실시간 번역

**지원 언어**:
한국어, 영어, 일본어 등 총 26개 언어

**Django API**:
```python
# 텍스트 번역
POST /api/translate/
Request: {
  "texts": [
    "환영합니다", 
    "logl.ai는 한국의 외국인과 현지인을 연결합니다",
    "5가지 통합 서비스"
  ],
  "source_lang": "ko",
  "target_lang": "en"
}

Response: {
  "translations": [
    "Welcome",
    "logl.ai connects foreigners and locals in Korea", 
    "5 integrated services"
  ],
  "source_lang": "ko",
  "target_lang": "en"
}
```

## 기술 스택

### Frontend (React)
- **빌드 도구**: Vite
- **스타일링**: Tailwind CSS
- **HTTP 클라이언트**: Axios
- **상태 관리**: React Hooks

### Backend (Django)
- **프레임워크**: Django REST Framework
- **외부 API**: Google Cloud Translation API

### 배포/인프라
- **Frontend 호스팅**: Cloudflare Pages
- **Backend 호스팅**: Railways
- **CDN**: Cloudflare
- **도메인**: www.logl.ai

## 개발 환경 설정

### 1. Backend 설정
```bash
# 가상환경 생성 및 활성화
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 의존성 설치
cd backend
pip install -r requirements.txt

# 환경변수 설정 (.env 파일 생성)
GOOGLE_TRANSLATE_API_KEY=your_google_api_key

# 개발 서버 실행
python manage.py runserver
```

### 2. Frontend 설정
```bash
# 의존성 설치
cd frontend
npm install

# 개발 서버 실행
npm run dev
```

## 배포 과정

### Frontend 배포 (Cloudflare Pages)

1. **GitHub에 푸시**
```bash
git add .
git commit -m "Deploy to Cloudflare"
git push origin main
```

2. **Cloudflare Pages 설정**
   - Cloudflare 대시보드에서 Pages 프로젝트 생성
   - GitHub 저장소 연결
   - 빌드 설정:
     - Build command: `cd frontend && npm install && npm run build`
     - Build output directory: `frontend/dist`
   - 환경 변수 설정:
     - `VITE_API_URL`: Backend API URL (Railways URL)

### Backend 배포 (Railways)
1. **Railways 프로젝트 생성**
   - GitHub 저장소 연결
   - `backend` 폴더를 루트로 설정

2. **환경 변수 설정**
   - `GOOGLE_TRANSLATE_API_KEY`: Google Translation API 키
   - `SECRET_KEY`: Django Secret Key
   - `DEBUG`: `False` (프로덕션)
   - `ALLOWED_HOSTS`: Backend 도메인
   - `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`: PostgreSQL 설정

3. **배포**
   - Railways가 자동으로 감지하여 배포
   - 또는 수동으로 Deploy 버튼 클릭

## API 문서

### Translation Endpoints  
- `POST /api/translate/` - 텍스트 번역
- `GET /api/translate/languages/` - 지원 언어 목록 조회

## 주요 특징

1. **원페이지 디자인**: 스크롤 기반 섹션 레이아웃
2. **실시간 번역**: 드롭다운 언어 선택으로 페이지 콘텐츠 즉시 번역
3. **반응형 디자인**: 모바일/데스크톱 최적화
4. **분리 배포**: Frontend와 Backend 독립적 배포 및 스케일링

## 성능 최적화

- **번역**: 번역 결과 캐싱으로 중복 번역 방지
- **정적 파일**: Cloudflare CDN 자동 최적화
- **이미지**: WebP 포맷 + Lazy Loading
- **API 호출**: Axios를 통한 효율적인 API 통신