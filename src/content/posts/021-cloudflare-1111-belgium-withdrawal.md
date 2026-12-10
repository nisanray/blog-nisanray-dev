---
title: "Cloudflare will switch off 1.1.1.1 in Belgium rather than block pirate sites"
description: "From 2 January 2027, Cloudflare's public DNS resolver will stop answering requests from Belgian IP addresses. A Brussels court order, and €100,000 a day in penalties, left the company saying it had no other option."
date: 2026-12-11T00:00:00+06:00
lang: en
tags: ["cloudflare", "dns", "1.1.1.1", "belgium", "piracy", "internet"]
draft: false
category: "Internet"
image: "/images/cloudflare-1111-belgium-hero.jpg"
number: 21
---

[Cloudflare](https://blog.cloudflare.com/1111-withdrawal-from-belgium/) will stop offering its public DNS resolver **1.1.1.1** in Belgium on **2 January 2027**. From that day, requests from IP addresses geolocated to Belgium will get a DNS error instead of an answer. For anyone still relying on the resolver, websites and apps will simply fail to load, most likely with nothing on screen to explain why.

The company announced the withdrawal on **10 December**. It is not a technical failure. Cloudflare says a Brussels court order left it choosing between blocking allegedly infringing sites through 1.1.1.1 and leaving the country, and it picked leaving.

## A court order aimed at the resolver itself

The French-speaking Commercial Court of Brussels, acting at the request of sports rightsholders **DAZN** and **The 12th Player**, directed Cloudflare, Google and Cisco to block access to allegedly infringing websites through each company's public DNS resolver. The penalty for not complying is **€100,000 per day**. [TorrentFreak reports](https://torrentfreak.com/cloudflare-will-pull-1-1-1-1-from-belgium-rather-than-block-pirate-sites/) the penalties are capped at **€20 million per company** and, since an August ruling, count only on days when DAZN matches are broadcast live.

This started in **March 2025**, when the court issued an order without Cloudflare in the room. The company says it was notified weeks later, in April, and has spent more than a year challenging the mandate. It also asked the rightsholders to suspend the penalties while the case is argued. That worked for a while. It no longer does: the fines are set to start accruing in January, before Cloudflare's appeal can be heard.

<mark>Cloudflare's position is blunt: blocking sites through 1.1.1.1 would mean rebuilding an unfiltered resolver to apply country-specific block lists, and it would rather withdraw the service than do that.</mark>

> "Removing 1.1.1.1 from Belgium is our only viable option for avoiding substantial court-ordered penalties." — Cloudflare

![A router and laptop losing their connection mid-air](/images/cloudflare-1111-dns-error.jpg)

## Why a DNS block is a bigger deal than it sounds

A DNS resolver does one job: it turns a domain name into the IP address a device actually connects to. Public resolvers like 1.1.1.1 are popular because they are fast, free, and built not to track who is asking. That last part is now the problem. Because 1.1.1.1 is designed not to know its users, Cloudflare says it has **no way to warn them directly** that the service is about to stop working for them.

What the company can see is which networks send it queries. By that measure, 1.1.1.1 in Belgium is not a hobbyist setting. Cloudflare says it is used by home users on every major Belgian internet provider, and on the networks of government bodies, hospitals, universities, rail and energy operators, banks and EU institutions.

There is a second group at risk, and it is harder to fix. Some routers, thermostats and sensors ship with a public resolver hardcoded, and the owner may have no way to change it. Cloudflare points to what happened when Quad9 pulled out of France: devices simply stopped resolving domain names, and it was not obvious why. If the manufacturer never ships an update, some of that hardware may not work again until it is replaced.

![Smart devices on a wall with their signal rings fading](/images/cloudflare-1111-hardcoded-devices.jpg)

## What affected users should do before 2 January

Cloudflare has contacted the **Centre for Cybersecurity Belgium (CCB)** to help spread the word, and it tells anyone in Belgium whose queries go through 1.1.1.1 to switch resolvers now rather than wait. Two of its own services are not affected: **WARP** and **Zero Trust** are separate from the public resolver and will keep working.

The shutdown runs on IP geolocation, which is not exact. Cloudflare warns that users in northern France or the southern Netherlands whose addresses are mistakenly located in Belgium could see interruptions too.

Belgium is not the first fight of this kind, and the outcomes have not all gone one way. Cloudflare says a German court rejected efforts to require DNS blocking, a Portuguese court dismissed a request on procedural grounds, and in France it satisfied an order through means other than 1.1.1.1. The Belgian order is different because it targets the resolvers themselves, and the court found blocking technically possible for alternative resolvers.

Cloudflare has appealed, so this may not be the final word. But the company is clear that it does not expect to avoid at least a temporary withdrawal. [Cybernews](https://cybernews.com/privacy/cloudflare-removes-1111-dns-resolver-from-belgium/) puts the practical point plainly: anyone in Belgium still pointing at 1.1.1.1 on 2 January should expect the internet to stop loading, even though their connection itself is fine. The thing to watch now is whether Google and Cisco follow Cloudflare out, or find a way to stay.

## Sources

- [Cloudflare: Cloudflare's forced withdrawal of 1.1.1.1 from Belgium](https://blog.cloudflare.com/1111-withdrawal-from-belgium/)
- [TorrentFreak: Cloudflare Will Pull 1.1.1.1 From Belgium Rather Than Block Pirate Sites](https://torrentfreak.com/cloudflare-will-pull-1-1-1-1-from-belgium-rather-than-block-pirate-sites/)
- [Cybernews: Cloudflare 1.1.1.1 exits Belgium over DNS blocking order](https://cybernews.com/privacy/cloudflare-removes-1111-dns-resolver-from-belgium/)
