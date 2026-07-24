/*
 * Section — 대표 이야기 (#founder) (심리 단계: 신뢰 형성 · 매니페스토)
 * 사장님 확정(2026-07-24):
 *  - 창업자 스케치 초상(좌) + 손글씨(필기체) 편지(우)
 *  - 헤드라인: "어려운 시기에 브랜드를 선택하는 건, 더 어려운 법입니다."
 *  - 편지에 2023 이수 시작·동네에서 사랑받은 스토리 포함
 * 카피 근거 (확정 문구·팩트 통과):
 *  - 2023 이수 12석 시작, 목동·신사·노원 확장 → 브랜드 가이드·에세이
 *  - 웨이팅(사랑의 근거) → 웨이팅 실사진 보유 (#space)
 *  - "빠른 확장·가맹비 장사 안 함 / 같이 고민·같이 키움" → 대표 제안문구 원문
 *  - "가맹점 100개 만들 생각 없어요" → 메타광고 v2
 */
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Section3Founder() {
  return (
    <section id="founder" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-[2fr_3fr] md:gap-16 md:px-8">
        {/* 좌: 창업자 초상 */}
        <motion.figure
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mx-auto w-full max-w-[380px]"
        >
          <div className="overflow-hidden rounded-[28px] bg-white shadow-xl">
            <img
              src="/assets/brand/founder.webp"
              alt="노아이디어피자 대표 스케치 초상"
              loading="lazy"
              className="w-full"
            />
          </div>
        </motion.figure>

        {/* 우: 손글씨 편지 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.h2
            variants={fadeUp}
            className="break-keep font-hand text-[clamp(2.1rem,6.5vw,3.6rem)] font-normal leading-[1.2] text-charcoal"
          >
            어려운 시기에 브랜드를 선택하는 건,
            <br />더 어려운 법입니다.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl break-keep font-hand text-[1.35rem] leading-[1.55] text-charcoal/75 md:text-[1.6rem]"
          >
            2023년, 이수 뒷골목 12석짜리 작은 가게에서 시작했습니다. 감사하게도 줄 서서
            기다려주시는 손님들 덕분에 목동과 신사까지 — 동네마다 사랑받는 피자집이 됐습니다.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl break-keep font-hand text-[1.35rem] leading-[1.55] text-charcoal/75 md:text-[1.6rem]"
          >
            그래서 저희는 서두르지 않습니다. 좋은 분들과 힙한 피자집을 하나씩 제대로 만드는 일 —
            본사와 같이 고민하고, 매장을 같이 키우는 구조를 지향합니다.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl break-keep font-hand text-[1.7rem] leading-[1.4] text-charcoal md:text-[2.1rem]"
          >
            지금은, <span className="text-cobalt">같이 고민할 사장님 한 분</span>이
            <br />더 필요합니다.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-7 font-hand text-[1.3rem] text-charcoal/50 md:text-[1.5rem]"
          >
            — 노아이디어피자 대표 드림
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
