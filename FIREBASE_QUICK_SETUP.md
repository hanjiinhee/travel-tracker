# 🔥 Firebase 빠른 설정 가이드

## 🚨 **회원가입 실패 해결 방법**

### 1️⃣ **Firebase 프로젝트 생성 (5분)**

#### **Step 1: Firebase 콘솔 접속**
1. [Firebase Console](https://console.firebase.google.com/) 접속
2. Google 계정으로 로그인
3. "프로젝트 추가" 클릭

#### **Step 2: 프로젝트 설정**
```
프로젝트 이름: travel-tracker
Google Analytics: 선택사항 (체크해도 됨)
위치: 대한민국
```

### 2️⃣ **Authentication 활성화 (2분)**

#### **Step 1: Authentication 설정**
1. 좌측 메뉴에서 "Authentication" 클릭
2. "시작하기" 클릭
3. "Sign-in method" 탭 클릭

#### **Step 2: 이메일/비밀번호 활성화**
1. "이메일/비밀번호" 클릭
2. "사용 설정" 토글 ON
3. "저장" 클릭

#### **Step 3: Google 로그인 활성화 (선택사항)**
1. "Google" 클릭
2. "사용 설정" 토글 ON
3. 프로젝트 지원 이메일 설정
4. "저장" 클릭

### 3️⃣ **Firestore 데이터베이스 생성 (3분)**

#### **Step 1: Firestore 생성**
1. 좌측 메뉴에서 "Firestore Database" 클릭
2. "데이터베이스 만들기" 클릭
3. 보안 규칙: "테스트 모드에서 시작" 선택
4. 위치: "asia-northeast3 (서울)" 선택

#### **Step 2: 보안 규칙 설정**
1. "규칙" 탭 클릭
2. 다음 코드로 교체:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. "게시" 클릭

### 4️⃣ **Storage 설정 (2분)**

#### **Step 1: Storage 생성**
1. 좌측 메뉴에서 "Storage" 클릭
2. "시작하기" 클릭
3. 보안 규칙: "테스트 모드에서 시작" 선택
4. 위치: "asia-northeast3 (서울)" 선택

#### **Step 2: Storage 보안 규칙**
1. "규칙" 탭 클릭
2. 다음 코드로 교체:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. "게시" 클릭

### 5️⃣ **웹 앱 설정 (3분)**

#### **Step 1: 웹 앱 추가**
1. 프로젝트 개요에서 "웹" 아이콘 클릭
2. 앱 닉네임: `travel-tracker-web`
3. "앱 등록" 클릭

#### **Step 2: Firebase 설정 복사**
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

#### **Step 3: index.html 수정**
`index.html` 파일의 Firebase 설정 부분을 위의 설정으로 교체

### 6️⃣ **도메인 설정 (2분)**

#### **Step 1: 인증 도메인 추가**
1. Authentication > 설정 > 승인된 도메인
2. 다음 도메인들 추가:
   - `localhost`
   - `127.0.0.1`
   - `file://`

#### **Step 2: 로컬 서버 실행**
```bash
# Python 3
python -m http.server 8000

# 또는 Node.js
npx http-server
```

### 7️⃣ **테스트 (2분)**

#### **Step 1: 브라우저 접속**
- `http://localhost:8000` 접속

#### **Step 2: 회원가입 테스트**
1. "회원가입" 버튼 클릭
2. 이름, 이메일, 비밀번호 입력
3. "회원가입" 버튼 클릭

#### **Step 3: 확인**
- Firebase 콘솔 > Authentication > 사용자에서 새 사용자 확인
- Firebase 콘솔 > Firestore Database > 데이터에서 사용자 정보 확인

## 🚨 **문제 해결**

### **오류 1: "Firebase: Error (auth/configuration-not-found)"**
- **해결**: Firebase 설정이 올바르지 않음
- **방법**: `index.html`의 `firebaseConfig` 확인

### **오류 2: "Firebase: Error (auth/domain-not-authorized)"**
- **해결**: 도메인이 승인되지 않음
- **방법**: Authentication > 설정 > 승인된 도메인에 `localhost` 추가

### **오류 3: "Firebase: Error (auth/network-request-failed)"**
- **해결**: 네트워크 연결 문제
- **방법**: 로컬 서버 사용 (file:// 프로토콜 사용 금지)

### **오류 4: "Firebase: Error (auth/email-already-in-use)"**
- **해결**: 이미 사용 중인 이메일
- **방법**: 다른 이메일 사용 또는 로그인

## 📞 **도움이 필요하면**

1. **브라우저 개발자 도구** (F12) > 콘솔 탭에서 오류 메시지 확인
2. **Firebase 콘솔** > Authentication > 사용자에서 사용자 목록 확인
3. **네트워크 탭**에서 Firebase 요청 상태 확인

## ⏱️ **총 소요 시간: 약 15분**

이 가이드를 따라하면 회원가입이 정상적으로 작동합니다! 🎉
