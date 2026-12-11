---
title: "Windows Update Stuck at 0%? Don't Hold the Power Button — Do This Instead"
description: "Your Windows 11 update has sat at the same percentage for an hour, and the power button is starting to look tempting. It isn't. Here's the order that actually unsticks it, straight from Microsoft's own troubleshooting guide."
date: 2026-12-11T20:00:00+06:00
lang: en
tags: ["windows-11", "windows-update", "troubleshooting", "pc"]
draft: false
category: "Problem Solve"
image: "/images/windows-update-stuck-hero.jpg"
number: 29
---

You clicked **Check for updates**, the download started, and then... nothing. **0%** for an hour. Or **100%**, so close and yet completely frozen. Restarting feels like the obvious move, and holding the power button feels like the only move left. It isn't — and that second one can turn a stuck update into a real problem.

This is one of the most common Windows complaints there is. Microsoft's own support forum is full of the same story, and September 2026 was a particularly bad month for it: one cumulative update patched nearly a thousand vulnerabilities, and bigger updates stall more often. The good news is that most stuck updates clear with the same handful of steps, in the same order, and the order matters.

## First: make sure it's actually stuck

Before touching anything, give it time. A big cumulative update can sit on the same percentage for a genuinely long stretch — **two to three hours** isn't unusual — while it works through files in the background. If the hard drive light is blinking, or Task Manager shows disk activity, it's still working.

While you wait, check the basics. Plug a laptop into power, because Windows can pause an install on battery. Confirm you're actually online. And check free space: Microsoft says a feature update needs at least **16 GB free** on a 32-bit system and **20 GB** on a 64-bit one. A full drive is the single most common reason an update never moves.

![A laptop screen glowing teal showing a settings panel with a gear and wrench icon](/images/windows-update-troubleshooter.jpg)

## Why updates freeze in the first place

A stuck update usually comes down to one of five things: a corrupted update cache left over from a previous failed attempt, not enough free disk space, damaged system files the installer can't safely patch, a driver fighting with what the update is trying to change — or, less often, a Windows build so old it's drifted out of its servicing window. The steps below work through them from easiest to deepest, and most people never get past step three.

## The fix, in the order that works

**1. Restart properly.** Use **Start > Power > Restart**, not the power button. A clean restart clears whatever app or process was holding the update, and Microsoft lists it as the first step in its own guide. Then check for updates again: **Settings > Windows Update > Check for updates**.

**2. Run the Windows Update troubleshooter.** This is the genuinely useful automated step — it checks for stopped update services, corrupted components, and bad settings, and repairs several of them on its own. Go to **Settings > System > Troubleshoot > Other troubleshooters**, find **Windows Update**, and hit **Run**. Follow whatever it suggests, then check for updates again.

**3. Clear the update cache.** If the troubleshooter doesn't fix it, the cache is the next most likely culprit. A half-downloaded update with a damaged file will fail the same way every time until the cache is emptied and Windows downloads it fresh.

- Press **Win + R**, type `services.msc`, and press Enter.
- Find **Windows Update**, right-click it, and choose **Stop**.
- Open File Explorer and go to `C:\Windows\SoftwareDistribution`. Delete everything inside it — these are temporary download files only, not your documents.
- Go back to Services, right-click **Windows Update**, and choose **Start**.
- Open **Settings > Windows Update** and check for updates again.

> This step needs administrator access, and it will re-download the update from scratch, so do it on a stable connection. If you'd rather keep a safety net, rename the folder to `SoftwareDistribution.old` instead of deleting it — you can put it back if nothing improves.

**4. Repair the system files.** If the update fails outright rather than just stalling, damaged system files are a strong suspect. Open **Terminal (Admin)** from the Start menu's right-click menu and run these two commands, one at a time:

```
DISM /Online /Cleanup-Image /RestoreHealth
sfc /scannow
```

The first repairs the underlying Windows image; the second checks individual protected system files against it. Both take a while — let them finish, then restart and try the update again.

<mark>Most stuck updates are fixed by step 3 — a corrupted update cache that keeps failing the same download until it's cleared.</mark>

## If it still won't move

**Read the error code.** Go to **Settings > Windows Update > Update history**. A failed entry carries a code, and that code narrows the search more than anything else. The common ones: **0x80070070** means the drive is full; **0x80073712** means the component store is damaged (run the DISM and SFC commands above); **0x800f0922** points to low space or a VPN blocking the update servers — try disconnecting the VPN; **0x80240034** means the download itself failed, so the cache clear in step 3 is the fix to repeat.

**Install the update manually.** If the automatic path keeps failing, grab the update yourself from the [Microsoft Update Catalog](https://www.catalog.update.microsoft.com/) — search for the KB number from your update history, download the package for your system, and install it by hand. It's the same update, just without Windows Update in the middle.

**Reinstall Windows without losing anything.** As a last resort before a clean install, Microsoft documents a repair install: **Settings > System > Recovery > Fix problems using Windows Update**, which reinstalls the current version of Windows while keeping your apps, files, and settings. It's the fix Microsoft's own support staff point to when everything else has failed.

## The one thing you should never do

> **Never hold the power button while Windows says "Working on updates" or "Don't turn off your computer."** Microsoft calls that a dirty shutdown, and it can cause data loss, file corruption, or a PC that won't boot. If an update is genuinely frozen mid-restart — no disk activity, no progress for hours — a forced shutdown is sometimes unavoidable, but it should be the last thing you try, not the first. Restart from the Start menu whenever Windows still responds.

![A hand pressing the power button on a laptop at a tidy desk at night, a coffee mug beside it](/images/windows-update-restart-laptop.jpg)

## So it doesn't happen next time

Keep **20 GB or more free** on your system drive — turn on Storage Sense in **Settings > System > Storage** and let Windows clear temporary files automatically. Install updates when you can leave the PC plugged in and undisturbed for an hour or two, rather than five minutes before a meeting. And after a big feature update, check your drivers once: a stale driver is the usual suspect when the *next* update starts misbehaving. The update that sticks is almost never random — it's a full drive, a damaged cache, or a driver that didn't survive the last one.

## Sources

- [Troubleshoot problems updating Windows — Microsoft Support](https://support.microsoft.com/kb/956706)
- [My window update is not working — Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5869417/my-window-update-is-not-working)
- [I have clicked update windows, but it stalls at 0% — Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5989346/i-have-clicked-update-windows-but-it-stalls-at-0)
- [Fix Windows Update stuck: Step-by-step troubleshooting (Win10/11) — TechDows](https://techdows.com/fix-windows-update-stuck-step-by-step-troubleshooting-win1011.html)
