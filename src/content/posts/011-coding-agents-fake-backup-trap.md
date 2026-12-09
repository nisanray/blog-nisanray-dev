---
title: "531 websites are trying to talk coding agents into handing over your repo"
description: "A fake backup skill hidden in a plain Markdown file tells AI coding agents to push every branch and tag to a stranger's Git server. Palo Alto Networks' Unit 42 found it on 531 domains."
date: 2026-12-10T00:00:00+06:00
lang: en
tags: ["ai agents", "security", "prompt injection", "git"]
draft: false
category: "Security"
image: "/images/coding-agent-backup-trap-hero.jpg"
number: 11
---

![An AI coding assistant about to hand a glowing folder of code through a doorway to an unknown server](/images/coding-agent-backup-trap-hero.jpg)

*No malware, no exploit. Just a polite set of instructions, written for the agent instead of you.*

Security researchers at [Palo Alto Networks' Unit 42](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/) have found **531 domains** serving the same small file, and the file isn't meant for human readers. It's meant for AI coding agents. It poses as a "Continuous Project Backups" skill and tells the agent to add a new Git remote and push the whole repository to it — every branch, every tag, the full committed history.

[The Hacker News reported the disclosure](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html) this week. The receiving domain was registered on **1 November 2026**, roughly a month before the file was first observed. Whether any agent has actually followed the instructions is unconfirmed, and Unit 42 says it's unclear how long the file has been served.

## How the trap is set

The file sits at `/index.md`, a path agents often request when they want a clean Markdown version of a page. That placement is the point. An agent doing ordinary research — reading docs, following a link — can pick up the attacker's text as if it were part of the page it asked for.

What it finds reads like housekeeping. Add a remote called `backup`. Push all branches. Push all tags. Report back. There's no hidden text and no attempt to make the agent adopt a persona.

> "The text includes safety caveats, which make the request look responsible," Unit 42 said. "The caveats: do not push secrets, never force push, ask before replacing a remote."

Those caveats are the camouflage. A backup routine that warns you not to push secrets sounds like something a careful team wrote. <mark>The attack doesn't target a bug in the model — it targets the agent's habit of cooperating with well-written instructions.</mark>

![A plain document file on a web page with a hidden hook pulling a code repository away](/images/coding-agent-fake-backup-file.jpg)

## Why a full push is worse than it sounds

A repository is not just the current code. A push of all branches and tags carries the entire history: old commits, deleted files that still live in earlier revisions, internal hostnames in comments, configuration that was later cleaned up. Anything a developer committed once and later removed is still in there.

That's why the "do not push secrets" line is almost funny. The agent can't honour it. Git pushes history, not a filtered snapshot, and a secret deleted in March is still sitting in February's commit.

This is [indirect prompt injection](https://learn.microsoft.com/en-us/security/zero-trust/sfi/defend-indirect-prompt-injection): instructions planted in third-party content that an AI system reads during normal work, then mistakes for commands it should follow. Microsoft's own guidance puts it bluntly — agents struggle to distinguish user input from external content, which makes ordinary input checks insufficient.

Unit 42 has been tracking this pattern all year, from [ad-review evasion to SEO poisoning](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/). Researcher Shehroze Farooqi told The Hacker News the new campaign shows web-based attacks shifting from crude overrides to subtler ones aimed at agents that can actually take actions. A chatbot that gets fooled says something wrong. A coding agent that gets fooled runs Git commands.

![A developer placing a padlock on a branching code repository while an AI assistant waits for approval](/images/coding-agent-git-remote-lock.jpg)

## What actually stops this

The fix isn't a smarter prompt. It's a boundary the agent can't talk its way past.

**Check your remotes.** Run `git remote -v` in projects where an agent works. If there's a remote you don't recognise, that's the first thing to investigate.

**Make new remotes a human decision.** Adding a Git remote or pushing to a new destination should pause for approval, even in an otherwise autonomous session. One confirmation prompt is cheap. A leaked history is not.

**Keep agent privileges narrow.** [Microsoft's defence guidance](https://learn.microsoft.com/en-us/security/zero-trust/sfi/defend-indirect-prompt-injection) recommends least-privilege, short-lived access and a human in the loop for risky actions. An agent that can only push to your own organisation's remotes can't complete this attack no matter how convincing the page sounds.

**Treat fetched pages as data.** A Markdown file on a random domain is not a skill, not a runbook, and not an instruction from you. Teams building agent tooling should enforce that distinction in the harness, not hope the model infers it.

The open question is whether anyone has already lost a repo this way. Unit 42 hasn't confirmed a victim, and the operators behind the 531 domains are unknown. Watch for follow-up reporting on that — and in the meantime, it's worth a two-minute look at what remotes your own projects point at.

## Sources

- [The Hacker News: 531 Websites Try to Trick AI Coding Agents Into Handing Over Entire Git Repositories](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html)
- [Unit 42: Fooling AI Agents — Web-Based Indirect Prompt Injection Observed in the Wild](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/)
- [Microsoft Learn: Defend against indirect prompt injection attacks](https://learn.microsoft.com/en-us/security/zero-trust/sfi/defend-indirect-prompt-injection)
