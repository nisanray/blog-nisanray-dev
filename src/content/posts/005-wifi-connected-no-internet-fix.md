---
title: "Wi-Fi says connected, but nothing loads? Start here"
description: "Full Wi-Fi bars and no internet is a common complaint in tech-help groups. The fix depends on one quick check first: is it just your phone, or every device in the house?"
date: 2026-12-09T12:00:00+06:00
lang: en
tags: ["wifi", "android", "iphone", "router", "troubleshooting"]
draft: false
category: "Problem Solve"
image: "/images/wifi-no-internet-hero.jpg"
number: 5
---

![A phone showing a glowing Wi-Fi symbol with a small warning mark, a home router behind it in midnight teal light](/images/wifi-no-internet-hero.jpg)

*Full bars, no internet. The icon is only telling you half the story.*

It is one of the most repeated complaints in public tech-help groups: the phone shows full Wi-Fi bars, the network name says "connected," and yet no page will load. Messages sit unsent. Videos spin. People restart the phone, restart the router, sometimes both twice, and still get nowhere.

The confusion makes sense. "Connected" only means your phone reached the router. It says nothing about whether the router can reach the internet, or whether your phone got a usable address and DNS settings from it. The break can sit in either place, and the right fix is different for each. That is why random restarting so often fails — it treats both problems the same way.

## The one check that saves time

Before changing any setting, try loading a page on another device on the same Wi-Fi — a laptop, a TV, someone else's phone.

- **Every device is offline:** the problem is the router, the modem, or your internet provider. Skip the phone settings entirely.
- **Only your phone is offline:** the network is fine. The fault is in your phone's saved connection or settings.

Google's own Wi-Fi troubleshooting guide starts with exactly this split, and it is the step most people skip.

![Router restart often clears the fault](/images/wifi-router-fix.jpg)

## If every device is offline

Restart the network gear properly, once, in order:

1. Unplug the router and the modem (if they are separate boxes) from power. Wait until the lights go out.
2. Wait 30 seconds. This is the part people rush.
3. Plug the modem back in first and let its lights settle. Then plug in the router.
4. Give it a couple of minutes, reconnect, and open a web page to test.

If that changes nothing, check the cable from the wall to the modem and the one between modem and router. A loose cable produces exactly this symptom. Still dead? It is likely an outage or a line problem on the provider's side, and no setting on your phone will fix it. Check the provider's status page using mobile data, or call them.

One warning: do not press the router's factory-reset button as a first resort. That wipes your Wi-Fi name, password, and any settings your provider configured, and getting them back can mean a long support call.

## If only your phone is offline

Work through these in order, testing after each one. Stop as soon as pages load.

1. **Toggle the radios.** Turn Wi-Fi off and on again. Then turn Airplane mode on, wait 10 seconds, and turn it off. This forces the phone to reconnect from scratch.
2. **Restart the phone.** Boring, but it clears stuck network services you cannot see.
3. **Forget the network and rejoin.** This is the step that fixes most stubborn cases. On Android, go to Settings → Network & internet → Internet, tap the network, and choose Forget. On Samsung phones it is Settings → Connections → Wi-Fi, then the gear icon next to the network. On iPhone, Settings → Wi-Fi, tap the "i" next to the network, then Forget This Network. Reconnect and enter the password again. Your phone asks the router for a fresh address instead of clinging to a stale one.
4. **Check for a sign-in page.** On cafe, hotel, or campus Wi-Fi, the network often wants you to accept terms in a browser before anything works. Open a browser and try loading a plain web page; the sign-in screen usually appears then.
5. **Turn off the VPN, if you use one.** A VPN that failed to connect can block all traffic while Wi-Fi still looks healthy. Switch it off and test. If pages load, the VPN app or its server was the problem, not your Wi-Fi.

## If that still fails

Two settings are worth a look before anything drastic. If you set a custom Private DNS on Android, put it back to Automatic — a DNS server the network cannot reach makes every site look dead. And make sure the phone's date and time are set automatically; a wrong clock breaks secure connections in ways that look exactly like "no internet."

The last resort is resetting network settings. **Warning first:** this deletes every saved Wi-Fi password and Bluetooth pairing on the phone, so only do it if you know the passwords you will need to re-enter. On Android it sits under Settings → System → Reset options. On iPhone, Settings → General → Transfer or Reset → Reset → Reset Network Settings. If the phone still cannot get online on several different Wi-Fi networks after that, the fault is probably in the phone itself, and a repair shop or the manufacturer is the next stop.

## Avoiding it next time

Most repeats come from the router, not the phone. Keep the router somewhere open rather than inside a cabinet, let it install its firmware updates, and if it needs restarting every few days to stay online, it is telling you something — an ageing router that drops its internet connection is usually on its way out. On the phone side, avoid piling on "Wi-Fi booster" and cleaner apps; they cannot change how Android or iOS handle connections, and some of them cause the very problem they claim to fix.

Next time the bars are full and nothing loads, resist the urge to restart everything at once. One check — your phone only, or everything — points you at the half that is actually broken.

## Sources

- [Google Android Help: Fix internet connection problems on Android devices](https://support.google.com/android/answer/2651367?hl=en-GB)
- [Google Pixel Help: How to fix Wi-Fi connection problems](https://support.google.com/fi/answer/6183600)
