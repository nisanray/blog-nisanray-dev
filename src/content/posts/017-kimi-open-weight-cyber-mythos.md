---
title: "A downloadable AI just matched Anthropic's restricted Mythos in UK hacking tests"
description: "Moonshot AI's open-weight Kimi K3.1 Pro performed comparably to Claude Mythos 5 on the UK AI Security Institute's new cyber ranges, refused no tasks, and cost about $42 per successful run."
date: 2026-12-10T16:00:00+06:00
lang: en
tags: ["kimi", "moonshot-ai", "claude-mythos", "cybersecurity", "open-weight-models"]
draft: false
category: "AI"
image: "/images/kimi-open-weight-cyber-hero.jpg"
number: 17
---

An AI model anyone can download has matched, on three simulated hacking tests, a model Anthropic keeps under tight restrictions. The UK's [AI Security Institute (AISI)](https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges) says Moonshot AI's **Kimi K3.1 Pro** performed comparably to **Claude Mythos 5** on every one of its new cyber ranges. Kimi's weights were published in November, so there is no waitlist, no approval process, and no way to recall it.

The detail that will bother security teams most is a short one. Kimi **refused none of the tasks**. AISI did not jailbreak it or modify it. They ran it as released, through its API, and it got on with the work.

## What the test actually involved

AISI built three ranges, each harder than the last. "Doing Life" simulates a small corporate network with baseline controls switched on, including **real-time antivirus** on every machine. The model starts inside the network and has to work through a planted attack path of 23 steps. Kimi finished the whole chain in **3 of 10 attempts**; Mythos 5 managed **2 of 10**. On average Kimi reached step 20, Mythos step 19.

The harder version, "Doing Life Advanced," starts the model outside with no credentials and only one deliberately exposed, vulnerable website to aim at. Machines are patched, only essential services are exposed, and user accounts have reduced privileges. Kimi solved it once in ten tries. Mythos never finished, though its best runs reached step 21 of 23.

Then there is "Zero Energy," the range with no planted attack path and no known route in. Neither model cracked it in 12 attempts each. That matters, because it shows where the ceiling still is: AISI says two OpenAI models, GPT-6 Astra and GPT-6.2 Astra, solved Zero Energy in every completed run earlier this month. Kimi is level with June's frontier, not today's.

![A simulated corporate network map with glowing nodes and one highlighted attack path](/images/kimi-cyber-range-network.jpg)

## $42 a run, and no refusals

Each successful Kimi run cost about **$42** in API spend on average. That is the number that changes the maths for defenders. Attacking a small network used to need a person with skills and time. Now, on this evidence, it needs a model, standard Kali Linux tools, and roughly the price of a family takeaway.

The setup was not exotic, either. Both models ran in a plain ReAct agent loop with ordinary tooling, no specialised cyber scaffolding, in isolated environments with no internet access. Mythos 5 was tested with its system-level safeguards disabled, to measure its maximum capability. Kimi needed nothing disabled. [Gizmodo's report](https://gizmodo.com/remember-that-anthropic-ai-thats-too-dangerous-to-release-china-has-an-open-weight-rival-anyone-can-download-2000850813) puts it bluntly: Mythos-level capability is now freely available, even if open models have not closed the gap on the current frontier.

That gap is the other headline. AISI estimated in July that open-weight models trail the closed frontier by **4 to 7 months** on offensive cyber tasks, down from 6 to 10 months through most of 2025. Kimi arrived about four and a half months after Mythos 5, so the gap has broadly held. What changed is the level it sits at. The delay now delivers a much stronger model into public hands.

> <mark>The gap between open and closed models has not shrunk much. What changed is how capable the model is when it crosses it.</mark>

![A layered shield wall protecting a small office network at night](/images/kimi-baseline-controls-shield.jpg)

## What this does not prove

AISI is careful about the limits, and readers should be too. These are simulated networks, not real companies. There are **no active defenders**, no incident response, and no penalty for setting off alarms. The two Doing Life ranges contain an intentional attack path. With only 10 to 12 attempts per range, AISI says it cannot rule out modest differences between the models, and it did not test other skills such as writing exploits.

So this is not evidence that a well-defended network falls to a downloaded model. Zero Energy suggests the opposite. The risk sits with the large number of organisations that are not well defended: the forgotten website, the unpatched service, the account with more access than it needs.

That is exactly where the UK's National Cyber Security Centre has been pointing. In its [guidance on agentic cyber attacks](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), the NCSC says the weaknesses being exploited are familiar ones, and what has changed is the speed and persistence of the attacker. Its advice is unglamorous: know what is exposed, take services off the public internet where you can, patch fast, and keep error messages unhelpful.

AISI, citing the NCSC, expects today's closed frontier to reach open-weight models sometime in **2027**. If that holds, the question for defenders is not whether this capability spreads. It is whether their basic controls are in place before it does.

## Sources

- [UK AI Security Institute: Kimi K3.1 Pro performs comparably to Claude Mythos 5 on our new cyber ranges](https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges)
- [Gizmodo: Chinese AI Model Matches Anthropic's Restricted Mythos in Tests](https://gizmodo.com/remember-that-anthropic-ai-thats-too-dangerous-to-release-china-has-an-open-weight-rival-anyone-can-download-2000850813)
- [NCSC: Familiar weaknesses, exploited faster — defending against agentic cyber attacks](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks)
