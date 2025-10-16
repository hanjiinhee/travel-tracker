# 🔥 Firebase 설정 가이드

## 1️⃣ Firebase 프로젝트 생성

### 1. Firebase 콘솔 접속
- [Firebase Console](https://console.firebase.google.com/) 접속
- Google 계정으로 로그인

### 2. 새 프로젝트 생성
- "프로젝트 추가" 클릭
- 프로젝트 이름: `travel-tracker` (또는 원하는 이름)
- Google Analytics 활성화 (선택사항)
- "프로젝트 만들기" 클릭

## 2️⃣ Authentication 설정

### 1. Authentication 활성화
- 좌측 메뉴에서 "Authentication" 클릭
- "시작하기" 클릭
- "이메일/비밀번호" 탭에서 "사용 설정" 클릭
- "Google" 탭에서 "사용 설정" 클릭

### 2. Google 로그인 설정
- Google 프로젝트 선택 또는 새로 생성
- 지원 이메일 설정
- "저장" 클릭

## 3️⃣ Firestore 데이터베이스 설정

### 1. Firestore 생성
- 좌측 메뉴에서 "Firestore Database" 클릭
- "데이터베이스 만들기" 클릭
- 보안 규칙: "테스트 모드에서 시작" 선택
- 위치: `asia-northeast3` (서울) 선택

### 2. 보안 규칙 설정
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /travels/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## 4️⃣ Storage 설정

### 1. Storage 활성화
- 좌측 메뉴에서 "Storage" 클릭
- "시작하기" 클릭
- 보안 규칙: "테스트 모드에서 시작" 선택
- 위치: `asia-northeast3` (서울) 선택

### 2. Storage 보안 규칙 설정
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /travels/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 3. Firestore 보안 규칙 (사용자 정보)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /travels/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    match /users/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.uid;
    }
  }
}
```

## 5️⃣ 웹 앱 설정

### 1. 웹 앱 추가
- 프로젝트 개요에서 "웹" 아이콘 클릭
- 앱 닉네임: `travel-tracker-web`
- "앱 등록" 클릭

### 2. Firebase 설정 복사
- Firebase SDK 설정 코드가 표시됨
- `firebaseConfig` 객체를 복사

### 3. index.html 수정
```javascript
const firebaseConfig = {
    apiKey: "여기에_복사한_API_키",
    authDomain: "여기에_복사한_AUTH_DOMAIN",
    projectId: "여기에_복사한_PROJECT_ID",
    storageBucket: "여기에_복사한_STORAGE_BUCKET",
    messagingSenderId: "여기에_복사한_SENDER_ID",
    appId: "여기에_복사한_APP_ID"
};
```

## 6️⃣ 도메인 설정

### 1. 인증 도메인 추가
- Authentication > 설정 > 승인된 도메인
- 다음 도메인들 추가:
  - `localhost`
  - `127.0.0.1`
  - `file://` (로컬 파일용)

### 2. Storage 도메인 설정
- Storage > 규칙
- 위의 보안 규칙 적용

## 7️⃣ 테스트

### 1. 로컬 서버 실행
```bash
# Python 3
python -m http.server 8000

# 또는 Node.js
npx http-server
```

### 2. 브라우저에서 접속
- `http://localhost:8000` 접속
- 회원가입/로그인 테스트
- 여행지 추가 테스트

## 🚨 주의사항

### 보안
- 프로덕션 환경에서는 보안 규칙을 더 엄격하게 설정
- API 키는 클라이언트에 노출되므로 민감한 데이터는 서버에서 처리

### 비용
- Firebase 무료 티어:
  - Firestore: 1GB 저장소, 50,000 읽기/일
  - Storage: 5GB 저장소, 1GB 다운로드/일
  - Authentication: 무제한

### 백업
- Firestore 데이터는 자동 백업됨
- 중요한 데이터는 별도 백업 권장

## 🔧 문제 해결

### 1. CORS 오류
- 로컬 서버 사용 (file:// 프로토콜 사용 금지)

### 2. 인증 오류
- 도메인이 승인된 도메인에 등록되었는지 확인
- Firebase 설정이 올바른지 확인

### 3. Storage 오류
- 보안 규칙이 올바른지 확인
- 파일 크기 제한 확인 (5MB)

## 📞 지원

문제가 발생하면:
1. 브라우저 개발자 도구 콘솔 확인
2. Firebase 콘솔에서 오류 로그 확인
3. 네트워크 탭에서 요청 상태 확인
