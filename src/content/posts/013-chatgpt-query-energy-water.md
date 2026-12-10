---
title: "A typical ChatGPT query uses 0.33 watt-hours, OpenAI says. The average is nearly nine times that"
description: "OpenAI published its first detailed per-query energy and water figures on 9 December, based on real ChatGPT and Codex traffic from July 2026. The median looks tiny. The average tells a different story."
date: 2026-12-10T08:00:00+06:00
lang: en
tags: ["openai", "chatgpt", "data centers", "energy", "water"]
draft: false
category: "AI"
image: "/images/chatgpt-query-energy-hero.jpg"
number: 13
---

![A glowing chat bubble above rows of data-center servers, with a small bolt of electricity and a water droplet beside it](/images/chatgpt-query-energy-hero.jpg)

*Fifteen seconds of television, or a little over two minutes. Which one you quote depends on which average you pick.*

[OpenAI published its own numbers](https://openai.com/index/how-much-water-and-electricity-does-ai-use) on **9 December** for what a ChatGPT or Codex query actually costs in electricity and water, and the headline figure is small: a median query used **0.33 watt-hours**, about what a TV uses in 15 seconds, and **0.002 milliliters** of water at the data center — a drop the company compares to a sesame seed.

Then comes the other number. The average query used **2.9 watt-hours**, nearly nine times the median, and 0.97 milliliters of water on site. Both figures come from the same study, built on real requests and data-center records from **July 2026**. The gap between them is the story.

## Why the median and the average are so far apart

Most queries are cheap. A recipe question, a quick rewrite, a short answer. A small share are not: long coding sessions in Codex, multi-step jobs with web searches, images and audio all bundled into what OpenAI counts as one query. Those heavy jobs pull the average up so far that it sits above even the 90th percentile, which was **2.7 watt-hours**.

OpenAI is explicit about this, to its credit. It reports the median, the average and the 90th percentile side by side, and warns that the medians are separate measures that shouldn't be added together. [Interesting Engineering's coverage](https://interestingengineering.com/ai-robotics/openai-chatgpt-energy-data-center-water-consumption) makes the same point: a single "typical prompt" figure hides how uneven the workload really is.

> "The amount of water and power it takes to answer a ChatGPT or Codex query depends on the query," OpenAI said.

That sounds obvious. It also undercuts years of back-and-forth in which one side quoted a bottle of water per email and the other quoted five drops per prompt. <mark>Both kinds of number can be honest and still mislead, because they measure different queries in different places with different boundaries.</mark>

![Closed-loop cooling pipes carrying glowing water around server racks in a dark data center](/images/chatgpt-query-cooling-water.jpg)

## The water number depends on where you draw the line

Water is where the accounting gets slippery. At the data center itself, the median query consumed almost nothing, partly because some sites in the study use closed-loop cooling that recirculates the same water, while others cool by evaporation and consume more. The mix produces that tiny median and a much larger average.

Count the water used by power plants to generate the electricity, and the picture changes again. For U.S. sites, that indirect figure was **0.91 milliliters** at the median and **11 milliliters** on average — a little over two teaspoons. Emissions followed the same pattern: **0.15 grams** of CO₂ equivalent at the median, **1.5 grams** on average.

For comparison, [Google put its median Gemini text prompt at 0.24 watt-hours and 0.26 milliliters of water](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference) in its own methodology paper. The electricity figures are in the same ballpark. The water figures are not directly comparable, because the two companies draw their boundaries differently — which is exactly the problem OpenAI says it is trying to fix by reporting direct and indirect water separately.

![Power lines feeding a glowing data center at night, with a river reflecting the light](/images/chatgpt-query-power-grid.jpg)

## What the study leaves out

Read the fine print before quoting the sesame seed. The data covers just over **a quarter of OpenAI's inference capacity**. Grid water and emissions are U.S.-only. It is one month, July 2026, and models and chips keep changing.

The headline numbers also exclude training. For one recent flagship model, OpenAI says pretraining works out to about **2.43 watt-hours per query** so far — several times the median query itself, though that figure falls as the model serves more traffic. API traffic, building data centers and manufacturing chips are outside the count too. And the study says nothing about what any single data center does to its local grid or water supply, which is the question people living near one actually ask.

There is genuine progress in here as well. From March to July, average electricity per query fell **27%** and average on-site water fell **49%**, even as queries used more tokens, mostly through software improvements, the company says. Total use can still grow if far more people ask far more questions. Efficiency per query and total footprint are different arguments, and only one of them is settled by this report.

What to watch next is whether other labs publish numbers measured the same way — median, average and 90th percentile, direct and indirect water split out. Until then, every per-prompt claim, including this one, comes with an asterisk shaped like its methodology.

## Sources

- [OpenAI: How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use)
- [Interesting Engineering: OpenAI addresses data center concerns, reveals 0.002 mL water use](https://interestingengineering.com/ai-robotics/openai-chatgpt-energy-data-center-water-consumption)
- [Google Cloud: Measuring the environmental impact of AI inference](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)
