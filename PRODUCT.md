# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- **Recruiters and hiring managers** looking at a new-grad AI/software engineer (graduating May 2027). They arrive from a resume link or LinkedIn and need to grasp role, experience, and best projects quickly.
- **Peers**: engineers, friends, chess and poker people who want to know who Soham is beyond the resume.

## Product Purpose

Soham Choulwar's personal website. It should make a visitor remember a specific person (a poker-playing, chess-loving, paradox-collecting AI engineer) and still let a recruiter find the work, the projects, and a way to reach him without effort. Success: a visitor can name one thing about Soham that isn't on his resume, and a recruiter can reach his experience and contact in one click.

## Positioning

The site is about Soham's actual life: his own hands at the poker table, his chess.com account and favorite player, the paradoxes he finds interesting, his music. No other portfolio can copy these details truthfully.

## Operating Context

- Deployed on Vercel at https://sohamchoulwar.vercel.app/ from the `main` branch of github.com/Soham-1827/personal_website. Pushing to `main` puts changes live.
- Next.js 16 App Router, React 19, Tailwind CSS 4, framer-motion.
- Contact form posts to Formspree. Chat widget streams from `/api/chat` with OpenAI (`OPENAI_API_KEY` in env).

## Capabilities and Constraints

- Multiple tabs (routes): Lobby, Work, Projects, Games, Theories. Contact is reachable from every tab.
- An AI chat assistant that answers questions about Soham, presented as "the dealer".
- Live chess.com stats via the public API (account `bakchodbunty1827`), with a static fallback.
- Must work well on mobile, with keyboard, and with reduced motion.

## Brand Commitments

- Visual direction chosen by Soham: a late-night card room (felt, lamp light, playing cards) with ink line-drawing sketches.
- Use the existing profile photo `public/images/profile.jpeg` (1200x1600), not a new one.
- Voice: undecided. Default to plain, first-person, lightly dry; Soham to correct.

## Evidence on Hand

- Resume (December 2026): ASU BS+MS Computer Science (4+1), Data Science minor, GPA 3.90, Dean's List, graduating May 2027.
- Experience: Qualcomm AI Engineering Intern (May–Aug 2026), Walnutech PBC SWE/ML Intern (Sep–Nov 2025), Bayer AI/ML & Prompt Engineering Intern (Jun–Aug 2025), V2Stech Data Engineering Intern (May–Jul 2024), ASU CodeLab researcher and UTA (Aug 2025–present, from the previous site; not on the current resume).
- Projects: Multi-Modal AI Desktop Assistant; CodeFlow Spark Challenge winning data pipeline; Self-Learning Agent (PyPI); Cold Start; Exit Archive (live at exit-archive.onrender.com); Crypto Options Pricing & Greeks Explainer (Hugging Face Space); PostgreSQL MCP server; Real-time crypto sentiment predictor.
- Poker: plays Texas hold'em. Best story: a royal flush holding only the A♣. Worst beat: eights full of tens lost to quad tens.
- Chess: chess.com rapid rating around 1600–1650, favorite player Mikhail Tal.
- Pickleball: intermediate.
- Music: Bollywood, favorite artist Atif Aslam.
- Interests: interesting theories and paradoxes.
- Absent, never fabricate: testimonials, specific song favorites, tournament results, quotes attributed to Soham, exact cards other than those he named.

## Product Principles

1. Specific over generic: every section carries a real detail from Soham's life.
2. The theme serves the reading: a recruiter never has to decode a metaphor to find a fact.
3. Play is earned: interactive moments teach something true (probability, a chess idea) rather than decorate.
4. Honest numbers: live data where it exists, labeled static values otherwise.

## Accessibility & Inclusion

WCAG 2.2 AA contrast, full keyboard operation of card flips and tabs, `prefers-reduced-motion` respected for all drawing and flipping animations.
