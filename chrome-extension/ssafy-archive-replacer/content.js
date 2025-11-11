// content.js (MutationObserver 적용)

const targetHref = "https://meeting.ssafy.com";
const newHref = "https://dev.ssarchive.site/";
const newClass = "ssafy-archive-replacement"; // 2. CSS 클래스 추가

// 링크를 교체하는 핵심 함수
function replaceLink(node) {
  // 이미 교체했다면 중단 (중복 실행 방지)
  if (node.href === newHref) {
    return;
  }

  // 3. 속성 및 텍스트 교체
  node.href = newHref;
  node.target = "_blank";
  node.classList.add(newClass); // 2. CSS 클래스 추가

  const innerSpan = node.querySelector('span');
  if (innerSpan) {
    innerSpan.innerHTML = "SSAFY<br>Archive";
  } else {
    node.innerHTML = "<span>SSAFY<br>Archive</span>";
  }

  console.log("SSAFY: 'Meeting!' 링크를 'SSAFY Archive'로 *즉시* 대체했습니다.");
}

// 1. (가장 중요) 페이지 변화를 감시하는 Observer 생성
const observer = new MutationObserver((mutationsList, obs) => {
  const selector = `a[href="${targetHref}"]`;

  // 페이지에 변화가 생길 때마다
  for (const mutation of mutationsList) {
    if (mutation.type === 'childList') {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== 1) continue; // Element 노드만 확인

        // 추가된 노드 자신이 타겟이거나, 내부에 타겟이 있는지 확인
        const targetElement = node.matches(selector) ? node : node.querySelector(selector);

        if (targetElement) {
          // 찾았으면 교체하고, Observer를 중단 (임무 완료)
          replaceLink(targetElement);
          obs.disconnect(); // 감시 종료
          return;
        }
      }
    }
  }
});

// 스크립트 실행 시점에 이미 링크가 있는지 먼저 확인 (페이지가 빠를 경우)
const existingElement = document.querySelector(`a[href="${targetHref}"]`);
if (existingElement) {
  replaceLink(existingElement);
} else {
  // 없다면, 페이지 전체(body)를 대상으로 감시 시작
  observer.observe(document.body, { childList: true, subtree: true });
}
