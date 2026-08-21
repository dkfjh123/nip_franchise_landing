/*
 * 광고 전환 추적 헬퍼
 * - Meta 픽셀 기본 코드는 index.html <head>에 설치 (데이터 세트: 노아이디어피자 가맹)
 * - 픽셀이 차단되거나 아직 로드 전이어도 페이지가 깨지지 않도록 optional call 사용
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/** 가맹 상담 폼이 실제로 전송 성공했을 때만 호출한다. */
export function trackLead(params?: Record<string, unknown>) {
  window.fbq?.("track", "Lead", params);
  window.gtag?.("event", "generate_lead", params ?? {});
}

/** 상담 폼까지 도달(문의 의향)한 지점. 리드보다 자주 발생해 최적화 학습에 쓴다. */
export function trackContactIntent(params?: Record<string, unknown>) {
  window.fbq?.("track", "Contact", params);
  window.gtag?.("event", "contact_intent", params ?? {});
}
