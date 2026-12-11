---
title: "Google's new Gemini Transcribe gets 98 in 100 words right — even on a crackly phone call"
description: "Google DeepMind launched Gemini Transcribe 1 and Gemini Transcribe Live 1 on 10 December: one for long recordings up to eight hours, one for live calls. The batch model posts a 2.2% word error rate, and both understand up to 93 languages."
date: 2026-12-11T16:00:00+06:00
lang: en
tags: ["google", "gemini", "deepmind", "transcription", "speech-to-text", "ai"]
draft: false
category: "AI"
image: "/images/gemini-transcribe-hero.jpg"
number: 27
---

Ask anyone who has ever read back an auto-generated transcript and they'll tell you the same thing: the technology works until it doesn't. A name comes out mangled. An account number loses a digit. Someone talks over someone else and the whole paragraph falls apart. On **10 December**, [Google DeepMind](https://deepmind.google/models/gemini-audio/ai-transcription/) announced two new models built to close exactly those gaps — **Gemini Transcribe 1** and **Gemini Transcribe Live 1**.

They're the first models under Google's new Gemini Audio naming, and they split the job in two. One handles recordings after the fact. The other listens live.

## Two models, two very different jobs

**Gemini Transcribe Live 1** is the real-time one. It transcribes as people speak, aimed at voice agents and live phone calls — including the low-quality **8kHz telephony audio** that still carries most customer-support calls. Google says it holds up on short, noisy replies, the kind of half-sentences and interruptions that usually break speech recognition, and it covers **88 languages**.

![A smartphone on a desk at night during a live phone call, glowing teal sound waves rising from the speaker](/images/gemini-transcribe-live-call.jpg)

**Gemini Transcribe 1** is the batch model, for audio that already exists. It takes a single recording of up to **eight hours** — a lecture, a podcast, an earnings call — and turns it into text with word-level timestamps, so every word can be traced back to the exact moment it was spoken. On recordings under 15 minutes it can also tell up to **eight speakers** apart. It covers **93 languages**.

Both models let developers feed in up to **1,000 custom terms** per request. That's the part that matters most in practice: drug names, stock tickers, legal references, product codes — the words a generic model always gets wrong — can be handed to the model in advance so it spells them right.

## The numbers Google is quoting

Google's headline figure is a **2.2% word error rate** for Gemini Transcribe 1 on the Artificial Analysis benchmark — roughly two words wrong in every hundred, down from **2.6%** on the previous Gemini 3.5 Transcribe. The live model posts **2.6%** on streaming audio in the same benchmark. On Voice Arena, Google says the live model ranks **first for streaming** on both word error rate and entity accuracy — how often it gets names, numbers and places right.

<mark>Two words wrong in a hundred is the difference between a transcript you can trust and one you have to re-check line by line.</mark>

The batch model is also about **30% faster** than its predecessor, according to Google. And there's a small quality-of-life detail worth noting: both models can strip out filler words — the ums and ahs — and clean up punctuation, so the output reads like written text rather than a raw dump of everything said.

One honest caveat: these are Google's own readings of outside benchmarks, not independent tests. Nobody outside the company has published their own measurements yet, so treat the rankings as the company's claim until third-party testing catches up.

## Where you'll actually meet these models

You won't need to go looking for them. They're already rolling out through the [Gemini API](https://ai.google.dev/gemini-api/docs) and Google AI Studio for developers, and through Gemini for business for enterprise customers. On the consumer side, they're going into the **Gemini app** — where the assistant should now catch interrupted replies and background chatter without cutting you off — and into **YouTube's automatic captions**, including Shorts.

![A long audio timeline with teal waveform bars stretching across a dark screen, headphones resting nearby](/images/gemini-transcribe-long-recording.jpg)

Google also says Chrome and its coding tool Antigravity are next, though it hasn't given dates for either.

> The real test isn't the benchmark. It's whether a support call recorded on a bad connection, with two people talking at once, comes back readable.

## What to watch

The interesting question is what happens when transcription this accurate becomes a default layer inside Google's products. Meeting notes that write themselves, captions that don't garble names, voice agents that stop asking you to repeat your order number — that's the pitch, and the numbers suggest it's closer than it was a year ago.

But accuracy is only half the story. Transcripts of everything also means a record of everything. As these models spread into the Gemini app and YouTube, the question worth asking is where those transcripts live, who can see them, and how long they're kept. Google hasn't made that part of this announcement. Watch for it.

## Sources

- [Accurate, robust transcription for real-world audio — Google DeepMind](https://deepmind.google/models/gemini-audio/ai-transcription/)
- [Google Launches Gemini Transcribe Live 1, Transcribe 1 Audio Models With Support for 93 Languages — Gadgets 360](https://www.gadgets360.com/ai/news/google-gemini-transcribe-live-1-audio-models-launched-features-availability-12449309/amp)
- [Google's new transcription AI models will make sure Gemini hears you right, and YouTube's captions aren't a mess — Digital Trends](https://www.digitaltrends.com/home-theater/gooogles-new-transcription-ai-models-will-make-sure-gemini-hears-you-right-and-youtubes-captions-arent-a-mess/)
- [Google launches Gemini Transcribe Live 1 and Transcribe 1 with support for 93 languages and 8-hour audio transcription — Moneycontrol](https://www.moneycontrol.com/technology/google-launches-gemini-transcribe-live-1-and-transcribe-1-with-support-for-93-languages-and-8-hour-audio-transcription-article-14101228.html)
- [Google Launches Gemini Transcribe 1 and Live 1 Models — Android Headlines](https://www.androidheadlines.com/2026/12/google-gemini-transcribe-1-live-ai-models.html)
