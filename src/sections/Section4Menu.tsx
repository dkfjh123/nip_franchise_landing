/*
 * Section — 시그니처 메뉴 (#menu) (심리 단계: 욕망 / 제품 증거)
 * 사장님 확정(2026-07-24):
 *  - 메뉴명은 엑셀(20260224-노아이디어피자메뉴.xlsx) 기준 13종 — 사이즈·가격·맵기·카테고리 무시
 *  - 대괄호 문구([사장님 마음속 1등] 등)는 태그로 사용
 *  - 사진: NIP_공유_2025-08-29 메뉴관련 사진 → rembg AI 누끼 (public/assets/menu/)
 *  - 모바일: 좌우 스와이프 캐러셀 / 데스크톱: 2열 대형 그리드 (기존 대비 1.5~2배)
 *  ⚠️ 불닭고구마·핫새우밤·스파이시치킨은 팩트체크 v1.2에서 OUT이었으나 사장님 엑셀 지시로 포함 — 판매 여부 확인 필요
 */
import { motion } from "motion/react";

const MENUS = [
  { img: "/assets/menu/kkwari.webp", name: "꽈리 불고기", tag: "사장님 마음속 1등" },
  { img: "/assets/menu/combi.webp", name: "노아이디어 콤비네이션", tag: "1등 시그니처" },
  { img: "/assets/menu/banban.webp", name: "반반피자", tag: "주문량 1등" },
  { img: "/assets/menu/jeyuk.webp", name: "火제육피자", tag: "NEW · 매콤 불향" },
  { img: "/assets/menu/buldak.webp", name: "불닭고구마피자", tag: "미친조합" },
  { img: "/assets/menu/greenpink.webp", name: "그린핑크", tag: "RED 용과로 만든" },
  { img: "/assets/menu/potato.webp", name: "크리스피 포테이토", tag: "완전히 차별화된" },
  { img: "/assets/menu/taco.webp", name: "타코피자", tag: "진짜 타코맛" },
  { img: "/assets/menu/pepperoni.webp", name: "페퍼로니", tag: "퀄리티가 다른" },
  { img: "/assets/menu/cheese4.webp", name: "4치즈", tag: "치즈가 4종류나?" },
  { img: "/assets/menu/hawaiian.webp", name: "스위트 하와이안", tag: "단호박 크림치즈" },
  { img: "/assets/menu/shrimp.webp", name: "핫새우밤", tag: "매콤새우 + 달콤밤" },
];

const APPEALS = [
  "99~100% 자연산 모짜렐라 블렌딩",
  "소스부터 피클까지, 매장에서 직접",
  '"도우만 먹어도 맛있다" — 다이닝코드 4.5',
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

function MenuCard({ menu }: { menu: (typeof MENUS)[number] }) {
  return (
    <>
      <img
        src={menu.img}
        alt={`${menu.name} 피자`}
        loading="lazy"
        className="mx-auto w-full drop-shadow-[0_26px_34px_rgba(35,24,21,0.25)] transition-transform duration-500 hover:-rotate-3 hover:scale-105"
      />
      <figcaption className="mt-5">
        <p className="break-keep text-xl font-black text-charcoal md:text-2xl">{menu.name}</p>
        <p className="mt-1 text-sm font-bold text-cobalt md:text-base">{menu.tag}</p>
      </figcaption>
    </>
  );
}

export default function Section4Menu() {
  return (
    <section id="menu" className="bg-cream py-20 md:py-28">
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
            SIGNATURE MENU
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 break-keep font-sans text-[clamp(1.9rem,5vw,3.5rem)] font-black leading-[1.15] tracking-[-0.03em] text-charcoal"
          >
            고민 끝. 피자 시작.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl break-keep text-base font-medium text-charcoal/60 md:mt-5 md:text-lg"
          >
            오늘 뭐 먹지? 그건 우리도 몰라. 근데 답은 알아.
          </motion.p>
        </motion.div>

        {/* 모바일: 좌우 스와이프 캐러셀 */}
        <div className="mt-10 md:hidden">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-8 pb-2">
            {MENUS.map((menu) => (
              <figure key={menu.name} className="w-[76vw] max-w-[340px] shrink-0 snap-center text-center">
                <MenuCard menu={menu} />
              </figure>
            ))}
          </div>
          <p className="mt-4 text-center text-xs font-semibold text-charcoal/40">
            ← 옆으로 넘겨서 12가지 메뉴를 구경하세요 →
          </p>
        </div>

        {/* 데스크톱: 2열 대형 그리드 */}
        <div className="mt-14 hidden md:grid md:grid-cols-2 md:gap-x-14 md:gap-y-20">
          {MENUS.map((menu, i) => (
            <motion.figure
              key={menu.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: (i % 2) * 0.12,
                    ease: [0.16, 1, 0.3, 1] as const,
                  },
                },
              }}
              className="text-center"
            >
              <div className="mx-auto max-w-[540px]">
                <MenuCard menu={menu} />
              </div>
            </motion.figure>
          ))}
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="mt-14 flex flex-wrap items-center justify-center gap-2 md:mt-20 md:gap-3"
        >
          {APPEALS.map((appeal) => (
            <li
              key={appeal}
              className="rounded-full border border-cobalt/25 bg-white px-4 py-2 text-xs font-semibold text-charcoal/75 md:text-sm"
            >
              {appeal}
            </li>
          ))}
        </motion.ul>

        <p className="mt-8 text-center text-xs text-charcoal/40 md:text-sm">
          * 시즌과 매장 상황에 따라 메뉴 구성은 달라질 수 있습니다.
        </p>
      </div>
    </section>
  );
}
