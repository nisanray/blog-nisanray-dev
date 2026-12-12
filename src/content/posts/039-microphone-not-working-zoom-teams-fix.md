---
title: "You're talking, the meeting hears silence? Your mic is probably fine"
description: "The microphone works in Windows settings but nobody hears you on Zoom or Teams. It's usually one of three switches — here's the order to check them in."
date: 2026-12-12T20:00:00+06:00
lang: en
tags: ["microphone", "zoom", "teams", "windows", "troubleshooting"]
draft: false
category: "Problem Solve"
image: "/images/mic-not-working-hero.jpg"
number: 39
---

You're mid-sentence in a meeting and someone types in the chat: "We can't hear you." You unmute. You tap the headset. You leave and rejoin. Still silence.

This complaint shows up in tech-help groups almost daily, and the pattern is nearly always the same: the microphone works fine somewhere — a voice recorder, the Windows test — but dies inside Zoom, Teams or Meet. That detail matters. A dead mic fails everywhere. A mic that fails in one app is being blocked or ignored somewhere between Windows and that app.

<mark>If the mic works in Windows but not in the meeting, don't buy a new headset — check three switches first.</mark>

## Why a working mic goes silent in one app

Your voice passes through **three separate gates**, and any one of them can shut.

First, Windows has to be listening to the right device. Plug in a headset, a webcam and a USB mic over a few months and Windows ends up with a list of inputs. It doesn't always pick the one you're speaking into — it may happily listen to a webcam across the room, or a virtual device some app installed.

Second, Windows privacy settings decide whether apps may use the mic at all. [Microsoft's own support page](https://support.microsoft.com/Windows/hardware/drivers/fix-microphone-problems) puts this first for a reason: after a Windows update, app access can be off, and desktop apps like Zoom and Teams sit behind their own separate toggle that most people never see.

Third, the meeting app keeps its own microphone choice, independent of Windows. [Zoom says so itself](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060836) — if your device doesn't appear or stays silent in Zoom, permission or selection inside the app is the likely cause. So you can fix Windows perfectly and still be silent, because Zoom is listening to a different mic.

![Checking microphone settings on a laptop](/images/mic-not-working-settings.jpg)

## The fix, in the order that works

**1. Test the mic in Windows first.** Go to **Settings > System > Sound**. Under **Input**, pick the microphone you actually use, open its properties with the arrow beside it, and run **Start test** under Microphone test, as [Microsoft describes](https://support.microsoft.com/Windows/hardware/drivers/fix-microphone-problems). Speak normally. If the recording plays back, Windows hears you — the problem is downstream, so skip to step 3. If it's silent, stay here: raise the **Input volume**, check the mute button on the headset cable or earcup, and make sure a laptop mic-mute key (often **F4**) isn't lit.

**2. Make the right mic the default.** Still in Sound settings, confirm your headset — not Stereo Mix, not a virtual device — is the chosen input. Windows and apps that follow the system default will now land on the right device.

**3. Open the privacy gates.** Go to **Settings > Privacy & security > Microphone** and turn on all three: **Microphone access**, **Let apps access your microphone**, and — the one people miss — **Let desktop apps access your microphone**. [Microsoft notes](https://support.microsoft.com/Windows/hardware/drivers/fix-microphone-problems) desktop apps won't appear in the per-app list, so this single toggle is the only switch Zoom and Teams answer to. On Windows 10 the same options live under **Settings > Privacy > Microphone**.

**4. Pick the same mic inside the app.** In Zoom, open **Settings > Audio**, choose your microphone from the dropdown and click **Test microphone** — [Zoom's guide](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060836) has you watch the input bar move and hear the playback. In Teams it's **Settings > Devices > Microphone**, then make a test call. In Google Meet in a browser, click the lock icon in the address bar and make sure the microphone is set to **Allow** for that site, then reload.

**5. Close whatever else is holding the mic.** Only one app can grab some microphones at a time. A recording app, a second meeting window or a voice-chat client left running in the background can leave your meeting app with silence. Close them, then rejoin.

![Back in the meeting, microphone working again](/images/mic-not-working-fixed.jpg)

## If that still fails

Run Windows' own troubleshooter before touching drivers: **Settings > System > Sound**, scroll to **Advanced**, and choose **Input devices** under "Troubleshoot common sound problems." It restarts the audio services and flags permission blocks automatically.

Still nothing, and Windows doesn't even list the mic? That's when drivers enter the picture. [Microsoft's advice](https://support.microsoft.com/Windows/hardware/drivers/fix-microphone-problems) is to reinstall the audio driver from **Device Manager** under "Sound, video and game controllers."

> Warning: uninstalling the audio driver kills sound on that device until Windows reinstalls it. Save your work, do it when no meeting is imminent, and restart straight after.

One more suspect: Bluetooth headsets. When their mic switches on, many drop to a low-quality hands-free profile, and some apps handle that switch badly. If a Bluetooth headset keeps failing while the laptop's built-in mic works, use the built-in mic for meetings or plug in a wired headset — it's a profile limitation, not a fault a settings change can cure.

## Avoid the repeat

Before any meeting that matters, spend **30 seconds** in the app's audio settings and run its mic test. Zoom even offers "Test speaker and microphone" on the join screen. And after a big Windows update, glance at that desktop-apps toggle once — updates are when it most often flips. The mic was never broken. One of the three gates was just shut.

## Sources

- [Microsoft Support — Fix microphone problems](https://support.microsoft.com/Windows/hardware/drivers/fix-microphone-problems)
- [Zoom Support — Troubleshooting speaker or microphone issues in the desktop app](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060836)
- [PCWorld — No sound in video calls? How to fix audio problems under Windows](https://www.pcworld.com/article/2970008/no-sound-in-the-video-conference-how-to-fix-audio-problems-under-windows.html)
