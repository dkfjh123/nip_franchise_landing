import Section1Hero from "./sections/Section1Hero";
import Section2Brand from "./sections/Section2Brand";
import SectionStory from "./sections/SectionStory";
import SectionDough from "./sections/SectionDough";
import SectionSpace from "./sections/SectionSpace";
import Section3Founder from "./sections/Section3Founder";
import Section4Menu from "./sections/Section4Menu";
import Section5Social from "./sections/Section5Social";
import Section7Contact from "./sections/Section7Contact";
import Footer from "./sections/Footer";

/*
 * 노아이디어피자 가맹 모집 랜딩 — 단일 페이지 확정 (사장님 확정 2026-07-24)
 * 섹션 리듬: 다크영상 → 화이트 → 크림 → 화이트 → 차콜 → 코발트 → 크림 → 차콜(푸터)
 */
export default function App() {
  return (
    <main>
      <Section1Hero />
      <Section2Brand />
      <SectionStory />
      <SectionDough />
      <Section4Menu />
      <SectionSpace />
      <Section3Founder />
      <Section5Social />
      <Section7Contact />
      <Footer />
    </main>
  );
}
