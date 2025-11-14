# 백엔드 OAuth 통합 가이드

프론트엔드 GitHub OAuth 통합을 위한 백엔드 구현 가이드입니다.

## 🔍 현재 문제 분석 (2025-01-13 업데이트)

### 문제 상황

1. GitHub OAuth 인증은 성공적으로 완료됨
2. 백엔드가 UUID 형태의 세션 코드(`7ae515c7-69be-4f3c-974d-7f53e8daf6a0`)를 생성하여 프론트엔드로 리다이렉트
3. 프론트엔드가 `/auth/exchange` 엔드포인트를 호출하려 하지만, **백엔드에 해당 엔드포인트가 없어서 "잘못된 요청입니다" 에러 발생**

### 근본 원인

**Spring OAuth2 Client와 프론트엔드 간의 인증 방식 불일치:**

1. **백엔드 (Spring OAuth2 Client):**
   - Spring Security OAuth2 Client가 GitHub 인증을 완전히 처리
   - 세션 기반 인증으로 UUID 형태의 세션 코드 생성
   - `/auth/exchange` 엔드포인트가 구현되지 않음

2. **프론트엔드 (React):**
   - GitHub authorization code를 받아 토큰으로 교환하려 함
   - JWT 기반 인증을 기대
   - `/auth/exchange` API를 호출하려 하지만 존재하지 않음

### 현재 플로우 (문제)

```
1. 프론트엔드 → 백엔드 /auth/login/github
2. 백엔드 → GitHub OAuth
3. GitHub → 백엔드 /login/oauth2/code/github?code=xxx  ❌
4. (프론트엔드가 code를 받지 못함)
```

---

## ✅ 긴급 해결 방안

**백엔드에서 `/auth/exchange` 엔드포인트를 구현해주세요.**

### 즉시 구현 필요한 API

```java
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    /**
     * 세션 코드를 JWT 토큰으로 교환
     * 프론트엔드가 이 엔드포인트를 호출하고 있음
     */
    @PostMapping("/exchange")
    public ResponseEntity<ExchangeCodeResponse> exchangeCode(@RequestBody ExchangeCodeRequest request) {
        try {
            // 세션 코드로 사용자 정보 조회
            User user = authService.getUserBySessionCode(request.getCode());

            if (user == null) {
                return ResponseEntity.badRequest().body(
                    ExchangeCodeResponse.error("잘못된 인증 코드입니다.")
                );
            }

            // JWT 토큰 생성
            String accessToken = jwtTokenProvider.generateToken(user);

            // 응답 생성
            ExchangeCodeResponse response = ExchangeCodeResponse.builder()
                .accessToken(accessToken)
                .userUuid(user.getUuid())
                .name(user.getName())
                .nickname(user.getNickname())
                .build();

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.status(500).body(
                ExchangeCodeResponse.error("토큰 교환 중 오류가 발생했습니다.")
            );
        }
    }
}
```

### 요청/응답 형식

**요청 (POST /api/auth/exchange):**
```json
{
  "code": "7ae515c7-69be-4f3c-974d-7f53e8daf6a0"
}
```

**성공 응답:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "userUuid": "user-uuid-123",
  "name": "홍길동",
  "nickname": "gildong"
}
```

**실패 응답:**
```json
{
  "message": "잘못된 인증 코드입니다.",
  "status": 400
}
```

---

## 📝 장기 해결 방안

두 가지 방안 중 하나를 선택하여 구현해주세요.

### 방안 1: code를 프론트엔드로 전달 (권장)

백엔드가 GitHub callback을 받은 후 프론트엔드로 `code` 전달합니다.

#### 백엔드 구현

```java
@RestController
@RequestMapping("/login/oauth2/code")
public class OAuthCallbackController {

    @Value("${frontend.url}")
    private String frontendUrl;  // http://localhost:5177 (개발) 또는 https://dev.ssarchive.site (프로덕션)

    @GetMapping("/github")
    public RedirectView handleGitHubCallback(
        @RequestParam String code,
        @RequestParam String state
    ) {
        // 프론트엔드 /auth/callback으로 code 전달
        String redirectUrl = String.format("%s/auth/callback?code=%s&state=%s",
            frontendUrl, code, state);

        return new RedirectView(redirectUrl);
    }
}
```

#### 프론트엔드 플로우 (이미 구현됨)

```
1. 프론트엔드 → 백엔드 /auth/login/github
2. 백엔드 → GitHub OAuth
3. GitHub → 백엔드 /login/oauth2/code/github?code=xxx
4. 백엔드 → 프론트엔드 /auth/callback?code=xxx&state=xxx  ✅
5. 프론트엔드 → 백엔드 /auth/exchange (POST { code })
6. 백엔드 → 프론트엔드 (accessToken, userInfo)
```

---

### 방안 2: 통합 처리 (더 간단)

백엔드에서 GitHub 토큰 교환과 JWT 발급까지 모두 처리하고 프론트엔드로 JWT 전달합니다.

#### 백엔드 구현

```java
@RestController
@RequestMapping("/login/oauth2/code")
public class OAuthCallbackController {

    @Value("${frontend.url}")
    private String frontendUrl;

    @Autowired
    private GitHubOAuthService gitHubOAuthService;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @GetMapping("/github")
    public RedirectView handleGitHubCallback(@RequestParam String code) {
        try {
            // 1. GitHub에서 access token 받기
            String githubToken = gitHubOAuthService.exchangeCode(code);

            // 2. GitHub API로 사용자 정보 가져오기
            GitHubUser githubUser = gitHubOAuthService.getUserInfo(githubToken);

            // 3. 사용자 등록 또는 조회
            User user = userService.findOrCreateUser(githubUser);

            // 4. JWT 토큰 생성
            String jwtToken = jwtTokenProvider.generateToken(user);

            // 5. 프론트엔드로 토큰 전달
            String redirectUrl = String.format("%s/auth/callback?token=%s",
                frontendUrl, jwtToken);

            return new RedirectView(redirectUrl);

        } catch (Exception e) {
            // 에러 발생 시 프론트엔드로 에러 전달
            String errorUrl = String.format("%s/auth/callback?error=oauth_failed&error_description=%s",
                frontendUrl, URLEncoder.encode(e.getMessage(), StandardCharsets.UTF_8));

            return new RedirectView(errorUrl);
        }
    }
}
```

#### GitHubOAuthService 예시

```java
@Service
public class GitHubOAuthService {

    @Value("${github.client-id}")
    private String clientId;

    @Value("${github.client-secret}")
    private String clientSecret;

    private final RestTemplate restTemplate = new RestTemplate();

    /**
     * GitHub 인증 코드를 액세스 토큰으로 교환
     */
    public String exchangeCode(String code) {
        String tokenUrl = "https://github.com/login/oauth/access_token";

        Map<String, String> params = new HashMap<>();
        params.put("client_id", clientId);
        params.put("client_secret", clientSecret);
        params.put("code", code);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));

        HttpEntity<Map<String, String>> request = new HttpEntity<>(params, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(tokenUrl, request, Map.class);

        if (response.getStatusCode() == HttpStatus.OK) {
            return (String) response.getBody().get("access_token");
        }

        throw new RuntimeException("Failed to exchange GitHub code");
    }

    /**
     * GitHub API로 사용자 정보 가져오기
     */
    public GitHubUser getUserInfo(String accessToken) {
        String userUrl = "https://api.github.com/user";

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(accessToken);
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));

        HttpEntity<String> request = new HttpEntity<>(headers);

        ResponseEntity<GitHubUser> response = restTemplate.exchange(
            userUrl, HttpMethod.GET, request, GitHubUser.class);

        if (response.getStatusCode() == HttpStatus.OK) {
            return response.getBody();
        }

        throw new RuntimeException("Failed to get GitHub user info");
    }
}
```

#### 프론트엔드 플로우 (이미 구현됨)

```
1. 프론트엔드 → 백엔드 /auth/login/github
2. 백엔드 → GitHub OAuth
3. GitHub → 백엔드 /login/oauth2/code/github?code=xxx
4. 백엔드: GitHub 토큰 교환 + JWT 생성
5. 백엔드 → 프론트엔드 /auth/callback?token=xxx  ✅
6. 프론트엔드: 토큰 저장 및 로그인 완료
```

---

## 🔧 환경 변수 설정

### application.yml (또는 application.properties)

```yaml
# GitHub OAuth
github:
  client-id: ${GITHUB_CLIENT_ID}
  client-secret: ${GITHUB_CLIENT_SECRET}

# 프론트엔드 URL (환경별)
frontend:
  url: ${FRONTEND_URL:http://localhost:5173}  # 개발: http://localhost:5173, 프로덕션: https://dev.ssarchive.site
```

### 환경별 설정

**개발 환경:**
```env
GITHUB_CLIENT_ID=Ov23li8E4ADgVkFUxJBC
GITHUB_CLIENT_SECRET=your_client_secret
FRONTEND_URL=http://localhost:5173
```

**프로덕션 환경:**
```env
GITHUB_CLIENT_ID=Ov23li8E4ADgVkFUxJBC
GITHUB_CLIENT_SECRET=your_client_secret
FRONTEND_URL=https://dev.ssarchive.site
```

---

## 📋 프론트엔드 구현 상태

프론트엔드는 **두 가지 방안을 모두 지원**하도록 이미 구현되었습니다:

### AuthCallbackPage.tsx 동작

```tsx
// 방안 2: token을 직접 받는 경우
if (token) {
  localStorage.setItem('ssarchive_access_token', token)
  navigate('/chat')
  return
}

// 방안 1: code를 받아서 /auth/exchange로 교환하는 경우
if (code) {
  await fetch('/auth/exchange', {
    method: 'POST',
    body: JSON.stringify({ code }),
  })
  navigate('/chat')
}
```

---

## 🎯 권장 사항

### 방안 1 vs 방안 2 비교

| 항목 | 방안 1 (code 전달) | 방안 2 (통합 처리) |
|------|-------------------|-------------------|
| **구현 복잡도** | 보통 | 낮음 |
| **프론트엔드 API 호출** | 2번 (login, exchange) | 1번 (login) |
| **보안** | code는 1회용, 안전 | token이 URL에 노출 ⚠️ |
| **에러 처리** | 프론트엔드에서 제어 가능 | 백엔드에서 일괄 처리 |
| **유연성** | 높음 (프론트엔드 제어) | 낮음 (백엔드 중심) |

**권장: 방안 2 (통합 처리)**
- 구현이 더 간단함
- 프론트엔드 API 호출 1회 감소
- 백엔드에서 에러 처리 일괄 관리
- `/auth/exchange` 엔드포인트 불필요

---

## ✅ 체크리스트

백엔드 팀이 확인해야 할 사항:

- [ ] GitHub OAuth App Client ID/Secret 설정 확인
- [ ] `/login/oauth2/code/github` 엔드포인트 구현
- [ ] 프론트엔드 URL로 리다이렉트 구현
- [ ] 환경별 프론트엔드 URL 설정 (개발/프로덕션)
- [ ] GitHub API 토큰 교환 로직 구현 (방안 2 선택 시)
- [ ] JWT 토큰 생성 로직 구현 (방안 2 선택 시)
- [ ] 에러 처리 및 프론트엔드 에러 전달
- [ ] CORS 설정 확인 (프론트엔드 도메인 허용)

---

## 🧪 테스트 방법

### 1. 로컬 테스트

1. 백엔드 서버 실행
2. 프론트엔드 서버 실행 (`npm run dev`)
3. 브라우저에서 `http://localhost:5173/auth` 접속
4. "GitHub로 계속하기" 버튼 클릭
5. GitHub 로그인 및 승인
6. 프론트엔드 `/auth/callback`으로 리다이렉트 확인
7. 콘솔에서 `code` 또는 `token` 파라미터 확인
8. `/chat` 페이지로 이동 확인

### 2. 네트워크 디버깅

**Chrome DevTools → Network 탭:**
- `/auth/login/github` 요청 확인
- GitHub OAuth 리다이렉트 확인
- `/login/oauth2/code/github` 요청 확인
- 프론트엔드 `/auth/callback` 리다이렉트 확인

---

## 📞 문의

프론트엔드 구현 관련 문의사항이 있으면 프론트엔드 팀에 연락주세요.

**참고 파일:**
- [src/feature/auth/hooks/useGitHubAuth.ts](../src/feature/auth/hooks/useGitHubAuth.ts)
- [src/feature/auth/pages/AuthCallbackPage.tsx](../src/feature/auth/pages/AuthCallbackPage.tsx)
- [src/shared/api/authApi.ts](../src/shared/api/authApi.ts)
