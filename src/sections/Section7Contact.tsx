/*
 * Section 7 — 가맹 상담 폼 (#contact) (심리 단계: 행동)
 * 카피 출처: "피자집 창업? 3가지만 물어볼게요." / "아무나 받지 않습니다…" → 메타광고 v2
 * 폼 필드: 대표 확정 리드 선별 3질문 (창업 목적 / 직접 근무 / 시작 시기) + 기본 정보
 * 전송: Web3Forms — 현재 nip_landing과 동일 키 사용(공개 안전 키, 같은 회사 수신함).
 *       ⚠️ 가맹 전용 ACCESS_KEY 발급 후 교체 권장 (subject로 가맹 문의 구분 중)
 */
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { trackContactIntent, trackLead } from "../utils/track";

const WEB3FORMS_ACCESS_KEY = "bd1bd820-f4c1-457c-98fc-c59633ec1555";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const inputClass =
  "w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-[15px] text-charcoal placeholder:text-charcoal/35 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20 md:text-base";

const labelClass = "mb-1.5 block text-sm font-bold text-charcoal";

type Status = "idle" | "sending" | "done" | "error";

export default function Section7Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const intentSent = useRef(false);
  const [status, setStatus] = useState<Status>("idle");

  // 폼에 처음 손을 댄 순간 = 문의 의향. 리드보다 자주 발생해 광고 최적화 학습에 쓴다.
  function handleFirstInteraction() {
    if (intentSent.current) return;
    intentSent.current = true;
    trackContactIntent({ content_name: "가맹 상담 폼" });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) return; // honeypot

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "[노아이디어피자] 가맹 상담 신청",
          from_name: "노아이디어피자 가맹 랜딩",
          성함: data.get("name"),
          연락처: data.get("phone"),
          창업목적: data.get("purpose"),
          직접근무: data.get("commitment"),
          시작시기: data.get("timing"),
          희망지역: data.get("region") || "(미입력)",
          문의내용: data.get("message") || "(미입력)",
        }),
      });
      const result = await res.json();
      if (result.success) {
        setStatus("done");
        // 전송 성공한 경우에만 리드로 집계한다 (개인정보는 보내지 않는다)
        trackLead({ content_name: "가맹 상담 신청" });
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-cream py-20 md:py-28">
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
            CONTACT
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 break-keep font-sans text-[clamp(1.9rem,5vw,3.5rem)] font-black leading-[1.15] tracking-[-0.03em] text-charcoal"
          >
            3가지만 물어볼게요.
          </motion.h2>
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          onFocusCapture={handleFirstInteraction}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="mx-auto mt-10 w-full max-w-xl rounded-3xl border border-charcoal/5 bg-white p-6 shadow-sm md:mt-14 md:p-9"
        >
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                성함 <span className="text-ketchup">*</span>
              </label>
              <input id="name" name="name" type="text" required placeholder="홍길동" className={inputClass} />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>
                연락처 <span className="text-ketchup">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="010-0000-0000"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="purpose" className={labelClass}>
              1. 창업 목적 <span className="text-ketchup">*</span>
            </label>
            <select id="purpose" name="purpose" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                선택해주세요
              </option>
              <option value="생계">생계</option>
              <option value="투자">투자</option>
              <option value="경험">경험</option>
              <option value="기타">기타</option>
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor="commitment" className={labelClass}>
              2. 매장 직접 근무 가능 여부 <span className="text-ketchup">*</span>
            </label>
            <select id="commitment" name="commitment" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                선택해주세요
              </option>
              <option value="주 5일 이상">주 5일 이상</option>
              <option value="주 3-4일">주 3-4일</option>
              <option value="어려움">어려움</option>
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor="timing" className={labelClass}>
              3. 예상 시작 시기 <span className="text-ketchup">*</span>
            </label>
            <select id="timing" name="timing" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                선택해주세요
              </option>
              <option value="3개월 이내">3개월 이내</option>
              <option value="6개월 이내">6개월 이내</option>
              <option value="1년 이내">1년 이내</option>
              <option value="아직 미정">아직 미정</option>
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor="region" className={labelClass}>
              희망 지역 <span className="text-xs font-medium text-charcoal/40">(선택)</span>
            </label>
            <input
              id="region"
              name="region"
              type="text"
              placeholder="예: 서울 강서구, 성남 분당"
              className={inputClass}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="message" className={labelClass}>
              남기고 싶은 말 <span className="text-xs font-medium text-charcoal/40">(선택)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="궁금한 점을 편하게 적어주세요."
              className={inputClass}
            />
          </div>

          <label className="mt-5 flex items-start gap-2.5 text-sm text-charcoal/65">
            <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-cobalt" />
            <span className="break-keep">
              개인정보 수집·이용에 동의합니다. 문의 처리 목적으로만 사용하며, 처리 완료 후 1년 보관
              뒤 파기합니다. <span className="text-ketchup">*</span>
            </span>
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-7 w-full rounded-full bg-ketchup px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 md:text-lg"
          >
            {status === "sending" ? "보내는 중…" : "상담 신청 보내기"}
          </button>

          {status === "done" && (
            <p className="mt-4 break-keep text-center text-sm font-semibold text-cobalt">
              접수됐습니다! 확인 후 연락드릴게요. 노아이디어피자는 같이 가기로 한 분과는 끝까지
              같이 갑니다.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 break-keep text-center text-sm font-semibold text-ketchup">
              전송에 문제가 생겼어요. 잠시 후 다시 시도하시거나 인스타그램 DM(@noideapizza_official)으로
              연락 주세요.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
