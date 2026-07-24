/*
 * Section — 매장/공간 (#space) (심리 단계: 욕망 + 사회적 증거 / "이 공간이 내 매장이 된다면")
 * 사장님 확정(2026-07-24):
 *  - 신규 8컷 반영 (다운로드 수령), 웨이팅 컷·만석 컷을 가장 먼저 노출
 *  - 에셋은 /assets/space/ 카테고리로 정리
 * 카피 근거: "NOT JUST PIZZA, IT'S A VIBE" (브랜드소개 섹션 구성안) / "힙하지만 복제 가능하게" (대표 원문)
 */
import { motion } from "motion/react";

// 캐러셀 순서 = 사장님 지정 우선순위 (웨이팅 → 만석 먼저)
const CAROUSEL = [
  { src: "/assets/space/waiting.webp", alt: "그린 네온 간판 아래 웨이팅 중인 손님들" },
  { src: "/assets/space/fullhouse.webp", alt: "만석인 매장 내부" },
  { src: "/assets/space/black-store.webp", alt: "블랙 외관과 블루 어닝 매장" },
  { src: "/assets/space/neon-kitchen.webp", alt: "그린 네온 간판과 오픈 키친 야경" },
  { src: "/assets/space/night.webp", alt: "야간 매장 외관과 캐릭터 라이트박스" },
  { src: "/assets/space/pizzabox.webp", alt: "L·R·P 사이즈 피자 박스 랙" },
  { src: "/assets/space/sticker.webp", alt: "캐릭터 스티커가 붙은 오픈 주방" },
  { src: "/assets/space/render.webp", alt: "신규 매장 외관 디자인 렌더" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

function Cell({
  className,
  src,
  alt,
}: {
  className?: string;
  src: string;
  alt: string;
}) {
  return (
    <motion.div variants={fadeUp} className={`overflow-hidden rounded-3xl ${className ?? ""}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
      />
    </motion.div>
  );
}

export default function SectionSpace() {
  return (
    <section id="space" className="bg-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.08 }}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="font-en text-[11px] font-extrabold tracking-[0.3em] text-cobalt md:text-sm"
          >
            NOT JUST PIZZA, IT'S A VIBE
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 break-keep font-sans text-[clamp(1.9rem,5vw,3.5rem)] font-black leading-[1.15] tracking-[-0.03em] text-charcoal"
          >
            미각을 넘어선, 감각의 공간.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-2xl break-keep text-base font-medium leading-relaxed text-charcoal/65 md:mt-5 md:text-lg"
          >
            코발트블루 하나로 기억되는 공간.
          </motion.p>
        </motion.div>

        {/* 모바일: 스와이프 캐러셀 (웨이팅·만석 컷이 첫 두 장) */}
        <div className="mt-10 md:hidden">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-8 pb-2">
            {CAROUSEL.map((photo) => (
              <div
                key={photo.src}
                className="w-[76vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-2xl bg-cream"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            ))}
            <div className="w-[76vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-2xl bg-charcoal">
              <video
                className="aspect-[3/4] h-full w-full object-cover"
                poster="/assets/video/hero-poster.webp"
                preload="metadata"
                autoPlay
                muted
                loop
                playsInline
                aria-label="매장 무드 영상"
              >
                <source src="/assets/video/hero-bg.webm" type="video/webm" />
                <source src="/assets/video/hero-bg.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <p className="mt-4 text-center text-xs font-semibold text-charcoal/40">
            ← 옆으로 넘겨서 공간을 구경하세요 →
          </p>
        </div>

        {/* 데스크톱: 벤토 콜라주 (웨이팅 대형 + 만석 세로가 첫 자리) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.08 }}
          className="mt-14 hidden md:grid md:auto-rows-[250px] md:grid-cols-4 md:gap-5"
        >
          <Cell
            src="/assets/space/waiting.webp"
            alt="그린 네온 간판 아래 웨이팅 중인 손님들"
            className="md:col-span-2 md:row-span-2"
          />
          <Cell
            src="/assets/space/fullhouse.webp"
            alt="만석인 매장 내부"
            className="md:row-span-2"
          />
          <Cell src="/assets/space/neon-kitchen.webp" alt="그린 네온 간판과 오픈 키친 야경" />
          <Cell src="/assets/space/pizzabox.webp" alt="L·R·P 사이즈 피자 박스 랙" />
          <Cell
            src="/assets/space/black-store.webp"
            alt="블랙 외관과 블루 어닝 매장"
            className="md:col-span-2"
          />
          <motion.div variants={fadeUp} className="overflow-hidden rounded-3xl md:col-span-2">
            <video
              className="h-full w-full object-cover"
              poster="/assets/video/hero-poster.webp"
              preload="metadata"
              autoPlay
              muted
              loop
              playsInline
              aria-label="매장 무드 영상"
            >
              <source src="/assets/video/hero-bg.webm" type="video/webm" />
              <source src="/assets/video/hero-bg.mp4" type="video/mp4" />
            </video>
          </motion.div>
          <Cell
            src="/assets/space/render.webp"
            alt="신규 매장 외관 디자인 렌더"
            className="md:col-span-2"
          />
          <Cell src="/assets/space/night.webp" alt="야간 매장 외관과 캐릭터 라이트박스" />
          <Cell src="/assets/space/doodle.webp" alt="피자를 꿈꾸는 캐릭터 벽 낙서" />
        </motion.div>

      </div>
    </section>
  );
}
