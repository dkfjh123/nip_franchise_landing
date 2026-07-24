/*
 * Section — SNS (#social) (심리 단계: 사회적 증거)
 * 사장님 확정(2026-07-24): 심플하게 —
 *  1) 헤드라인 한 줄: "SNS에서 노아이디어피자를 만나보세요"
 *  2) 유튜브 조회수 높은 순 6개 (yt-dlp로 2026-07-24 실측)
 *  3) 하단 로고 링크: 네이버 플레이스 3개(이수·신사·목동) + 인스타 3개
 * 조회수 실측치: 푸키키 655만 / 다비교 26만 / Delight 10만 / 찹찹대학 8만 / Foodie Guide 6.4만 / 선식객 1.1만
 */
import { motion } from "motion/react";
import { Play } from "lucide-react";

function InstaIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5 shrink-0 text-white"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

const VIDEOS = [
  {
    id: "XRrv3VKr3_g",
    url: "https://www.youtube.com/watch?v=XRrv3VKr3_g",
    title: "3분에 한판씩 팔리는 피자?",
  },
  {
    id: "e9Wy2Nvtrhk",
    url: "https://www.youtube.com/watch?v=e9Wy2Nvtrhk",
    title: "America Pizza in Korea!",
  },
  {
    id: "LqGRkK60OMk",
    url: "https://www.youtube.com/watch?v=LqGRkK60OMk",
    title: "서울 피자 맛집 BEST3",
  },
  {
    id: "8FxGdag5Ruw",
    url: "https://www.youtube.com/shorts/8FxGdag5Ruw",
    title: "토핑 폭탄 반반 피자집",
  },
  {
    id: "PZ7Lv6BiqDw",
    url: "https://www.youtube.com/watch?v=PZ7Lv6BiqDw",
    title: "사당역맛집, 피자 한 조각",
  },
  {
    id: "-sl8r-q5_nE",
    url: "https://www.youtube.com/watch?v=-sl8r-q5_nE",
    title: "피맥하기 딱 좋은 곳!",
  },
];

const NAVER_LINKS = [
  { label: "이수본점", url: "https://naver.me/G381RqUp" },
  { label: "신사직영점", url: "https://naver.me/x5mbTjHs" },
  { label: "목동직영점", url: "https://naver.me/GV2tGHiB" },
];

const INSTA_LINKS = [
  { label: "이수본점", url: "https://www.instagram.com/noideapizza" },
  { label: "공식 계정", url: "https://www.instagram.com/noideapizza_official" },
  { label: "목동점", url: "https://www.instagram.com/noideapizza_mokdong/" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Section5Social() {
  return (
    <section id="social" className="bg-charcoal py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="text-center"
        >
          <h2 className="break-keep font-sans text-[clamp(1.9rem,5vw,3.5rem)] font-black leading-[1.15] tracking-[-0.03em] text-white">
            SNS에서 노아이디어피자를 만나보세요
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {VIDEOS.map((video, i) => (
            <motion.a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noreferrer"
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
                    delay: (i % 3) * 0.1,
                    ease: [0.16, 1, 0.3, 1] as const,
                  },
                },
              }}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-black"
            >
              <img
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={`${video.title} 유튜브 썸네일`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-between p-6">
                <span className="liquid-glass inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 font-en text-[9px] font-extrabold tracking-[0.2em] text-white/90 md:text-[10px]">
                  <Play className="h-3 w-3" aria-hidden="true" /> YOUTUBE
                </span>
                <p className="break-keep text-xl font-extrabold leading-snug text-white md:text-2xl">
                  "{video.title}"
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* 매장 링크: 네이버 플레이스 + 인스타그램 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5 md:mt-16 md:gap-3"
        >
          {NAVER_LINKS.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-bold text-white/90 transition-colors hover:bg-white/15 md:px-5"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[7px] bg-[#03C75A] font-en text-[13px] font-black text-white">
                N
              </span>
              {link.label}
            </a>
          ))}
          {INSTA_LINKS.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-bold text-white/90 transition-colors hover:bg-white/15 md:px-5"
            >
              <InstaIcon />
              {link.label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
