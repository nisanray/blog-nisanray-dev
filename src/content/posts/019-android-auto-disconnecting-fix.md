---
title: "Wireless Android Auto keeps dropping mid-drive? Your phone is putting it to sleep"
description: "Maps vanishes, music cuts out, then it reconnects like nothing happened. In most threads the car is fine — battery optimization is throttling Android Auto in the background. Set it to Unrestricted first."
date: 2026-12-10T20:00:00+06:00
lang: en
tags: ["android-auto", "android", "car", "battery", "troubleshooting"]
draft: false
category: "Problem Solve"
image: "/images/android-auto-disconnect-hero.jpg"
number: 19
---

*It connects in seconds, works for fifteen minutes, then the car screen falls back to its own menu. A minute later Android Auto is back, as if nothing happened.*

That pattern shows up again and again in public tech-help threads and comment sections. People blame the head unit, buy a new cable, reset the car, clear caches. Sometimes that helps for a day. The fix that keeps coming back as the one that actually stuck is much duller: a battery setting on the phone.

## Why it drops for no obvious reason

Wireless [Android Auto](https://www.xda-developers.com/changing-this-one-setting-solved-all-of-my-android-auto-disconnection-issues/) is really two connections. Bluetooth introduces the phone to the car, then the maps, audio and calls ride on a direct **Wi-Fi link** between them. Break either one and the whole session ends.

The phone is doing the real work the whole time, even with its screen off. That is exactly the state where Android's battery management gets aggressive. If the system decides Android Auto is using too much power in the background, it can throttle or suspend it to save battery. From the driver's seat that looks like a random disconnect. <mark>The car did not lose the phone — the phone stopped answering.</mark>

That also explains the timing. Sometimes it survives a two-hour drive, sometimes it dies before you leave your street. Battery rules do not run on a schedule you can see.

![A phone resting in the car while battery saving puts its background apps to sleep](/images/android-auto-battery-sleep.jpg)

## The fix that works, step by step

**1. Set Android Auto to Unrestricted battery use.** Open **Settings > Apps > Android Auto > App battery usage** (on some phones it just says **Battery**) and choose **Unrestricted**. [XDA tested this change](https://www.xda-developers.com/changing-this-one-setting-solved-all-of-my-android-auto-disconnection-issues/) and called it the root cause of sporadic drops, and drivers in [Google's Android Auto Community](https://support.google.com/androidauto/thread/162244750/android-auto-sluggish-on-galaxy-s22?hl=en) report the same result after switching from Optimized to Unrestricted. It takes under a minute. Do this before you buy anything.

**2. On a Samsung, take it off the sleeping list too.** Go to **Settings > Battery > Background usage limits > Never auto sleeping apps** and add **Android Auto**. Samsung's extra layer of power management is a frequent suspect in these threads, and [a second XDA test](https://www.xda-developers.com/disabled-these-android-features-my-wireless-android-auto-became-as-reliable-as-wired-connection/) found this one of the more important changes for a stable wireless connection. While you are there, make sure Android Auto is not sitting in Sleeping or Deep sleeping apps.

**3. Turn off Battery Saver / Power saving while driving.** It limits exactly the background activity and network use Android Auto depends on. If your phone is plugged in or on a wireless charger anyway, you lose little by leaving it off for the drive.

**4. Stop the phone chasing other networks.** Wireless Android Auto needs that direct Wi-Fi link left alone. On a Samsung, open **Settings > Connections > Wi-Fi > Intelligent Wi-Fi** and turn off **Switch to better Wi-Fi networks**. On a Pixel, [Google's own help page](https://support.google.com/pixelphone/answer/2819583?sjid=10525894173560296093-EU#adaptive_connectivity) shows how to turn off **Adaptive connectivity** under **Settings > Network & internet** — worth trying if drops happen in the same places on your route, where the phone keeps rethinking its connection. Also switch off your **mobile hotspot** before driving; the phone should not be sharing Wi-Fi and holding the car link at the same time.

> Verdict: change the battery setting first. It is free, reversible, and it is the fix people in these threads keep confirming.

![Plugging the phone in with a cable to test whether the wireless link is the problem](/images/android-auto-wired-test.jpg)

## If that fails

Plug in with a good USB cable for one drive. If wired Android Auto is rock-solid and wireless still drops, the fault is in the wireless link, not the apps. Then forget the car on the phone and forget the phone in the car, restart both, and pair again from scratch — stale pairing data causes its own loop of connect, drop, reconnect.

Update Android Auto and your phone's system software before going further, and pause any **VPN** for a test drive. A VPN adds another network layer, and several drivers found their drops stopped the moment it was off.

> Warning: do not jump to resetting network settings or factory-resetting the head unit. A network reset wipes your saved Wi-Fi networks and Bluetooth pairings, and a head-unit reset wipes the car's settings. Both are last resorts, after the steps above, not first moves. And whatever you test, set it up while parked — not at a red light.

## Avoid it next time

After a system update, check the battery setting again. More than a few drivers found it had quietly flipped back to **Optimized**, and the drops returned with it. Keep Android Auto on the never-sleeping list, leave power saving off on drives, and treat a sudden return of disconnects as a settings check, not a reason to replace the stereo.

## Sources

- [XDA: Changing this one simple setting solved all of my Android Auto disconnection issues](https://www.xda-developers.com/changing-this-one-setting-solved-all-of-my-android-auto-disconnection-issues/)
- [XDA: I disabled these Android features, and my wireless Android Auto became as reliable as a wired connection](https://www.xda-developers.com/disabled-these-android-features-my-wireless-android-auto-became-as-reliable-as-wired-connection/)
- [Google Pixel Phone Help: Adaptive connectivity](https://support.google.com/pixelphone/answer/2819583?sjid=10525894173560296093-EU#adaptive_connectivity)
- [Android Auto Community: battery policy set to Unrestricted](https://support.google.com/androidauto/thread/162244750/android-auto-sluggish-on-galaxy-s22?hl=en)
