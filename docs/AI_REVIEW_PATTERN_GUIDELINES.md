# Vision71 AI-Assisted Interface Pattern Guidelines

## Purpose
Establish consistent, human-in-the-loop UI patterns for Vision71 products where an AI system proposes a suggestion and a human reviews and decides.

## Production AI Context (Vision71)
- **Lead71 Classification** is the known Vision71 product currently using a production AI API key for classification.
- **Lead71 OCR** uses Google Vision API (optical character recognition) and is **not** a generative AI or AI classification feature, nor does it use the production AI API key.
- **Other Vision71 products** do not currently use production AI API keys. These patterns are designed as reusable frontend components for future integration.

## Core Principle
**AI proposes. Human reviews. Human decides.**

## Required Review States
1. **Awaiting Review** — AI label, suggested content, explanation, and equally accessible Accept, Edit, and Reject actions.
2. **Accepted** — Human approval badge, confirmation message, and final approved value.
3. **Edited** — Human-edited badge, final human value, and preserved original AI suggestion.
4. **Rejected** — Rejected badge, clear notice that the suggestion was not applied, and manual entry option.
5. **AI Unavailable** — Honest non-blocking message with `Enter Manually` and `Retry`.
6. **Processing / Slow Response** — Loading indicator with `Continue Manually` and `Cancel` so users are never blocked.

## Do and Don't

| DO | DON'T |
|---|---|
| Clearly label AI-generated content (`Suggested by AI`, `AI-Generated`). | Automatically apply AI suggestions without explicit human action. |
| Make Accept, Edit, and Reject equally understandable. | Hide the fact that content came from AI. |
| Preserve the original AI suggestion when edited. | Make rejection difficult to find or visually insignificant. |
| Allow users to continue manually when AI is unavailable. | Block users when AI is slow or unavailable. |
| Record user decisions in session history. | Present uncertain AI output as confirmed information. |
