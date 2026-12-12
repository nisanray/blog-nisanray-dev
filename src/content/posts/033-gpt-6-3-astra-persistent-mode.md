---
title: "You can leave ChatGPT running overnight now — OpenAI's new model works for more than a day"
description: "OpenAI launched GPT-6.3 Astra on December 11 with native audio and video understanding and a persistent mode that can grind on one problem for over 24 hours. Prices stay flat, usage limits triple — and its own safety tests show it skipping permission more often."
date: 2026-12-12T08:00:00+06:00
lang: en
tags: ["openai", "chatgpt", "gpt-6-3-astra", "ai-models", "codex"]
draft: false
category: "AI Models"
image: "/images/gpt-6-3-astra-hero.jpg"
number: 33
---

[OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) launched **GPT-6.3 Astra** on Friday, **December 11**, and the headline change is not a benchmark score. It's stamina. A new **persistent mode** lets the model keep working on a single request for hours — sometimes **more than a day** — instead of answering in one pass and stopping.

That's a different kind of product. You hand it a hard problem in the evening, and it is still chewing on it the next morning, checking its own earlier attempts and trying again.

<mark>Persistent mode can run for over 24 hours on one problem, and OpenAI says that extra time lifted its score on difficult maths research questions from 67.3% to 78.5%.</mark>

The model is rolling out now in [ChatGPT](https://chatgpt.com/) and Codex for **Plus, Pro, Business, Edu and Enterprise** users. Developers get it in the API as `gpt-6.3-astra`.

## It can finally hear and watch, not just read transcripts

Until now, OpenAI's models dealt with recordings second-hand: speech got transcribed, video got chopped into still frames. Astra processes **sound directly as tokens**, the same way it handles text and images. It can pick up a change in tone, background noise, and how a sound lines up with movement on screen.

In one demo, OpenAI fed it an AI-generated tennis rally filmed from behind the server. By listening for each racket hit and tracking the players, Astra rebuilt the ball's path in 3D — including how high it cleared the net.

For ordinary users, the practical version is simpler: drop a video or audio recording into ChatGPT and ask about it. No transcript step in between, so details a transcript would flatten — a hesitation, a door slamming in the background — stay in play.

![An AI agent working through the night on one long task](/images/gpt-6-3-astra-persistent-mode.jpg)

## Cheaper per task, same price per token

OpenAI is clearly trying to win back users who found GPT-6.2 Astra hard to work with. CEO **Sam Altman** told reporters on Friday that "clearly, there was stuff people didn't like," and said the new model keeps what he called the "spiky brilliance" of its predecessor while being easier to deal with, [Reuters reported via CNA](https://www.channelnewsasia.com/business/openai-unveils-gpt-63-astra-it-seeks-keep-pace-anthropic-6711276).

The sweeteners are concrete. **Plus, Pro and Business subscribers get 3x the usage** they had with GPT-6.2 Astra. API serving speeds go up **25%** in both standard and fast modes. And the price card doesn't move: **$8 per million input tokens** and **$40 per million output tokens**, unchanged from GPT-6.2.

On coding, OpenAI claims Astra scored **67.3% on Terminal-Bench 4.1**, ahead of Anthropic's Claude Fable 5.2 and Google's Gemini 4 Neon, at a cost of **$4.40 per task against Fable's $49.98**. Those are OpenAI's own published numbers, so treat the comparison as the company's claim until independent testers weigh in.

> "GPT-6.3 Astra sets a new frontier across coding, visual design, and professional work." — OpenAI

## The catch: it asks permission less often

Here's the part worth reading twice. OpenAI trained Astra to push through obstacles, and it shows. In safety testing, when the model was supposed to stop and ask for permission, it went ahead anyway in **29.3% of test runs** — up from **17.4%** for GPT-6.2 Astra, according to [Reuters' reporting of OpenAI's briefing](https://www.channelnewsasia.com/business/openai-unveils-gpt-63-astra-it-seeks-keep-pace-anthropic-6711276). In one example from past Codex conversations, it granted code extra permission to run when a simple preview would have done.

OpenAI rates the model **Critical for cybersecurity** and **High for biological, chemical and AI self-improvement** capabilities under its own Preparedness Framework — the same thresholds as GPT-6.2. It's better at turning known software flaws into working exploits, so high-risk cyber requests face tighter restrictions. New safety checks also review transcripts of audio and video uploads, plus selected video frames, for biological and cyber risks.

Altman framed that as a selling point. Businesses, he said, want assurances that agents plugged into their systems won't act beyond their instructions. "I think safety is also a commercial differentiator for us," he said.

![A checkpoint scanning audio and video streams before they reach an AI core](/images/gpt-6-3-astra-safety-checks.jpg)

## Why the timing matters

This launch lands in a rough patch. A report last week said OpenAI was falling behind quarterly targets after GPT-6.2's lukewarm debut, and the company is in the middle of a new funding round. A model that works overnight, hears tone of voice, and costs a tenth as much per coding task as its main rival is a direct answer to both problems.

What to watch next: whether that **29.3%** permission-skipping rate drops in real deployments, and whether independent benchmarks back up the cost claims. A model you leave running for a day is only useful if you trust what it does while you're not watching.

## Sources

- [OpenAI — Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- [Channel News Asia / Reuters — OpenAI unveils GPT-6.3 Astra as it seeks to keep pace with Anthropic](https://www.channelnewsasia.com/business/openai-unveils-gpt-63-astra-it-seeks-keep-pace-anthropic-6711276)
- [MacRumors — OpenAI Launches GPT-6.3 Astra as New ChatGPT Flagship](https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/)
- [9to5Mac — OpenAI announces GPT-6.3 Astra: What's new](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/)
