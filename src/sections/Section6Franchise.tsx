/*
 * Section 6 — 창업 안내 · 0원 오퍼 (#franchise) (심리 단계: 거절 못할 제안 + 리스크 제거)
 * 사장님 확정(2026-07-24): 0원 오퍼는 히어로가 아닌 이 섹션에 배치
 * 카피 출처 (전부 확정 문구):
 *  - "가맹비도 로열티도, 0원" / "10호점까지는 진짜 0원…" / "딱 10팀까지만…" → 06_카피자연화_톤원칙.md
 *  - 약속하지 않는 것/약속하는 것 리스트 → 메타광고 v2 시안 D 원문
 *  - "일단 피자 드시러 오세요. 숫자만 들으면 감이 안 오니까요" → 메타광고 시안 B
 *  - "같이 가기로 한 분과는 끝까지 같이 갑니다" → 메타광고 v2 감사 페이지
 */
import { motion } from "motion/react";
import { Check, X } from "lucide-react";

const NOT_PROMISES = ["단기간 고수익", "점주만 일하는 구조", "빠른 확장", "가맹비 장사"];

const PROMISES = [
  "본사와 같이 고민하는 구조",
  "매장을 같이 키우는 방향",
  "홀+포장 중심, 배달 의존 최소화",
  "교육만으로 맛 일관성 유지",
  "현실적인 이야기 먼저",
];

const STEPS = [
  { no: "01", title: "상담 신청", body: "세 가지 질문에만 답해주세요." },
  { no: "02", title: "만나서 이야기", body: "일단 피자 드시러 오세요. 숫자만 들으면 감이 안 오니까요." },
  { no: "03", title: "같이 준비", body: "교육부터 오픈 준비까지, 본사와 함께." },
  { no: "04", title: "오픈, 그리고 계속", body: "같이 가기로 한 분과는 끝까지 같이 갑니다." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Section6Franchise() {
  return (
    <section id="franchise" className="bg-cobalt py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ staggerChildren: 0.08 }}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="font-en text-[11px] font-extrabold tracking-[0.3em] text-cheddar md:text-sm"
          >
            FRANCHISE OFFER
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 break-keep font-sans text-[clamp(2.2rem,7vw,5rem)] font-black leading-[1.08] tracking-[-0.03em] text-white"
          >
            가맹비도 로열티도,
            <br />
            <span className="text-[clamp(3rem,10vw,7.5rem)] leading-none text-cheddar">0원.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl break-keep text-base font-medium text-white/85 md:mt-7 md:text-xl"
          >
            10호점까지는 진짜 0원. 줄 서는 그 피자로 시작하세요.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-3 break-keep text-xs text-white/50 md:text-sm">
            * 딱 10팀까지만. 11호점부터는 다시 정상 조건입니다. 나머지 비용은 상담에서 숨김없이
            보여드립니다.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ staggerChildren: 0.12 }}
          className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6"
        >
          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-white/20 bg-white/[0.07] p-6 md:p-8"
          >
            <h3 className="text-lg font-bold text-white/70 md:text-xl">약속하지 않는 것</h3>
            <ul className="mt-4 space-y-3">
              {NOT_PROMISES.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-white/60 md:text-base">
                  <X className="h-4 w-4 shrink-0 text-white/35" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-cheddar/40 bg-white/[0.1] p-6 md:p-8"
          >
            <h3 className="text-lg font-bold text-white md:text-xl">약속하는 것</h3>
            <ul className="mt-4 space-y-3">
              {PROMISES.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] font-medium text-white/90 md:text-base">
                  <Check className="h-4 w-4 shrink-0 text-cheddar" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ staggerChildren: 0.1 }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4"
        >
          {STEPS.map((step) => (
            <motion.li key={step.no} variants={fadeUp} className="border-t-2 border-white/25 pt-4">
              <span className="font-en text-xs font-extrabold tracking-[0.2em] text-cheddar">
                {step.no}
              </span>
              <p className="mt-2 text-lg font-bold text-white">{step.title}</p>
              <p className="mt-1.5 break-keep text-sm leading-relaxed text-white/65">{step.body}</p>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="mt-12 text-center md:mt-16"
        >
          <a
            href="#contact"
            className="inline-block rounded-full bg-ketchup px-9 py-4 text-base font-bold text-white shadow-xl transition-all hover:scale-[1.03] hover:brightness-110 active:scale-95 md:text-lg"
          >
            10팀 안에 드는지, 먼저 물어보세요
          </a>
        </motion.div>
      </div>
    </section>
  );
}
