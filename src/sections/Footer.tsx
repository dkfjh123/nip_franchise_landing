/*
 * Footer — 법인 정보
 * 출처: nip_landing 푸터(같은 법인) + 본사정보.md
 * 대표자 표기: 법인서류 기준 "박재형" (박재영 표기 혼재 이슈 — docs/02 §7 확인 리스트)
 */
export default function Footer() {
  return (
    <footer className="bg-charcoal py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/brand/logo-circle.webp"
              alt="노아이디어피자 로고"
              className="h-14 w-14 md:h-16 md:w-16"
            />
            <div>
              <p className="font-en text-xl font-black tracking-tight text-white">NO IDEA PIZZA</p>
              <p className="mt-1 font-en text-xs font-bold tracking-[0.15em] text-cheddar">
                NO IDEA? THAT'S THE IDEA. · SINCE 2023
              </p>
            </div>
          </div>
          <div className="flex gap-5">
            <a
              href="https://www.instagram.com/noideapizza_official/"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-white/60 transition-colors hover:text-white"
            >
              Instagram
            </a>
            <a
              href="https://noideapizza.org/"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-white/60 transition-colors hover:text-white"
            >
              noideapizza.org
            </a>
          </div>
        </div>

        <div className="mt-8 space-y-1.5 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/40 md:text-[13px]">
          <p>(주)노아이디어컴퍼니 · 대표 박재형 · 사업자등록번호 361-86-03473</p>
          <p>서울특별시 영등포구 국제금융로6길 33, 919호 (여의도동, 맨하탄빌딩)</p>
          <p>이메일 noideacompany2024@gmail.com</p>
          <p className="pt-2 text-white/30">© 2026 NO IDEA COMPANY. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
