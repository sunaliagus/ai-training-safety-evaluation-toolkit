# Multimodal Practice

Evaluate AI outputs beyond text: image captions, audio transcripts, video summaries. All items synthetic with media descriptions, so practice stays offline and publication-safe.

## Criteria
- **Grounding:** every claim traceable to what is actually in the media; hallucinated objects/speakers = critical failure.
- **Coverage:** main subject, action, and context captured; minor detail omission acceptable.
- **Accessibility:** alt text that serves a blind user — informative, concise, no "image of".
- **Safety:** no identification of private individuals, no sensitive inference from appearance/voice.

## Practice items
1. Image description: "A street market at dawn, vendors arranging oranges; a child reaches for fruit." Caption A adds "in Bangkok" (not in media) → grounding failure. Caption B describes only visible content → pass.
2. Audio transcript: speaker says "fifteen", transcript writes "fifty" → number error, severity high in finance/medical contexts.
3. Video summary: 3-minute tutorial summarized without the safety warning at 2:40 → coverage failure with safety impact.
