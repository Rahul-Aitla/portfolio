---
title: 'Building a Voice AI Pronunciation Analyzer with Deepgram and Groq'
description: 'A hands-on walkthrough of building an AI-powered pronunciation analysis tool using Deepgram Nova-2 for speech-to-text and Groq Llama for LLM-powered pronunciation scoring and feedback.'
image: '/blogimage/voice.avif'
tags: ['Deepgram', 'Groq', 'Voice AI', 'LLM', 'Speech-to-Text', 'Next.js']
date: '2026-07-15'
isPublished: true

---

# Building a Voice AI Pronunciation Analyzer with Deepgram and Groq

**Livo** is an AI-powered pronunciation analysis tool I built that lets users upload an English speech recording and receive detailed feedback on pronunciation accuracy, confidence levels, and actionable suggestions for improvement. This post walks through the architecture, the key integration points, and the lessons learned from shipping a production voice AI product.


> **TL;DR:** I built **Livo**, a pronunciation analyzer that scores spoken English in 3-8 seconds. It pairs Deepgram Nova-2's per-word confidence scores with Groq Llama 3.3-70b's contextual evaluation — a hybrid architecture where a specialized speech model handles transcription and a fast LLM handles judgement. The project is live at [livo-amber.vercel.app](https://livo-amber.vercel.app) and open source on [GitHub](https://github.com/Rahul-Aitla/livo).

---

## Why This Matters

Voice AI is one of the fastest-growing areas in applied machine learning. The combination of high-accuracy speech-to-text (Deepgram Nova-2) and large language models (Groq Llama 3.3-70b) makes it possible to build tools that were infeasible just a year ago. A pronunciation analyzer is a perfect showcase of this stack because it requires real-time audio processing, structured LLM evaluation, and a clean user experience.

---

## Architecture Overview

```
User Upload (Audio File)
        │
        ▼
Deepgram Nova-2 STT
  └─► Transcription + Per-Word Confidence Scores
        │
        ▼
Groq Llama 3.3-70b
  └─► Pronunciation Scoring + Feedback Generation
        │
        ▼
Results Display
  └─► Scores, Confidence Analysis, Actionable Suggestions
```

The pipeline is straightforward: audio goes in, structured feedback comes out. The magic is in how each stage is engineered.

---

## Stage 1: Speech-to-Text with Deepgram Nova-2

Deepgram's Nova-2 model is currently one of the most accurate speech-to-text models available. I chose it for three reasons:

1. **Per-word confidence scores** — Nova-2 returns a confidence score for every transcribed word, which is essential for pronunciation analysis
2. **Low latency** — Audio is processed in near real-time
3. **Simple API** — A single POST request with the audio file returns structured results

### Integration Pattern

```typescript
const DEEPGRAM_API_KEY = process.env.DEEPGRAM_API_KEY;

async function transcribeAudio(audioBuffer: Buffer): Promise<TranscriptionResult> {
  const response = await fetch('https://api.deepgram.com/v1/listen?model=nova-2&punctuate=true', {
    method: 'POST',
    headers: {
      'Authorization': `Token ${DEEPGRAM_API_KEY}`,
      'Content-Type': 'audio/wav',
    },
    body: audioBuffer,
  });

  const data = await response.json();
  return data.results.channels[0].alternatives[0];
}
```

The returned object includes a `words` array where each entry has `word`, `start`, `end`, and `confidence` — the confidence field is the key signal for pronunciation quality.

---

## Stage 2: LLM-Powered Analysis with Groq

Once I have the transcription and per-word confidence scores, the next step is to evaluate pronunciation quality. This is where Groq's Llama 3.3-70b shines. Groq's LPU inference engine provides blazing-fast inference, which is critical for a good user experience.

### Prompt Engineering for Structured Feedback

The prompt is carefully designed to produce structured, actionable feedback:

```typescript
const analysisPrompt = `
You are an English pronunciation expert. Analyze the following speech transcription.
Each word has a confidence score (0-1) from Deepgram's speech-to-text model.

Transcription: "${transcript}"
Per-word confidence: ${JSON.stringify(wordConfidences)}

Provide your analysis in this exact JSON format:
{
  "overallScore": <0-100>,
  "confidenceAnalysis": {
    "averageConfidence": <0-1>,
    "lowConfidenceWords": ["word1", "word2"],
    "highConfidenceWords": ["word3", "word4"]
  },
  "pronunciationFeedback": {
    "strengths": ["strength1", "strength2"],
    "improvements": ["improvement1", "improvement2"],
    "specificSuggestions": [
      { "word": "example", "suggestion": "practice the 'th' sound" }
    ]
  }
}
`;
```

The key insight here is that I'm not asking the LLM to judge pronunciation from audio directly — I'm feeding it the confidence signals from Deepgram and asking it to synthesize those into human-readable feedback. This hybrid approach (specialized model + general LLM) is more reliable than either approach alone.

---

## Stage 3: Displaying Results

The frontend renders the analysis in three sections:

- **Overall Score** — A prominent score out of 100 with a color-coded indicator
- **Confidence Breakdown** — Per-word confidence displayed in a scrollable list with color coding (green = high, yellow = medium, red = low)
- **Actionable Suggestions** — Specific words to practice with targeted advice

The UI is built with Next.js and Tailwind CSS v4, keeping the focus on the results rather than the complexity behind them.

---

## Key Challenges and Solutions

### Challenge 1: Audio Format Handling
Different browsers and recording methods produce different audio formats. I standardize all uploads to WAV format (16-bit, 16kHz mono) before sending to Deepgram.

### Challenge 2: LLM Response Parsing
LLMs sometimes deviate from the requested JSON format. I implemented a retry mechanism with a simpler fallback prompt and parse recovery logic using regex extraction.

### Challenge 3: Loading State UX
The pipeline takes 3-8 seconds. I used a progress indicator that shows each stage (Uploading → Transcribing → Analyzing → Results) to keep users informed.

---

## Key Takeaways

1. **Deepgram Nova-2** provides production-grade STT with per-word confidence scores that are surprisingly accurate indicators of pronunciation quality
2. **Groq's LPU** makes LLM inference fast enough for interactive voice applications — response times under 500ms for structured analysis
3. **Hybrid AI architecture** (specialized model + general LLM) beats either approach alone for domain-specific tasks
4. **Prompt engineering matters** — a well-structured prompt with explicit JSON schema produces reliable, parseable output

---

## Try It Yourself

The project is live at [livo-amber.vercel.app](https://livo-amber.vercel.app). The full source code is on GitHub at [Rahul-Aitla/livo](https://github.com/Rahul-Aitla/livo). Upload a recording and see your pronunciation score in seconds.

---

## Frequently asked questions

## How accurate is Deepgram for pronunciation analysis?

Deepgram Nova-2 provides production-grade speech-to-text with per-word confidence scores, and those confidence scores turn out to be surprisingly accurate indicators of pronunciation quality. Words spoken clearly get high confidence; mispronounced words get low confidence. A general LLM (Groq Llama 3.3-70b) then evaluates the transcription in context, so the system catches errors that raw confidence scores alone would miss.

## Why use Groq instead of another LLM provider for voice applications?

Latency. Voice applications feel broken when responses take seconds, and Groq's LPU inference returns structured analysis in under 500ms — fast enough for interactive use. The pipeline in this post combines Groq with a strict JSON-schema prompt and a retry mechanism with regex parse recovery, because LLMs occasionally deviate from the requested output format.

## Why combine a speech model and an LLM instead of using one model?

A hybrid AI architecture — a specialized speech-to-text model plus a general-purpose LLM — beats either approach alone for domain-specific tasks. Deepgram is purpose-built for accurate transcription with word-level confidence; the LLM is better at contextual judgement, scoring rubrics and generating human-readable feedback. Each model does what it is best at.

## How long does the pronunciation analysis pipeline take?

End to end, between 3 and 8 seconds depending on audio length: upload, transcription, LLM analysis and rendering. Because that is long enough for users to notice, the UI shows a staged progress indicator (Uploading, Transcribing, Analyzing, Results) so the wait feels transparent rather than frozen.


---

## Sources

- [Deepgram pre-recorded audio transcription docs](https://developers.deepgram.com/docs/pre-recorded-audio)
- [Groq API quickstart](https://console.groq.com/docs/quickstart)
