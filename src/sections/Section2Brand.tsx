/*
 * Section 2 — 브랜드 포스터 (#brand)
 * 사장님 확정(2026-07-24): 포스터 이미지 + "한국" 차별점 문구 (콘크리트 벽 상단)
 * 근거: 네이버플레이스 공식 "기존 피자 씬에 없던 과감한 토핑, '한국적인 킥'" (docs/08)
 * 이미지: lg+(1024px~) = 가로판(꽈리불고기 메인) / 그 미만 = 세로판(벽 여백 큼)
 * 반응형 원칙: lg+ 텍스트는 vw 비례 스케일 → 어떤 창 폭에서도 벽 영역 안에 고정
 */
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Section2Brand() {
  return (
    <section id="brand" className="relative bg-cobalt">
      <picture>
        <source media="(min-width: 1024px)" srcSet="/assets/brand/brand-bg-desktop.webp" />
        <img
          src="/assets/brand/brand-bg-mobile.webp"
          alt="코발트블루 테이블 위 노아이디어피자 4종"
          className="block h-auto w-full"
        />
      </picture>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
        className="absolute left-1/2 top-[8%] w-full -translate-x-1/2 px-5 text-center lg:left-[40%] lg:top-[2.5%]"
      >
        <motion.p
          variants={fadeUp}
          className="font-en text-[10px] font-extrabold tracking-[0.32em] text-cobalt lg:text-[max(9px,0.75vw)]"
        >
          KOREAN PIZZA COMPANY
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-2.5 break-keep font-sans text-[clamp(1.6rem,6.8vw,3rem)] font-black leading-[1.12] tracking-[-0.03em] text-charcoal lg:mt-[0.8vw] lg:text-[2.9vw]"
        >
          피자 위에, <span className="text-cobalt">한국</span>을 올렸습니다.
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-2.5 max-w-xl break-keep text-[13px] font-semibold leading-relaxed text-charcoal/65 lg:mt-[0.8vw] lg:max-w-none lg:text-[max(11px,1.05vw)]"
        >
          불고기, 꽈리고추, 깻잎, 그리고 제육까지 —
          <br /> 기존 피자 씬에 없던 '한국적인 킥'.
        </motion.p>
      </motion.div>
    </section>
  );
}
