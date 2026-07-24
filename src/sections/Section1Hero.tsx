/*
 * Section 1 — 히어로 (심리 단계: 멈추게 하기)
 * 사장님 확정(2026-07-24): 멘트 전부 제거 — 영상만으로 시선을 잡는다.
 * 영상: 대표 릴스(KakaoTalk_20260227_143931227) 0.3~4.8초 오븐 치즈 클로즈업 →
 *       정방향+역방향 부메랑 9초 루프 (무음, 웹 최적화 사본)
 *       모바일=세로판 / 가로 화면=16:9 센터 크롭판 (orientation 기준 자동 선택)
 */
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { href: "#brand", label: "브랜드" },
  { href: "#menu", label: "메뉴" },
  { href: "#space", label: "매장" },
  { href: "#founder", label: "대표 이야기" },
  { href: "#contact", label: "문의" },
];

const MOBILE_SRC = "/assets/video/hero-loop-mobile.mp4";
const DESKTOP_SRC = "/assets/video/hero-loop-desktop.mp4";

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cobalt/95 shadow-lg backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="주 메뉴"
        className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between px-5 md:h-20 md:px-8"
      >
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/assets/brand/logo-circle.webp"
            alt="노아이디어피자 로고"
            className="h-10 w-10 md:h-11 md:w-11"
          />
          <span className="flex items-baseline gap-2">
            <span className="font-en text-lg font-black tracking-tight text-white md:text-xl">
              NO IDEA PIZZA
            </span>
            <span className="hidden font-en text-[10px] font-extrabold tracking-[0.25em] text-cheddar sm:inline">
              FRANCHISE
            </span>
          </span>
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-white/80 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="rounded-full bg-white px-4 py-2 text-sm font-bold text-cobalt transition-transform hover:scale-105 md:px-5"
          >
            가맹 상담
          </a>
        </div>
      </nav>
    </header>
  );
}

export default function Section1Hero() {
  const [videoSrc, setVideoSrc] = useState(MOBILE_SRC);

  useEffect(() => {
    const mq = window.matchMedia("(orientation: landscape)");
    const update = () => setVideoSrc(mq.matches ? DESKTOP_SRC : MOBILE_SRC);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="top"
      className="relative flex h-[55svh] min-h-[380px] flex-col overflow-hidden bg-charcoal md:h-[68svh] md:min-h-[480px]"
    >
      <video
        key={videoSrc}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src={videoSrc}
        poster="/assets/video/hero-loop-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
      />
      {/* 상단 네비 가독용 얕은 그라디언트만 유지 (멘트·카드 없음) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-charcoal/70 to-transparent"
      />

      <Nav />

      <a
        href="#brand"
        aria-label="아래로 스크롤"
        className="absolute bottom-6 left-1/2 z-[2] -translate-x-1/2 rounded-full border border-white/30 p-2.5 text-white/85 transition-colors hover:border-white hover:text-white"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
