/**
 * Artifact template generators
 * 대화 내용과 유저 컨텍스트를 기반으로 TIL, Log, Idea 문서 자동 생성
 */

import type {
  TILArtifact,
  TroubleshootingLogArtifact,
  ProjectIdeaArtifact,
} from '../types/artifact'
import type { UserContext } from '../types/context'

/**
 * TIL 문서 생성
 * Learning 대화에서 학습한 내용을 TIL 문서로 변환
 */
export const generateTIL = (
  sessionId: string,
  userMessage: string,
  aiResponse: string,
  userContext: UserContext,
): TILArtifact => {
  const today = new Date().toISOString().split('T')[0]
  const topic = extractTopic(userMessage)
  const techStack = extractTechStack(userMessage, aiResponse, userContext)
  const concepts = extractConcepts(aiResponse)

  const content = `# TIL: ${topic}

**날짜**: ${today}
**난이도**: Intermediate
**관련 기술**: ${techStack.join(', ')}

## 📚 학습 내용

${concepts.map((c, i) => `${i + 1}. ${c}`).join('\n')}

## 💡 핵심 개념

${aiResponse.includes('**') ? aiResponse.split('**')[1] || '학습 내용 요약' : '학습 내용 요약'}

## 🔍 질문과 답변

**Q**: ${userMessage}

**A**: ${aiResponse.substring(0, 300)}...

## 🛠️ 실습 예제

\`\`\`${techStack[0]?.toLowerCase() || 'javascript'}
// TODO: 실제 Backend 연동 시 GPT-5가 코드 예제 자동 생성
// 사용자의 질문과 컨텍스트를 기반으로 맞춤형 코드 제공
\`\`\`

## 📌 요약

- ${concepts[0] || '핵심 개념 1'}
- ${concepts[1] || '핵심 개념 2'}
- 추가 학습 필요: ${techStack.join(', ')}

## 🔗 참고 자료

- [공식 문서](https://example.com)
- 관련 커밋: ${userContext.recent_commits[0]?.sha || 'N/A'}

---
*자동 생성: SSArchive Learning Tutor*
`

  return {
    id: `til-${Date.now()}`,
    type: 'til',
    title: `TIL: ${topic}`,
    content,
    created_at: new Date().toISOString(),
    session_id: sessionId,
    github_saved: false,
    metadata: {
      topic,
      tech_stack: techStack,
      difficulty: 'intermediate',
      concepts_learned: concepts,
      code_examples: [
        {
          language: techStack[0]?.toLowerCase() || 'javascript',
          code: '// 예제 코드',
          description: '기본 사용법',
        },
      ],
      related_commits: userContext.recent_commits.slice(0, 2).map((c) => c.sha),
    },
  }
}

/**
 * Troubleshooting Log 생성
 * Debug 대화에서 해결한 문제를 로그로 기록
 */
export const generateTroubleshootingLog = (
  sessionId: string,
  userMessage: string,
  aiResponse: string,
  userContext: UserContext,
): TroubleshootingLogArtifact => {
  const today = new Date().toISOString().split('T')[0]
  const errorType = extractErrorType(userMessage)
  const techStack = extractTechStack(userMessage, aiResponse, userContext)

  const content = `# Troubleshooting Log: ${errorType}

**날짜**: ${today}
**환경**: Development
**기술 스택**: ${techStack.join(', ')}

## ⚠️ 문제 상황

${userMessage}

## 🔍 근본 원인

${aiResponse.includes('분석') ? aiResponse.split('분석')[1]?.substring(0, 200) || '원인 분석 중...' : '원인 분석 중...'}

## ✅ 해결 방법

1. 에러 메시지 확인
2. 관련 파일 검토: ${userContext.recent_commits[0]?.files_changed.join(', ') || 'N/A'}
3. 코드 수정 및 테스트
4. 재발 방지 조치

## 🛡️ 재발 방지 체크리스트

- [ ] 유사한 패턴의 코드 검토
- [ ] 테스트 케이스 추가
- [ ] 문서화 업데이트
- [ ] 팀원과 공유

## 📊 해결 시간

예상: ~45분 (유사 경험 기준)

## 🔗 관련 정보

- 과거 유사 에러: ${userContext.troubleshooting_patterns[0]?.error_type || 'N/A'}
- 참고 커밋: ${userContext.recent_commits[0]?.sha || 'N/A'}

---
*자동 생성: SSArchive Debug Assistant*
`

  return {
    id: `log-${Date.now()}`,
    type: 'troubleshooting_log',
    title: `Troubleshooting: ${errorType}`,
    content,
    created_at: new Date().toISOString(),
    session_id: sessionId,
    github_saved: false,
    metadata: {
      error_type: errorType,
      error_message: userMessage,
      tech_stack: techStack,
      environment: 'development',
      root_cause: '원인 분석 중',
      solution: '해결 방법 정리 중',
      prevention_checklist: [
        '유사 패턴 검토',
        '테스트 추가',
        '문서화',
        '팀 공유',
      ],
      resolution_time_minutes: 45,
      related_commits: userContext.recent_commits.slice(0, 2).map((c) => c.sha),
    },
  }
}

/**
 * Project Idea 문서 생성
 * Project 대화에서 프로젝트 아이디어를 구조화된 문서로 변환
 */
export const generateProjectIdea = (
  sessionId: string,
  userMessage: string,
  _aiResponse: string,
  userContext: UserContext,
): ProjectIdeaArtifact => {
  const today = new Date().toISOString().split('T')[0]
  const projectName = extractProjectName(userMessage)
  const techStack = userContext.profile.tech_stack
    .filter((t) => t.proficiency === 'adopt')
    .slice(0, 4)
    .map((t) => t.name)

  const content = `# Project Idea: ${projectName}

**작성일**: ${today}
**기획자**: ${userContext.profile.github_username}

## 📝 프로젝트 개요

${userMessage}

## 🎯 타겟 사용자

개발자, 학습자, SSAFY 교육생

## 🛠️ 기술 스택

- Frontend: ${techStack.filter((t) => t.includes('React') || t.includes('TypeScript')).join(', ') || 'React, TypeScript'}
- Backend: ${techStack.filter((t) => t.includes('Spring') || t.includes('Node')).join(', ') || 'Spring Boot'}
- Database: PostgreSQL
- Deployment: Docker, AWS

## ✨ MVP 핵심 기능

1. 사용자 인증 (GitHub OAuth)
2. 핵심 기능 구현
3. 데이터 저장 및 조회
4. 기본 UI/UX

## 📅 단계별 구현 계획

### Phase 1: 기획 및 설계 (1-2주)
- [ ] 요구사항 정의
- [ ] DB 스키마 설계
- [ ] API 설계
- [ ] UI/UX 와이어프레임

### Phase 2: MVP 개발 (3-4주)
- [ ] 인증 시스템 구현
- [ ] 핵심 기능 개발
- [ ] 기본 UI 구현
- [ ] 테스트

### Phase 3: 배포 및 피드백 (1-2주)
- [ ] 배포 환경 구축
- [ ] 베타 테스트
- [ ] 피드백 수집 및 개선

## ⚠️ 예상 도전 과제

- ${userContext.project_context.active_projects[0]?.challenges_faced[0] || '기술 스택 학습'}
- ${userContext.project_context.active_projects[0]?.challenges_faced[1] || 'API 설계 복잡도'}
- 성능 최적화
- 사용자 경험 개선

## 🔗 참고 프로젝트

- ${userContext.project_context.active_projects[0]?.name || 'N/A'}
- 유사 프로젝트: GitHub에서 검색

## 📊 성공 지표

- 사용자 만족도 > 80%
- 응답 시간 < 200ms
- 테스트 커버리지 > 70%

---
*자동 생성: SSArchive Project Planner*
`

  return {
    id: `idea-${Date.now()}`,
    type: 'project_idea',
    title: `Project: ${projectName}`,
    content,
    created_at: new Date().toISOString(),
    session_id: sessionId,
    github_saved: false,
    metadata: {
      project_name: projectName,
      description: userMessage,
      tech_stack: techStack,
      mvp_features: [
        '사용자 인증',
        '핵심 기능 구현',
        '데이터 관리',
        '기본 UI',
      ],
      implementation_phases: [
        {
          phase: 'Phase 1: 기획 및 설계',
          tasks: ['요구사항 정의', 'DB 설계', 'API 설계', 'UI 와이어프레임'],
          estimated_weeks: 2,
        },
        {
          phase: 'Phase 2: MVP 개발',
          tasks: ['인증 구현', '핵심 기능 개발', 'UI 구현', '테스트'],
          estimated_weeks: 4,
        },
        {
          phase: 'Phase 3: 배포 및 피드백',
          tasks: ['배포 환경', '베타 테스트', '피드백 수집'],
          estimated_weeks: 2,
        },
      ],
      target_users: '개발자, 학습자',
      key_challenges: [
        userContext.project_context.active_projects[0]?.challenges_faced[0] ||
          '기술 스택 학습',
        '성능 최적화',
        '사용자 경험',
      ],
      related_projects: userContext.project_context.active_projects.map(
        (p) => p.name,
      ),
    },
  }
}

// ========================================
// Helper Functions
// ========================================

function extractTopic(message: string): string {
  // 간단한 키워드 추출 (실제로는 GPT-5가 분석)
  const keywords = [
    'React',
    'TypeScript',
    'JavaScript',
    'Python',
    'Spring',
    'Docker',
  ]
  const found = keywords.find((k) => message.includes(k))
  return found || message.substring(0, 30).trim()
}

function extractErrorType(message: string): string {
  if (message.toLowerCase().includes('cors')) return 'CORS Error'
  if (message.toLowerCase().includes('type')) return 'TypeError'
  if (message.toLowerCase().includes('null')) return 'NullPointerException'
  if (message.toLowerCase().includes('401') || message.toLowerCase().includes('auth')) return 'Authentication Error'
  return 'Unknown Error'
}

function extractProjectName(message: string): string {
  // 프로젝트명 추출 (실제로는 GPT-5가 생성)
  if (message.length < 50) return message.trim()
  return message.substring(0, 30).trim() + '...'
}

function extractTechStack(
  userMessage: string,
  aiResponse: string,
  userContext: UserContext,
): string[] {
  // 메시지에서 언급된 기술 + 사용자의 주력 기술
  const allText = `${userMessage} ${aiResponse}`.toLowerCase()
  const userTechs = userContext.profile.tech_stack
    .filter((t) => allText.includes(t.name.toLowerCase()))
    .map((t) => t.name)

  return userTechs.length > 0
    ? userTechs
    : userContext.profile.tech_stack.slice(0, 3).map((t) => t.name)
}

function extractConcepts(aiResponse: string): string[] {
  // AI 응답에서 핵심 개념 추출 (간단한 버전)
  const lines = aiResponse.split('\n').filter((l) => l.startsWith('•') || l.startsWith('-'))
  return lines.slice(0, 5).map((l) => l.replace(/^[•-]\s*/, '').trim())
}
