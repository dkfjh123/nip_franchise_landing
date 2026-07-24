/*
 * Section — 브랜드 탄생 (#story)
 * 사장님 확정(2026-07-24): 일러스트 배경(모바일 세로/PC 가로) + 빈 공간에 간결한 탄생 스토리
 *   — 장황 금지: 라벨 + 헤드라인 + 짧은 본문 + 태그 한 줄
 * 카피 근거 (전부 확정 문구):
 *  - "오늘 뭐 먹지?" 유래, 12석 이수 시작 → 브랜드 가이드·에세이 원문
 *  - "I HAVE NO IDEA, 아 몰라~ 그냥 즐겨!" → 네이버플레이스 공식 (docs/08)
 * 텍스트 위치: PC = 좌측 빈 영역(세로 중앙, vw 비례 스케일) / 모바일 = 상단 빈 영역(중앙 정렬)
 */
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function SectionStory() {
  return (
    <section id="story" className="relative bg-cream">
      <picture>
        <source media="(min-width: 768px)" srcSet="/assets/brand/story-bg-desktop.webp" />
        <img
          src="/assets/brand/story-bg-mobile.webp"
          alt="노아이디어피자 이수 매장 일러스트 — 피자 박스를 든 캐릭터"
          className="block h-auto w-full"
        />
      </picture>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
        className="absolute left-1/2 top-[5%] w-full -translate-x-1/2 px-6 text-center md:left-[19%] md:top-1/2 md:w-auto md:max-w-[30vw] md:-translate-x-1/2 md:-translate-y-1/2 md:px-0 md:text-left"
      >
        <motion.p
          variants={fadeUp}
          className="font-en text-[10px] font-extrabold tracking-[0.32em] text-cobalt md:text-[max(9px,0.75vw)]"
        >
          SINCE 2023 · ISU, SEOUL
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-2.5 break-keep font-sans text-[clamp(1.5rem,6.2vw,2.5rem)] font-black leading-[1.18] tracking-[-0.03em] text-charcoal md:mt-[0.9vw] md:text-[2.5vw]"
        >
          "오늘 뭐 먹지?"
          <br />그 고민에서 태어났습니다.
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-3 max-w-md break-keep text-[13px] font-semibold leading-relaxed text-charcoal/65 md:mx-0 md:mt-[1vw] md:text-[max(11px,1.05vw)]"
        >
          2023년 이수 뒷골목, 12석짜리 작은 가게.
          <br />
          고민 없이 주문해도 실패가 없는 피자 —<br className="md:hidden" /> 그 하나로
          시작했습니다.
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="mt-3 font-en text-[13px] font-black tracking-tight text-cobalt md:mt-[1vw] md:text-[max(11px,1.05vw)]"
        >
          No Idea? That's the Idea.
        </motion.p>
      </motion.div>
    </section>
  );
}
