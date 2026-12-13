# Taste

## Workflow
- Expects a prompt to be carried through to a finished implementation in one go — complains when work stops mid-task (e.g. after research) instead of continuing. Confidence: 0.6
- Prefers minimal-scope edits: leave the template's CSS and image assets untouched and change only the code files that are actually needed (TS, HTML, config). Confidence: 0.6
- When content needs factual grounding (e.g. exam question banks, official rules), expects it researched from trusted/authoritative sources (official regulations, government sites) rather than made up. Confidence: 0.7

## Design
- Wants visual consistency in cards: images must share the same fixed height/dimensions (cropped with object-fit: cover) rather than varying lengths that look messy. Confidence: 0.6

## Communication
- Prefers brief, concise answers. Confidence: 0.9
