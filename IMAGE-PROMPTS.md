# BurZero – Image Generation Prompts

Copy-paste each prompt as-is. Save the result with the **exact filename** shown (any extension: png/jpg/webp, I'll convert and optimize).
Drop all files in `public/images/source/` (or tell me where) and I'll wire them up (Next.js `<Image>`, per-page OG/Twitter metadata, alt text, sitemap images, WebP/AVIF + optimized JPEG for OG).

Brand look used in every prompt: editorial, brutalist-minimal, near-black zinc (#09090b), warm off-white stone (#fafaf9), single signal red (#dc2626). Bold heavy sans-serif type, Italian text.

Aspect ratios: **OG = 1.91:1 (1200×630)**. If your generator only offers 16:9 or 3:2, use it: all key content is requested in the center so I can crop safely. **Do not add borders or watermarks.**

---

## A. Open Graph images (1.91:1, 1200×630)

### A1 – `og-home` (replaces `public/og-image.jpg`, also used as Twitter card)

```
Open Graph social share banner. Editorial brutalist poster style, solid near-black background (#09090b) with subtle paper grain. Left side, large heavy black-weight sans-serif headline in white on two lines: "Forfettario" and below it "o Ordinario?" in signal red (#dc2626). Under the headline a small uppercase tracking-wide kicker in light grey: "IL SALTO DEGLI €85.000 · REGIME FORFETTARIO 2026". Right side: a minimalist graphic of a stair-step bar chart climbing then dropping off a sharp cliff edge at the top, rendered in white lines with the cliff drop in red, flat vector, no gradients. Bottom-left small wordmark "BurZero" in white bold. All text perfectly legible, correctly spelled Italian, important content kept within the central 90% of the frame. No people, no stock photo, no watermark.
```

### A2 – `og-forfettario`

```
Open Graph banner. Editorial brutalist style, off-white warm background (#fafaf9) with thick black border lines. Big heavy sans-serif black text on the left: "Simulatore Regime Forfettario 2026" on three lines, the word "Forfettario" in signal red (#dc2626). Right side: two side-by-side flat vector bar columns labeled "FORFETTARIO" (short, black) and "ORDINARIO" (taller, red), with a bold arrow between them and a small label "Quanto risparmi?". Bottom-left wordmark "BurZero" in black bold. Clean, high contrast, spelled correctly in Italian, no gradients, no photos, no watermark, content within central 90%.
```

### A3 – `og-ateco`

```
Open Graph banner. Editorial brutalist style on near-black background (#09090b). Large heavy white sans-serif headline: "Trova il tuo Codice ATECO" with "ATECO" in signal red (#dc2626). Below, small grey text: "Coefficiente di redditività · Cassa previdenziale · Imposta". Right side: a stylized flat vector rubber stamp / index card showing a code "62.01.00" in monospace font with a red underline, surrounded by faint grid lines like a filing index. Bottom-left wordmark "BurZero" in white bold. Spelled correctly in Italian, no photo, no watermark, content within central 90%.
```

### A4 – `og-cliff`

```
Open Graph banner. Editorial brutalist style, near-black background (#09090b). Large white heavy sans-serif headline: "Tax Cliff Monitor" and below in red (#dc2626) "Non superare gli €85.000". Right side: a minimalist flat vector monthly revenue progress gauge shaped like a staircase approaching a cliff edge, with a thick red dashed line labeled "€85.000" and a warning triangle. Bottom-left wordmark "BurZero" in white bold. Correct Italian spelling, no photos, no watermark, content within central 90%.
```

### A5 – `og-giornale`

```
Open Graph banner. Editorial brutalist style, warm off-white background (#fafaf9) with subtle paper texture. Large heavy black sans-serif headline: "Registro Incassi" and smaller line below: "Tieni il conto del fatturato, mese per mese". Right side: a flat vector ledger notebook page with ruled lines, a few rows of amounts in monospace font and a red (#dc2626) highlighted total row. Bottom-left wordmark "BurZero" in black bold. Correct Italian spelling, no photos, no watermark, content within central 90%.
```

### A6 – `og-acconto`

```
Open Graph banner. Editorial brutalist style, near-black background (#09090b). Large white heavy sans-serif headline: "Acconto Imposta Sostitutiva 2026" with "Acconto" in signal red (#dc2626). Subline in grey: "Scadenze 30 giugno e 30 novembre". Right side: a flat vector calendar page showing two circled dates in red and a small euro coin stack. Bottom-left wordmark "BurZero" in white bold. Correct Italian spelling, no photos, no watermark, content within central 90%.
```

### A7 – `og-fattura`

```
Open Graph banner. Editorial brutalist style, warm off-white background (#fafaf9). Large heavy black sans-serif headline: "Pro-Forma / Avviso di Parcella" and subline: "Genera il PDF in 1 minuto". Right side: a flat vector sheet of paper document with header bar, table lines, a black total bar, and a small red "PDF" tag at the corner, slightly rotated. Bottom-left wordmark "BurZero" in black bold. Correct Italian spelling, no photos, no watermark, content within central 90%.
```

### A8 – `og-ricevuta`

```
Open Graph banner. Editorial brutalist style, near-black background (#09090b). Large white heavy sans-serif headline: "Ricevuta Prestazione Occasionale" with "Occasionale" in signal red (#dc2626). Subline in grey: "Generatore PDF con ritenuta 20%". Right side: a flat vector receipt slip with signature line, a small red stamp reading "RITENUTA 20%" and a pen. Bottom-left wordmark "BurZero" in white bold. Correct Italian spelling, no photos, no watermark, content within central 90%.
```

### A9–A13 – Scenario OG images (shared by the 15 `/forfettario/[scenario]` pages, grouped by category)

Each has a **blank-free** layout: I will overlay nothing, so the text is baked in generically.

#### A9 – `og-scenario-tech` (Sviluppatore, Consulente IT, Web Designer, Graphic Designer, Digital Marketing, Traduttore)

```
Open Graph banner. Editorial brutalist style, near-black background (#09090b). Large white heavy sans-serif headline: "Calcolo Tasse Forfettario" and below in red (#dc2626): "Freelance Digitali". Right side: flat vector laptop with a code bracket "</>" on screen and a floating euro coin with a small red upward arrow. Bottom-left wordmark "BurZero" in white bold, bottom-right small grey text "Simulazione 2026". Correct Italian spelling, no photos, no watermark, content within central 90%.
```

#### A10 – `og-scenario-professionisti` (Commercialista, Avvocato, Architetto)

```
Open Graph banner. Editorial brutalist style, warm off-white background (#fafaf9). Large heavy black sans-serif headline: "Calcolo Tasse Forfettario" and below in red (#dc2626): "Liberi Professionisti". Right side: flat vector balance scales, a stack of documents and a compass/ruler, drawn in black line art with red accents. Bottom-left wordmark "BurZero" in black bold, bottom-right small grey text "Simulazione 2026". Correct Italian spelling, no photos, no watermark, content within central 90%.
```

#### A11 – `og-scenario-salute` (Fisioterapista, Psicologo, Personal Trainer)

```
Open Graph banner. Editorial brutalist style, near-black background (#09090b). Large white heavy sans-serif headline: "Calcolo Tasse Forfettario" and below in red (#dc2626): "Salute e Benessere". Right side: flat vector icons of a heartbeat line, a dumbbell and a speech bubble, in white line art with one red accent. Bottom-left wordmark "BurZero" in white bold, bottom-right small grey text "Simulazione 2026". Correct Italian spelling, no photos, no watermark, content within central 90%.
```

#### A12 – `og-scenario-artigiani` (Elettricista, Idraulico)

```
Open Graph banner. Editorial brutalist style, warm off-white background (#fafaf9). Large heavy black sans-serif headline: "Calcolo Tasse Forfettario" and below in red (#dc2626): "Artigiani e Mestieri". Right side: flat vector crossed wrench and pliers with a lightning bolt, black line art with red accent. Bottom-left wordmark "BurZero" in black bold, bottom-right small grey text "Simulazione 2026". Correct Italian spelling, no photos, no watermark, content within central 90%.
```

#### A13 – `og-default` (fallback for privacy, termini, embed, 404, any page without its own image)

```
Open Graph banner. Editorial brutalist style, near-black background (#09090b). Centered huge heavy white sans-serif wordmark "BurZero" with the letter "Z" in signal red (#dc2626). Below, small uppercase tracking-wide light grey text: "STRUMENTI GRATUITI PER PARTITA IVA FORFETTARIA". Minimal thin white grid lines in the background. Correct Italian spelling, no photo, no watermark.
```

---

## B. On-page images

### B1 – `hero-home` (landing hero, background/side art, 16:9 → 1920×1080)

```
Wide editorial illustration, aspect ratio 16:9. Near-black background (#09090b) with subtle film grain. A dramatic minimalist scene: a long staircase of white geometric bars rising from left to right and ending abruptly at a sharp cliff edge on the right, below which is a deep void; a single signal-red (#dc2626) glow line marks the cliff edge. Low-key lighting, flat vector with soft grain, lots of negative space on the left half (for text overlay). No text, no people, no watermark.
```

### B2 – `home-evidence` (landing "Numbers – the evidence" section, 4:3 → 1200×900)

```
Editorial infographic-style illustration, aspect ratio 4:3. Warm off-white background (#fafaf9). Two stacked flat vector blocks of money side by side: the left tall block in black labeled "FORFETTARIO" and the right shorter block in signal red (#dc2626) labeled "ORDINARIO", with a bold double-headed arrow and a small label "Differenza netta" between them. Brutalist, thick black outlines, no gradients, correctly spelled Italian text, no watermark.
```

### B3 – `home-howto` (landing explanation section, 1:1 → 1200×1200)

```
Square editorial illustration, aspect ratio 1:1. Warm off-white background (#fafaf9). Three flat vector steps drawn in black line art with red (#dc2626) accents: a calculator, a document with a PDF tag, and a checkmark stamp, connected by a dashed line, labeled "1 Simula", "2 Scarica il PDF", "3 Decidi" in heavy sans-serif text. Brutalist minimal, no gradients, correct Italian spelling, no watermark.
```

### B4 – `forfettario-vs-ordinario` (REPLACES existing `public/images/forfetario_vs_ordinario.webp`; calculator page header, 16:9 → 1600×900)

```
Wide editorial comparison illustration, aspect ratio 16:9. Split screen: left half near-black background labeled "FORFETTARIO · 15%" with a small neat stack of coins and a calm black bar chart; right half warm off-white labeled "ORDINARIO · IRPEF + INPS" with a taller chaotic stack of paperwork and a red (#dc2626) bar chart. A thick vertical divider in the middle. Flat vector, brutalist, heavy sans-serif Italian text, no photo, no watermark.
```

### B5 – `cliff-hero` (Tax Cliff page header, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Near-black background (#09090b). A flat vector horizontal progress track made of twelve monthly blocks (Gen to Dic) filling up from left to right in white, the last blocks turning signal red (#dc2626) near a cliff edge marked with a dashed line labeled "€85.000". A small warning triangle above it. Heavy sans-serif Italian labels, correctly spelled, no people, no watermark.
```

### B6 – `ateco-hero` (ATECO finder page header, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Warm off-white background (#fafaf9). A flat vector card-catalog / index drawer with several tabbed cards, one pulled out and highlighted with a red (#dc2626) tab showing the code "73.11.02" in monospace font. Black line art with red accent, brutalist, soft paper texture, no other text, no watermark.
```

### B7 – `ateco-category-generic` (fallback image for the ~700 `/ateco/[slug]` pages, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Near-black background (#09090b). A minimalist flat vector composition of a large monospace code block "00.00.00" in white, with a red (#dc2626) underline and a small magnifying glass, surrounded by faint grid lines. No other text, no people, no watermark.
```

### B8 – `giornale-hero` (Registro Incassi header, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Warm off-white background (#fafaf9). A flat vector open ledger book with ruled lines and rows of euro amounts in monospace font, the final total row highlighted in signal red (#dc2626), a pen resting on the side. Brutalist black line art, no gradients, no readable extra text, no watermark.
```

### B9 – `acconto-hero` (Acconto page header, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Near-black background (#09090b). Two flat vector calendar pages side by side labeled "30 GIUGNO" and "30 NOVEMBRE" in heavy white sans-serif, the dates circled in signal red (#dc2626), with a small euro coin icon between them. Correct Italian spelling, no people, no watermark.
```

### B10 – `fattura-hero` (Pro-Forma generator header, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Warm off-white background (#fafaf9). A flat vector invoice-style document with header bar, table lines, a black total bar and a red (#dc2626) "PDF" tag, slightly rotated, with a smaller second sheet behind it. Brutalist black line art, no readable text except "PRO-FORMA" as heading, no watermark.
```

### B11 – `ricevuta-hero` (Ricevuta header, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Near-black background (#09090b). A flat vector receipt slip in white with a signature line, a red (#dc2626) circular stamp reading "RITENUTA 20%", and a fountain pen. Correct Italian spelling, no people, no watermark.
```

### B12 – `embed-hero` (embed / white-label docs page, 16:9 → 1600×900)

```
Wide editorial illustration, aspect ratio 16:9. Warm off-white background (#fafaf9). A flat vector browser window frame containing a simplified calculator widget, with a code snippet bubble "<iframe>" in monospace font and a small red (#dc2626) tag "WHITE LABEL". Brutalist black line art, no other text, no watermark.
```

### B13 – `404-image` (not-found page, 4:3 → 1200×900)

```
Editorial illustration, aspect ratio 4:3. Near-black background (#09090b). Huge heavy white sans-serif "404" where the "0" is replaced by a signal-red (#dc2626) circle shaped like an official rubber stamp reading "NON TROVATA" around its rim. A small stack of crumpled paperwork below. Flat vector with grain, correct Italian spelling, no watermark.
```

### B14 – `scenario-tech`, `scenario-professionisti`, `scenario-salute`, `scenario-artigiani` (header on the 15 scenario pages, 16:9 → 1600×900; generate 4, reusing the style of A9–A12)

Use the same prompt as A9, A10, A11 and A12 respectively **but** change the first sentence to `Wide editorial illustration, aspect ratio 16:9.`, remove all text/wordmark requests, and keep the right-side art centered. Save as the names above. (If you prefer, I'll reuse the OG images A9–A12 and skip this step – just say so.)

---

## C. Checklist (filenames)

OG: `og-home`, `og-forfettario`, `og-ateco`, `og-cliff`, `og-giornale`, `og-acconto`, `og-fattura`, `og-ricevuta`, `og-scenario-tech`, `og-scenario-professionisti`, `og-scenario-salute`, `og-scenario-artigiani`, `og-default`

On-page: `hero-home`, `home-evidence`, `home-howto`, `forfettario-vs-ordinario`, `cliff-hero`, `ateco-hero`, `ateco-category-generic`, `giornale-hero`, `acconto-hero`, `fattura-hero`, `ricevuta-hero`, `embed-hero`, `404-image`, `scenario-tech`, `scenario-professionisti`, `scenario-salute`, `scenario-artigiani`

Implementation notes (for me, later): per-route `openGraph.images` + `twitter.images` with 1200×630 and Italian alt text, `next/image` with `priority` on heroes, WebP/AVIF at multiple sizes (OG stays JPEG/PNG), descriptive filenames, and `ImageObject` JSON-LD / image sitemap entries.
