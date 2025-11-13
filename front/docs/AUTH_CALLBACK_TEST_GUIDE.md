# 🔍 AuthCallbackPage 테스트 가이드

## 개요

이 문서는 `AuthCallbackPage` 컴포넌트의 테스트 시나리오와 확인 사항을 정리합니다.

## 📋 테스트 시나리오

### 1. ✅ 성공 케이스 - 정상적인 OAuth Callback

**시나리오**: GitHub OAuth 인증이 성공적으로 완료된 경우

**테스트 방법**:
1. `/auth` 페이지에서 GitHub 로그인 버튼 클릭
2. GitHub에서 인증 승인
3. `/auth/callback?code=xxx`로 리다이렉트

**확인 사항**:
- ✅ 콘솔에 다음 로그가 순서대로 출력되는지 확인:
  ```
  [AuthCallback] 🚀 Starting callback processing
  [AuthCallback] 📡 Calling handleCallback API...
  [OAuth] Attempting token exchange with code
  [OAuth] Exchange response: { ok: true, status: 200, ... }
  [OAuth] Authentication successful
  [AuthCallback] ✅ Authentication successful, navigating to /chat
  ```
- ✅ 응답 시간이 로그에 표시되는지 확인:
  - `apiResponseTime`: API 호출 소요 시간
  - `totalTime`: 전체 처리 시간
- ✅ localStorage에 다음 키가 저장되는지 확인:
  - `ssarchive_access_token`: JWT 토큰
  - `ssarchive_user_info`: 사용자 정보 (JSON)
- ✅ `/chat` 페이지로 자동 리다이렉트되는지 확인
- ✅ 리다이렉트가 즉시 발생하는지 확인 (상태 업데이트 대기 없이)

**예상 콘솔 출력**:
```javascript
[AuthCallback] 🚀 Starting callback processing {
  hasCode: true,
  hasError: false,
  errorDescription: null,
  timestamp: "2025-01-13T07:00:00.000Z"
}
[AuthCallback] 📡 Calling handleCallback API... {
  codeLength: 36,
  codePrefix: "0a14c2e3"
}
[OAuth] Attempting token exchange with code: {
  codePrefix: "0a14c2e3",
  codeLength: 36,
  timestamp: "2025-01-13T07:00:00.000Z",
  apiBaseUrl: "https://dev.ssarchive.site/api/"
}
[OAuth] Exchange response: {
  ok: true,
  status: 200,
  hasData: true,
  errorMessage: undefined
}
[OAuth] Persisting authentication data...
[OAuth] Authentication successful: {
  userUuid: "019a720f-bc89-75e0-afc2-9ed7770e45d3",
  nickname: "donggyu-kim12"
}
[OAuth] ✅ Token exchange completed successfully
[AuthCallback] ✅ Authentication successful, navigating to /chat {
  apiResponseTime: "234.56ms",
  totalTime: "245.78ms"
}
```

---

### 2. ❌ 에러 케이스 - GitHub OAuth Error

**시나리오**: GitHub에서 OAuth 에러가 발생한 경우

**테스트 방법**:
1. 브라우저에서 직접 접근: `/auth/callback?error=access_denied&error_description=User%20denied%20access`

**확인 사항**:
- ✅ 콘솔에 에러 로그가 출력되는지 확인:
  ```
  [AuthCallback] ❌ GitHub OAuth error detected
  ```
- ✅ 에러 메시지가 화면에 표시되는지 확인
- ✅ 3초 후 `/auth` 페이지로 리다이렉트되는지 확인
- ✅ 타이머가 정상적으로 cleanup되는지 확인

**예상 콘솔 출력**:
```javascript
[AuthCallback] 🚀 Starting callback processing {
  hasCode: false,
  hasError: true,
  errorDescription: "User denied access",
  timestamp: "2025-01-13T07:00:00.000Z"
}
[AuthCallback] ❌ GitHub OAuth error detected {
  error: "access_denied",
  errorDescription: "User denied access",
  elapsedTime: "1.23ms"
}
[AuthCallback] 🔄 Redirecting to /auth after error
```

---

### 3. ❌ 에러 케이스 - Code 없음

**시나리오**: URL에 `code` 파라미터가 없는 경우

**테스트 방법**:
1. 브라우저에서 직접 접근: `/auth/callback`

**확인 사항**:
- ✅ 콘솔에 에러 로그가 출력되는지 확인:
  ```
  [AuthCallback] ❌ No authorization code provided
  ```
- ✅ "인증 코드가 없습니다." 메시지가 화면에 표시되는지 확인
- ✅ 3초 후 `/auth` 페이지로 리다이렉트되는지 확인

**예상 콘솔 출력**:
```javascript
[AuthCallback] 🚀 Starting callback processing {
  hasCode: false,
  hasError: false,
  errorDescription: null,
  timestamp: "2025-01-13T07:00:00.000Z"
}
[AuthCallback] ❌ No authorization code provided {
  elapsedTime: "0.45ms"
}
[AuthCallback] 🔄 Redirecting to /auth (no code)
```

---

### 4. ❌ 에러 케이스 - API 호출 실패 (400 Bad Request)

**시나리오**: 잘못된 인증 코드로 API 호출 시

**테스트 방법**:
1. 브라우저에서 직접 접근: `/auth/callback?code=invalid-code-12345`

**확인 사항**:
- ✅ 콘솔에 API 에러 로그가 출력되는지 확인:
  ```
  [OAuth] Exchange response: { ok: false, status: 400, ... }
  [OAuth] ❌ Token exchange failed
  [AuthCallback] ❌ Authentication failed
  ```
- ✅ 에러 메시지가 화면에 표시되는지 확인
- ✅ 응답 시간이 로그에 표시되는지 확인
- ✅ 3초 후 `/auth` 페이지로 리다이렉트되는지 확인

**예상 콘솔 출력**:
```javascript
[AuthCallback] 🚀 Starting callback processing { ... }
[AuthCallback] 📡 Calling handleCallback API... { ... }
[OAuth] Attempting token exchange with code: { ... }
[OAuth] Exchange response: {
  ok: false,
  status: 400,
  hasData: false,
  errorMessage: "잘못된 인증 코드입니다."
}
[OAuth] ❌ Token exchange failed: 잘못된 인증 코드입니다.
[AuthCallback] ❌ Authentication failed {
  error: "잘못된 인증 코드입니다.",
  apiResponseTime: "156.78ms",
  totalTime: "167.89ms"
}
[AuthCallback] 🔄 Redirecting to /auth after failure
```

---

### 5. ❌ 에러 케이스 - API 호출 실패 (500 Server Error)

**시나리오**: 서버 오류가 발생한 경우

**테스트 방법**:
1. 백엔드 서버를 중지하거나
2. 네트워크 탭에서 API 응답을 500으로 수정

**확인 사항**:
- ✅ 콘솔에 서버 에러 로그가 출력되는지 확인
- ✅ "서버 오류가 발생했습니다." 메시지가 표시되는지 확인
- ✅ 에러 스택이 로그에 포함되는지 확인 (개발 환경)

**예상 콘솔 출력**:
```javascript
[OAuth] Exchange response: {
  ok: false,
  status: 500,
  hasData: false,
  errorMessage: "토큰 교환 중 오류가 발생했습니다."
}
[OAuth] ❌ Token exchange failed: 서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.
[AuthCallback] ❌ Authentication failed {
  error: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
  apiResponseTime: "1234.56ms",
  totalTime: "1245.67ms"
}
```

---

### 6. ❌ 에러 케이스 - 네트워크 오류

**시나리오**: 네트워크 연결이 끊어진 경우

**테스트 방법**:
1. 브라우저 개발자 도구 → Network 탭 → Offline 모드 활성화
2. GitHub 로그인 시도

**확인 사항**:
- ✅ 콘솔에 네트워크 에러 로그가 출력되는지 확인
- ✅ "네트워크 연결을 확인해주세요." 메시지가 표시되는지 확인

**예상 콘솔 출력**:
```javascript
[OAuth] Authentication error: {
  message: "네트워크 연결을 확인해주세요.",
  error: "Failed to fetch ..."
}
[OAuth] ❌ Token exchange failed: 네트워크 연결을 확인해주세요.
[AuthCallback] ❌ Authentication failed {
  error: "네트워크 연결을 확인해주세요.",
  apiResponseTime: "5000.00ms", // 타임아웃
  totalTime: "5001.23ms"
}
```

---

### 7. 🔄 중복 실행 방지 테스트

**시나리오**: 컴포넌트가 여러 번 렌더링되는 경우 (React Strict Mode)

**테스트 방법**:
1. `main.tsx`에서 `<StrictMode>`가 활성화되어 있는지 확인
2. GitHub 로그인 시도

**확인 사항**:
- ✅ 첫 번째 실행만 처리되고 나머지는 스킵되는지 확인
- ✅ 콘솔에 다음 로그가 출력되는지 확인:
  ```
  [AuthCallback] ⚠️ Already processed, skipping duplicate execution
  ```
- ✅ API 호출이 한 번만 발생하는지 확인 (Network 탭)

---

### 8. 🔄 중복 네비게이션 방지 테스트

**시나리오**: 네비게이션이 여러 번 호출되는 경우

**확인 사항**:
- ✅ `isNavigatingRef`로 중복 네비게이션이 방지되는지 확인
- ✅ 콘솔에 다음 경고가 출력되는지 확인 (발생 시):
  ```
  [AuthCallback] ⚠️ Navigation already in progress, skipping duplicate navigation
  ```

---

### 9. 🧹 Cleanup 테스트

**시나리오**: 컴포넌트가 언마운트되기 전에 타이머가 정리되는지 확인

**확인 사항**:
- ✅ 컴포넌트 언마운트 시 타이머가 정리되는지 확인
- ✅ 콘솔에 다음 로그가 출력되는지 확인:
  ```
  [AuthCallback] 🧹 Cleanup: clearing timer
  ```

---

## 📊 성능 측정 기준

### 정상적인 응답 시간

- **API 응답 시간**: 200ms ~ 1000ms (네트워크 상태에 따라 다름)
- **전체 처리 시간**: API 응답 시간 + 50ms 이내

### 경고 기준

- **API 응답 시간 > 2000ms**: 느린 응답 (네트워크 이슈 가능)
- **API 응답 시간 > 5000ms**: 타임아웃 가능성

---

## 🐛 디버깅 팁

### 콘솔 로그 필터링

개발자 도구 콘솔에서 다음 필터를 사용하여 관련 로그만 확인:

```
[AuthCallback]
[OAuth]
```

### Network 탭 확인

1. 개발자 도구 → Network 탭 열기
2. `/auth/exchange` 요청 확인:
   - **Request**: `POST /api/auth/exchange`
   - **Request Body**: `{ "code": "xxx" }`
   - **Response Status**: `200 OK` (성공 시)
   - **Response Time**: 응답 시간 확인

### localStorage 확인

개발자 도구 → Application 탭 → Local Storage에서 확인:
- `ssarchive_access_token`: JWT 토큰
- `ssarchive_user_info`: 사용자 정보 JSON

---

## ✅ 체크리스트

테스트 완료 후 다음 항목을 확인:

- [ ] 성공 케이스: 정상적으로 `/chat`으로 리다이렉트됨
- [ ] 성공 케이스: localStorage에 토큰과 사용자 정보 저장됨
- [ ] 성공 케이스: 응답 시간이 로그에 표시됨
- [ ] 에러 케이스: 모든 에러 상황에서 적절한 메시지 표시
- [ ] 에러 케이스: 에러 발생 시 3초 후 `/auth`로 리다이렉트
- [ ] 중복 실행 방지: 컴포넌트 재렌더링 시 중복 처리 방지
- [ ] 중복 네비게이션 방지: 네비게이션이 한 번만 실행됨
- [ ] Cleanup: 타이머가 정상적으로 정리됨
- [ ] 콘솔 로그: 모든 단계에서 적절한 로그 출력
- [ ] 성능: 응답 시간이 합리적인 범위 내

---

## 📝 참고 사항

- 모든 로그는 개발 환경(`import.meta.env.DEV`)에서만 출력됩니다.
- 프로덕션 환경에서는 로그가 출력되지 않습니다.
- 성능 측정은 `performance.now()` API를 사용합니다.
- 타이머 cleanup은 React의 cleanup 함수를 통해 처리됩니다.

