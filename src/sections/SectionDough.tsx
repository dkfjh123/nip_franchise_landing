/*
 * Section — '진짜 도우'의 힘 (#dough) (심리 단계: 믿게 하기 / 제품력 증거)
 * 사장님 확정(2026-07-24): IMG_0786.MOV(현장 4K)에서 이미지+짧은 영상, 울산 명장 콘텐츠 반영,
 *   대표 릴스(founder-reel)도 그대로 재사용
 * 카피 근거 (네이버플레이스 공식 원문 — docs/08):
 *  - "타 브랜드 대비 압도적인 차이, '진짜 도우'의 힘"
 *  - "50년 울산지역 제과명장의 천연발효액종으로 만든 폴리쉬 기법 도우, 48시간 이상 저온 숙성"
 *  - "드신 후에도 소화가 잘되고 속이 편안한"
 * 미디어: 도우볼 스틸 → 현장 몽타주 루프(도우볼·프레스·스트레칭) → 릴스 → 스트레칭 스틸
 */
import { motion } from "motion/react";

const MEDIA: Array<
  | { type: "img"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string; alt: string }
> = [
  { type: "img", src: "/assets/dough/dough-still-1.webp", alt: "저온 숙성 중인 도우볼" },
  {
    type: "video",
    src: "/assets/video/dough-loop.mp4",
    poster: "/assets/video/dough-loop-poster.webp",
    alt: "도우 성형 현장 영상",
  },
  {
    type: "video",
    src: "/assets/video/founder-reel.mp4",
    poster: "/assets/video/founder-reel-poster.webp",
    alt: "노아이디어피자 릴스 영상",
  },
  { type: "img", src: "/assets/dough/dough-still-2.webp", alt: "손으로 늘리는 폴리쉬 도우" },
];

const FACTS = [
  "50년 울산 제과명장의 천연발효액종",
  "폴리쉬 공법, 48시간 이상 저온 숙성",
  "드신 후에도 속이 편안한 도우",
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function SectionDough() {
  return (
    <section id="dough" className="bg-white py-20 md:py-28">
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
            REAL DOUGH
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 break-keep font-sans text-[clamp(1.9rem,5vw,3.5rem)] font-black leading-[1.15] tracking-[-0.03em] text-charcoal"
          >
            타 브랜드와 압도적인 차이,
            <br />
            <span className="text-cobalt">'진짜 도우'</span>의 힘.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-2xl break-keep text-base font-medium leading-relaxed text-charcoal/65 md:mt-5 md:text-lg"
          >
            50년 울산 제과명장의 천연발효액종으로 만든 폴리쉬 기법 도우.
            <br className="hidden md:block" />
            48시간 이상 저온 숙성해 쫄깃하고 풍미가 깊고, 드신 후에도 속이 편안합니다.
          </motion.p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5">
          {MEDIA.map((media, i) => (
            <motion.div
              key={media.src}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: (i % 4) * 0.1,
                    ease: [0.16, 1, 0.3, 1] as const,
                  },
                },
              }}
              className="overflow-hidden rounded-2xl bg-cream md:rounded-3xl"
            >
              {media.type === "img" ? (
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="lazy"
                  className="aspect-[9/16] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <video
                  className="aspect-[9/16] w-full object-cover"
                  poster={media.poster}
                  preload="metadata"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={media.alt}
                >
                  <source
                    src={media.src.replace(/\.mp4$/, ".webm")}
                    type="video/webm"
                  />
                  <source src={media.src} type="video/mp4" />
                </video>
              )}
            </motion.div>
          ))}
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="mt-12 flex flex-wrap items-center justify-center gap-3 md:mt-16 md:gap-5"
        >
          {FACTS.map((fact) => (
            <li
              key={fact}
              className="neon-chip px-6 py-3 text-sm font-bold md:px-9 md:py-4 md:text-lg"
            >
              {fact}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
