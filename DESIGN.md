# Beauty + Fashion D2C app simulation: design note

Date: 2026-11-30. Status: approved by the founder's "go ahead with your defaults".

## Intent
A client from big-MNC retail (P&G, Tata, Reliance) is launching a cosmetics and fashion D2C brand. No product details yet. This HTML simulation shows the mobile app experience the brand could ship and helps win the client's buy-in. All brand name, products, prices and photos are placeholders.

## Customer
Women aged 25-35, India-first (₹), premium-accessible, trendy D2C feel.

## Goals
- Look and feel like a funded D2C app, not a template.
- One click-through story: Style ID quiz → personalized home → shop → virtual try-on → complete-the-look bundle → checkout → rewards.
- Easy swap of brand name, palette, products (single data block).

## Non-goals
- No real camera, AI, payments or backend. Everything is simulated.
- No real product photography (SVG product art stands in).

## Anti-goals
- A marketplace clone. The brand wins on one personal-stylist experience, not breadth.
- Generic purple-gradient AI look.

## Approaches considered
1. Single-file vanilla HTML/CSS/JS in a phone frame. Zero build, opens anywhere, easy to email or host. Chosen.
2. React/Vite app. Better for later reuse, but heavy for a pitch simulation.
3. Figma-style static screens. Not interactive, weaker pitch.

## Key decisions (from research)
- Style & Skin ID onboarding (Tata CLiQ Palette's Beauty ID, Nykaa Skin Scan).
- Virtual try-on (Nykaa/Myntra ModiFace; Myntra reports 2x conversion).
- Fast delivery with try-at-door (Myntra M-Now, Ajio Rush).
- Tiered loyalty and drops (Tira Red).
- Signature feature: complete-the-look bundles that mix beauty and fashion in one tap.

## Left to the builder
Palette, type, motion, placeholder brand "AURÉ", SVG product art.

## Visual system (as built)
World: Indian pigment bazaar. The app dyes itself in the shopper's chosen pigment.
- Ground chalk-lilac `#F3F1F8`, ink `#14122B`, secondary ink `#4B4766`, line `#DEDAEA`.
- Pigments: Sindoor `#D1321A`, Haldi `#F2AE0C` (ink text), Rani `#D81B72`, Neel `#2D3FA6`, Mehendi `#4E7A15`. One is the live `--dye`.
- Type: Bricolage Grotesque (display, 700-800, tight tracking), Hanken Grotesk (body).
- Signature: shade chips drawn as grainy powder heaps; selection floods the screen in that pigment; powder burst on add and order.
- Shell: floating ink tab bar (Home, Shop, Try on, Bag, Me), standard controls, 52px pill CTAs.
- Finish review by a fresh reviewer agent was not run; browser checks only (see chat).
