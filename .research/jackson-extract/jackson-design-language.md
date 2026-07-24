# Design Language: 잭슨피자 - JACKSON BLVD

> Extracted from `https://jacksonpizza.co.kr/` on July 24, 2026
> 778 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#960000` | rgb(150, 0, 0) | hsl(0, 100%, 29%) | 33 |
| Secondary | `#fbb300` | rgb(251, 179, 0) | hsl(43, 100%, 49%) | 1 |
| Accent | `#ea0a2a` | rgb(234, 10, 42) | hsl(351, 92%, 48%) | 10 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#121212` | hsl(0, 0%, 7%) | 1050 |
| `#000000` | hsl(0, 0%, 0%) | 215 |
| `#ffffff` | hsl(0, 0%, 100%) | 206 |
| `#333333` | hsl(0, 0%, 20%) | 67 |
| `#666666` | hsl(0, 0%, 40%) | 32 |
| `#dfdfdf` | hsl(0, 0%, 87%) | 10 |
| `#d4d4d4` | hsl(0, 0%, 83%) | 6 |
| `#212121` | hsl(0, 0%, 13%) | 5 |
| `#7f7f7f` | hsl(0, 0%, 50%) | 4 |
| `#8a8a8a` | hsl(0, 0%, 54%) | 2 |
| `#e9e9e9` | hsl(0, 0%, 91%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#ea0a2a`, `#000000`, `#fbb300`, `#960000`, `#fcf7f8`

### Text Colors

Text color palette: `#000000`, `#121212`, `#ffffff`, `#333333`, `#960000`, `#cf0d0d`, `#ea0a2a`, `#ca2c2b`, `#666666`, `#8a8a8a`

### Gradients

```css
background-image: linear-gradient(360deg, rgba(0, 0, 0, 0.494) 0%, rgba(255, 255, 255, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#121212` | text, border | 1050 |
| `#000000` | text, border, background | 215 |
| `#ffffff` | background, text, border | 206 |
| `#333333` | background, text, border | 67 |
| `#960000` | text, border, background | 33 |
| `#666666` | text, border | 32 |
| `#ca2c2b` | text, border, background | 13 |
| `#dfdfdf` | background, border | 10 |
| `#ea0a2a` | background, text, border | 10 |
| `#d4d4d4` | border | 6 |
| `#212121` | text, border | 5 |
| `#7f7f7f` | background, border | 4 |
| `#cf0d0d` | text, border | 2 |
| `#8a8a8a` | text, border | 2 |
| `#e9e9e9` | border | 1 |
| `#fbb300` | background | 1 |

## Typography

### Font Families

- **Pretendard** — used for all (733 elements)
- **aktiv-grotesk** — used for all (36 elements)
- **SUIT** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 105.6px | 6.6rem | 900 | normal | normal | h2, span |
| 74.8px | 4.675rem | 800 | normal | normal | p |
| 70.4px | 4.4rem | 900 | normal | normal | h2 |
| 57.2px | 3.575rem | 900 | normal | normal | h2, br |
| 52.8px | 3.3rem | 900 | 66px | normal | h2, br, span |
| 48.4px | 3.025rem | 700 | 72.6px | normal | h2, br |
| 35.2px | 2.2rem | 700 | 44px | normal | h5, br, span |
| 30px | 1.875rem | 400 | normal | normal | span, svg, line |
| 26.4px | 1.65rem | 700 | normal | normal | div, br |
| 24.64px | 1.54rem | 800 | normal | normal | h4 |
| 22.88px | 1.43rem | 500 | 34.32px | normal | h3, br, p, b |
| 21.12px | 1.32rem | 500 | normal | normal | h3, h6, p, br |
| 19.36px | 1.21rem | 500 | normal | normal | h3, p, br, span |
| 18px | 1.125rem | 400 | normal | normal | section |
| 17.6px | 1.1rem | 400 | normal | normal | div, span, a, button |

### Heading Scale

```css
h2 { font-size: 105.6px; font-weight: 900; line-height: normal; }
h2 { font-size: 70.4px; font-weight: 900; line-height: normal; }
h2 { font-size: 57.2px; font-weight: 900; line-height: normal; }
h2 { font-size: 52.8px; font-weight: 900; line-height: 66px; }
h2 { font-size: 48.4px; font-weight: 700; line-height: 72.6px; }
h5 { font-size: 35.2px; font-weight: 700; line-height: 44px; }
h4 { font-size: 24.64px; font-weight: 800; line-height: normal; }
h3 { font-size: 22.88px; font-weight: 500; line-height: 34.32px; }
h3 { font-size: 21.12px; font-weight: 500; line-height: normal; }
h3 { font-size: 19.36px; font-weight: 500; line-height: normal; }
h3 { font-size: 17.6px; font-weight: 400; line-height: normal; }
h5 { font-size: 14.96px; font-weight: 400; line-height: normal; }
h5 { font-size: 14.08px; font-weight: 400; line-height: normal; }
h6 { font-size: 12.32px; font-weight: 900; line-height: normal; }
h2 { font-size: 0px; font-weight: 400; line-height: 0px; }
```

### Body Text

```css
body { font-size: 15.84px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (606x), `500` (70x), `800` (38x), `900` (34x), `700` (26x), `600` (4x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-26 | 26px | 1.625rem |
| spacing-30 | 30px | 1.875rem |
| spacing-49 | 49px | 3.0625rem |
| spacing-62 | 62px | 3.875rem |
| spacing-67 | 67px | 4.1875rem |
| spacing-79 | 79px | 4.9375rem |
| spacing-83 | 83px | 5.1875rem |
| spacing-97 | 97px | 6.0625rem |
| spacing-106 | 106px | 6.625rem |
| spacing-115 | 115px | 7.1875rem |
| spacing-123 | 123px | 7.6875rem |
| spacing-132 | 132px | 8.25rem |
| spacing-140 | 140px | 8.75rem |
| spacing-146 | 146px | 9.125rem |
| spacing-157 | 157px | 9.8125rem |
| spacing-163 | 163px | 10.1875rem |
| spacing-174 | 174px | 10.875rem |
| spacing-189 | 189px | 11.8125rem |
| spacing-240 | 240px | 15rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 1 |
| md | 8px | 6 |
| xl | 20px | 18 |
| full | 25px | 9 |
| full | 50px | 42 |

## Box Shadows

**sm** — blur: 3px
```css
box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 3px 0px;
```

## CSS Custom Properties

### Colors

```css
--swiper-theme-color: #C53428;
--swiper-navigation-color: #ffffff;
```

### Spacing

```css
--swiper-navigation-size: 44px;
```

### Typography

```css
--fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
--fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
--fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| sm | 500px | max-width |
| sm | 600px | max-width |
| sm | 650px | max-width |
| md | 768px | max-width |
| 850px | 850px | max-width |
| 900px | 900px | max-width |
| 950px | 950px | max-width |
| lg | 1024px | max-width |
| 1200px | 1200px | max-width |
| 1400px | 1400px | max-width |
| 2xl | 1520px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.3s`, `0.6s`, `0.7s`, `0.4s`

### Common Transitions

```css
transition: all;
transition: 0.3s;
transition: transform;
transition: opacity;
transition: opacity 0.3s;
transition: 0.6s;
transition: 0.4s;
transition: transform 0.3s;
transition: 0.3s ease-in-out;
transition: background-color 0.3s ease-out;
```

### Keyframe Animations

**fa-spin**
```css
@keyframes fa-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(359deg); }
}
```

**fa-spin**
```css
@keyframes fa-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(359deg); }
}
```

**fa-spin**
```css
@keyframes fa-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**fa-beat**
```css
@keyframes fa-beat {
  0%, 90% { transform: scale(1); }
  45% { transform: scale(var(--fa-beat-scale,1.25)); }
}
```

**fa-beat**
```css
@keyframes fa-beat {
  0%, 90% { transform: scale(1); }
  45% { transform: scale(var(--fa-beat-scale,1.25)); }
}
```

**fa-bounce**
```css
@keyframes fa-bounce {
  0% { transform: scale(1) translateY(0px); }
  10% { transform: scale(var(--fa-bounce-start-scale-x,1.1),var(--fa-bounce-start-scale-y,.9)) translateY(0); }
  30% { transform: scale(var(--fa-bounce-jump-scale-x,.9),var(--fa-bounce-jump-scale-y,1.1)) translateY(var(--fa-bounce-height,-.5em)); }
  50% { transform: scale(var(--fa-bounce-land-scale-x,1.05),var(--fa-bounce-land-scale-y,.95)) translateY(0); }
  57% { transform: scale(1) translateY(var(--fa-bounce-rebound,-.125em)); }
  64% { transform: scale(1) translateY(0px); }
  100% { transform: scale(1) translateY(0px); }
}
```

**fa-bounce**
```css
@keyframes fa-bounce {
  0% { transform: scale(1) translateY(0px); }
  10% { transform: scale(var(--fa-bounce-start-scale-x,1.1),var(--fa-bounce-start-scale-y,.9)) translateY(0); }
  30% { transform: scale(var(--fa-bounce-jump-scale-x,.9),var(--fa-bounce-jump-scale-y,1.1)) translateY(var(--fa-bounce-height,-.5em)); }
  50% { transform: scale(var(--fa-bounce-land-scale-x,1.05),var(--fa-bounce-land-scale-y,.95)) translateY(0); }
  57% { transform: scale(1) translateY(var(--fa-bounce-rebound,-.125em)); }
  64% { transform: scale(1) translateY(0px); }
  100% { transform: scale(1) translateY(0px); }
}
```

**fa-fade**
```css
@keyframes fa-fade {
  50% { opacity: var(--fa-fade-opacity,.4); }
}
```

**fa-fade**
```css
@keyframes fa-fade {
  50% { opacity: var(--fa-fade-opacity,.4); }
}
```

**fa-beat-fade**
```css
@keyframes fa-beat-fade {
  0%, 100% { opacity: var(--fa-beat-fade-opacity,.4); transform: scale(1); }
  50% { opacity: 1; transform: scale(var(--fa-beat-fade-scale,1.125)); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (10 instances)

```css
.button {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  font-size: 15.84px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Inputs (19 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(18, 18, 18);
  border-color: rgb(18, 18, 18);
  border-radius: 0px;
  font-size: 15.84px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (39 instances)

```css
.link {
  color: rgb(51, 51, 51);
  font-size: 15px;
  font-weight: 400;
}
```

### Navigation (2 instances)

```css
.navigatio {
  color: rgb(18, 18, 18);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: fixed;
}
```

### Footer (3 instances)

```css
.foote {
  background-color: rgb(0, 0, 0);
  color: rgb(18, 18, 18);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 15.84px;
}
```

### Modals (5 instances)

```css
.modal {
  background-color: rgb(0, 0, 0);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (28 instances)

```css
.dropdown {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  border-color: rgb(18, 18, 18);
  padding-top: 0px;
}
```

### Badges (8 instances)

```css
.badge {
  color: rgb(18, 18, 18);
  font-size: 15.84px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 10px 10px 10px 10px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 15.84px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(57, 57, 57);
  color: rgb(255, 255, 255);
  padding: 10px 10px 10px 10px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 15.84px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 15.84px;
  font-weight: 400;
```

### Input — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(18, 18, 18);
  padding: 15px 15px 15px 15px;
  border-radius: 8px;
  border: 1px solid rgb(212, 212, 212);
  font-size: 14.08px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(18, 18, 18);
  padding: 15px 15px 15px 15px;
  border-radius: 8px;
  border: 1px solid rgb(212, 212, 212);
  font-size: 14.08px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(33, 33, 33);
  padding: 13.2px 35.2px 10.56px 35.2px;
  border-radius: 50px;
  border: 1px solid rgb(18, 18, 18);
  font-size: 17.6px;
  font-weight: 900;
```

## Layout System

**0 grid containers** and **47 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 1400px | 0px |
| 1280px | 0px |
| 1390px | 0px |
| 1581px | 0px |
| 1508px | 0px |
| 1180px | 0px |
| 1587px | 0px |
| 902px | 0px |
| 1600px | 0px |

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 35x |
| column/nowrap | 10x |
| row/wrap | 2x |

**Gap values:** `0px 35.2px`, `0px 8.8px`, `22px 0px`, `26.4px`, `26.4px 22px`, `68.64px 17.6px`, `8.8px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 32 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#333333` | `#ffffff` | 12.63:1 | AAA |
| `#ffffff` | `#ca2c2b` | 5.38:1 | AA |
| `#000000` | `#dddddd` | 15.46:1 | AAA |
| `#ffffff` | `#000000` | 21:1 | AAA |
| `#ffffff` | `#393939` | 11.55:1 | AAA |
| `#212121` | `#ffffff` | 16.1:1 | AAA |
| `#ffffff` | `#c42b31` | 5.62:1 | AAA |

## Design System Score

**Overall: 78/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 70/100 |
| Spacing System | 55/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 75/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 26 distinct font sizes — consider a tighter type scale
- No consistent spacing base unit detected — values appear arbitrary
- 64 !important rules — prefer specificity over overrides
- 97% of CSS is unused — consider purging
- 7866 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 360deg | 2 | brand |

```css
background: linear-gradient(360deg, rgba(0, 0, 0, 0.494) 0%, rgba(255, 255, 255, 0) 100%);
```

## Z-Index Map

**14 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,9999 | div, div.m.o.b.i.l.e._.m.e.n.u, div.p.o.p._.w.r.a.p |
| dropdown | 222,999 | section.s.e.c.t.i.o.n.2, nav |
| sticky | 10,99 | div.s.w.i.p.e.r.-.p.a.g.i.n.a.t.i.o.n. .s.w.i.p.e.r.-.p.a.g.i.n.a.t.i.o.n.-.c.u.s.t.o.m, div.t.x.t.-.i.n.n.e.r, div.s.w.i.p.e.r.-.p.a.g.i.n.a.t.i.o.n. .s.w.i.p.e.r.-.p.a.g.i.n.a.t.i.o.n.-.b.u.l.l.e.t.s |
| base | -1000,9 | span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n, div.s.w.i.p.e.r.-.w.r.a.p.p.e.r, div.p.r.o.j.e.c.t.-.e.l. .p.r.o.j.e.c.t.-.e.l.1 |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| FontAwesome | self-hosted | 400, normal | normal |
| Font Awesome 5 Brands | self-hosted | 400, normal | normal |
| Font Awesome 5 Free | self-hosted | 400, 900 | normal |
| Font Awesome 6 Brands | self-hosted | 400 | normal |
| Font Awesome 6 Free | self-hosted | 400, 900 | normal |
| swiper-icons | self-hosted | 400 | normal |
| Pretendard | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal |
| Pretendard Variable | self-hosted | 45 920 | normal |
| xeicon | self-hosted | 400 | normal |
| aktiv-grotesk | self-hosted | 700, 900 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 73 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 25 | objectFit: fill, borderRadius: 0px, shape: square |
| hero | 17 | objectFit: cover, borderRadius: 0px, shape: square |
| gallery | 3 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (66x), 16:9 (29x), 1:1 (16x), 3:2 (4x), 9.73:1 (1x), 2.17:1 (1x), 9.76:1 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `md` | `300ms` | 300 |
| `lg` | `600ms` | 600 |

### Easing Families

- **ease-in-out** (7 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `fadeInLeft` | slide | opacity, transform | 1 |
| `fadeInLeft` | slide | opacity, transform | 1 |
| `fadeInUp` | slide | opacity, transform | 2 |
| `fadeInUp` | slide | opacity, transform | 2 |
| `scroll-left` | slide-x | transform | 1 |

## Component Anatomy

### input — 6 instances


### button — 5 instances

**Slots:** label
**Variants:** primary

| variant | count | sample label |
|---|---|---|
| default | 4 | 24시간 동안 다시 열람하지 않습니다. |
| primary | 1 | 제출하기 |

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** all-lowercase (tight)

### Button Copy Patterns

- "24시간 동안 다시 열람하지 않습니다." (1×)
- "닫기" (1×)
- "제출하기" (1×)

### Sample Headings

> 한 조각이 만드는 행복,
잭슨피자에서 시작됩니다.
> 미국 피자에 혁신이 더해지던 그 순간을 오마주.
> BRAND VISION
> BRAND MISSION
> 개인정보취급방침

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** 잭슨피자, 오리지널 피자의 역사를 다시 쓰다.

## Section Roles

Reading order (top→bottom): nav → content → content → content → content → content → content → content → content → content → content → content → content → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | content | — | 0.3 |
| 2 | content | 미국 피자에 혁신이 더해지던 그 순간을 오마주. | 0.3 |
| 3 | content | — | 0.3 |
| 4 | content | — | 0.3 |
| 5 | content | BRAND VISION | 0.3 |
| 6 | content | — | 0.3 |
| 7 | content | — | 0.3 |
| 8 | content | — | 0.3 |
| 9 | content | — | 0.3 |
| 10 | content | — | 0.3 |
| 11 | content | — | 0.3 |
| 12 | content | — | 0.3 |
| 13 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.293 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.147)
**Counts:** total 118, svg 0, icon 2, screenshot-like 0, photo-like 1
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Library

**Detected:** `bootstrap` (confidence 0.6)

Evidence:
- bootstrap utility hits: 3

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Pretendard` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
