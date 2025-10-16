# 🗺️ Travel Tracker - 내 여행 기록 앱

한국의 도시별 여행 기록을 관리하고 통계를 확인할 수 있는 웹 애플리케이션입니다.

## ✨ 주요 기능

- **🗺️ 인터랙티브 지도**: 카카오맵 API를 활용한 한국 지도
- **📍 도시별 여행 기록**: 방문한 도시에 대한 상세 기록
- **📊 여행 통계**: 총 방문 도시 수, 방문한 도 수 표시
- **📸 사진 업로드**: 여행 사진을 함께 기록
- **🔐 사용자 인증**: Firebase Authentication을 통한 로그인/회원가입
- **☁️ 클라우드 저장**: Firebase Firestore를 통한 데이터 동기화

## 🚀 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Map API**: 카카오맵 API
- **Backend**: Firebase (Authentication, Firestore)
- **Deployment**: Vercel

## 📱 사용 방법

1. **회원가입/로그인**: 이메일 또는 Google 계정으로 로그인
2. **지도에서 도시 클릭**: 방문하고 싶은 도시를 클릭
3. **여행 기록 추가**: 날짜, 메모, 사진과 함께 기록
4. **통계 확인**: 지도 아래에서 여행 통계 확인

## 🛠️ 설치 및 실행

### 로컬 개발 환경

1. **저장소 클론**:
   ```bash
   git clone https://github.com/your-username/travel-tracker.git
   cd travel-tracker
   ```

2. **로컬 서버 실행**:
   ```bash
   python3 -m http.server 8000
   # 또는
   npx http-server
   ```

3. **브라우저에서 접속**: `http://localhost:8000`

### Firebase 설정

1. **Firebase 프로젝트 생성**: https://console.firebase.google.com
2. **Authentication 활성화**: 이메일/비밀번호, Google 로그인
3. **Firestore 데이터베이스 생성**
4. **웹 앱 추가** 후 설정 정보를 `script.js`에 입력

### 카카오맵 API 설정

1. **카카오 개발자 콘솔**: https://developers.kakao.com
2. **JavaScript 키 발급**
3. **도메인 설정**: localhost, 배포 도메인 추가
4. **API 키를 `index.html`에 입력**

## 📁 프로젝트 구조

```
travel-tracker/
├── index.html          # 메인 HTML 파일
├── styles.css          # CSS 스타일
├── script.js           # JavaScript 로직
├── map-simple.html     # 지도 테스트 파일
├── debug.html          # 디버깅용 파일
├── FIREBASE_SETUP.md   # Firebase 설정 가이드
└── README.md           # 프로젝트 설명
```

## 🎯 주요 기능 상세

### 지도 기능
- **마커 색상**: 방문 횟수에 따라 회색(미방문), 노랑(1회), 빨강(2회 이상)
- **도시 클릭**: 우측 패널에서 해당 도시의 여행 기록 확인
- **여행지 추가**: 도시별로 여행 기록 추가

### 데이터 관리
- **로컬 스토리지**: 오프라인에서도 작동
- **Firebase 동기화**: 클라우드 백업 및 다기기 동기화
- **이미지 저장**: Base64 인코딩으로 Firestore에 저장

## 🚀 배포

### Vercel 배포
1. **Vercel 계정 생성**: https://vercel.com
2. **GitHub 저장소 연결**
3. **자동 배포 설정**

### 다른 플랫폼
- **Netlify**: 드래그 앤 드롭으로 간단 배포
- **GitHub Pages**: GitHub 저장소에서 직접 배포

## 🤝 기여하기

1. **Fork** 프로젝트
2. **Feature 브랜치** 생성 (`git checkout -b feature/AmazingFeature`)
3. **변경사항 커밋** (`git commit -m 'Add some AmazingFeature'`)
4. **브랜치에 푸시** (`git push origin feature/AmazingFeature`)
5. **Pull Request** 생성

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.

---

**즐거운 여행 기록하세요! ✈️🗺️**