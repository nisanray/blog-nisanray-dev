---
title: "Printer's On, Paper's Loaded — So Why Does Windows Say 'Offline'?"
description: "The printer is awake, the Wi-Fi light is on, and Windows still calls it offline. That message rarely means a dead printer. Here's the order of checks that actually brings it back."
date: 2026-12-12T12:00:00+06:00
lang: en
tags: ["printer", "windows", "wifi", "troubleshooting"]
draft: false
category: "Problem Solve"
image: "/images/printer-offline-hero.jpg"
number: 35
---

You hit Print. Nothing moves. Windows calmly reports the printer is **offline** — while the printer sits two metres away, powered on, paper loaded, Wi-Fi light glowing.

It's one of the most posted complaints in tech-help groups and forums, including [Microsoft's own Q&A community](https://learn.microsoft.com/en-us/answers/questions/6057745/printer-stating-it-is-offline), where the same story repeats: it worked yesterday, nothing changed, now every job just piles up. The replies tend to split into two camps — reinstall everything, or buy a new printer. Both are usually overkill.

## What "offline" actually means

Offline is not a diagnosis. It's Windows saying: *I tried to reach the printer where I last saw it, and nobody answered.*

That can happen for boring reasons. The router handed the printer a new network address after a power cut, so your PC keeps knocking on the old one. The print queue got paused, or a stuck job is blocking everything behind it. The laptop quietly joined the guest Wi-Fi, which is walled off from the main network on purpose. Or the printer fell asleep and never properly woke up on the network.

[Microsoft's support page for exactly this problem](https://support.microsoft.com/en-au/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows) puts it plainly: the printer can appear offline even though it's powered on and connected. Their fix list and the fixes people report working in forum threads line up well — the trick is doing them in the right order and stopping as soon as a test page prints.

<mark>Don't reinstall drivers first. Restart, check the network, and clear the queue — that order fixes most offline printers in minutes.</mark>

![A stuck print queue on a laptop, with documents waiting behind one failed job](/images/printer-offline-queue.jpg)

## The fix, in the order that works

**1. Restart the printer properly.** Turn it off, unplug it, wait **30 seconds**, plug it back in and switch it on. [Microsoft recommends this](https://support.microsoft.com/en-au/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows) as step one, and it clears a stuck network handshake on the printer itself. Give it a minute or two to rejoin Wi-Fi — wait for a steady wireless light before you print.

**2. Check both devices are really on the same network.** This is the sneakiest cause. Open the printer's own menu and look at the Wi-Fi name it joined, then compare it with your PC's network name. A **guest network** won't work — guest networks are deliberately isolated, so a laptop on guest Wi-Fi can't see a printer on the main one. Same trap with extenders that broadcast their own name. Many printers also only support **2.4 GHz**, so if your router lists the two bands separately, the printer belongs on the 2.4 GHz one.

**3. Set the real printer as default.** Go to **Settings > Bluetooth & devices > Printers & scanners**, select your printer, and choose **Set as default**. If that option is missing, turn off **Let Windows manage my default printer** first — otherwise Windows may be sending jobs to an old duplicate entry or to **Microsoft Print to PDF**.

**4. Clear the queue.** In the same screen, open **Open print queue**, hit the **…** menu and choose **Cancel all**. One stuck job at the front blocks everything behind it, and it can flip the printer's status to offline by itself.

> Warning: cancelling the queue deletes every waiting job. Anything you still need, you'll have to print again — so check what's in there before you clear it.

On Windows 10 there's one extra check: open the queue, click the **Printer** menu, and make sure **Use Printer Offline** and **Pause Printing** are both unticked. Windows sometimes sets that first one on its own and never turns it back off.

**5. Restart the Print Spooler.** If jobs refuse to clear, search for **services** in the taskbar, open **Services**, right-click **Print Spooler** and choose **Restart**. That's the Windows service that manages the queue, and restarting it is [step five in Microsoft's guide](https://support.microsoft.com/en-au/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows). Then send one test page — not your whole document.

![Router, laptop and printer reconnected on the same Wi-Fi, with a page printing cleanly](/images/printer-offline-wifi.jpg)

## If it's still offline

Now the heavier tools earn their place. On Windows 11, run the built-in troubleshooter first: open the **Get Help** app, search **printer troubleshooter**, and let it run its diagnostics. Microsoft says it attempts to fix most printer problems automatically, and it costs you two minutes.

Still nothing? Remove the printer and add it again. In **Printers & scanners**, select the printer, choose **Remove**, then **Add device** and pick it when Windows finds it. This sounds drastic, but it's the step that fixes the changed-address problem: re-adding forces your PC to look the printer up fresh instead of trusting the address it memorised. If you see **two copies** of the same printer in the list, remove both — jobs may be going to the stale one. A PC restart after reinstalling helps more often than it should.

One more quiet culprit: a **VPN**. Some VPN apps route all traffic away from your home network, which hides local devices like printers. Pause it and try a test page before you blame the hardware. The same goes for router settings called **wireless isolation** or **client isolation** — if that's on, devices on your own Wi-Fi can't talk to each other at all.

If the printer still won't appear, get the driver from the printer maker's official support site for your exact model — not from a lookalike "driver download" site. Those bundled installers are a classic source of junk software.

## Stopping it happening every week

If your printer goes offline every few days, the pattern tells you where to look. After every power cut points to the address changing; a **DHCP reservation** in your router settings gives the printer the same address permanently. Dropping off in the evening often means a weak signal — a printer behind a cabinet two rooms from the router will hold on, then let go. Moving it closer, or plugging it into the router with an **Ethernet cable** if it has the port, ends the cycle for good. As [one detailed walkthrough of this problem](https://www.starkfront.com/fix-it/printer-says-offline/) notes, a cable removes the Wi-Fi variable entirely while keeping the printer available to every computer in the house.

And the next time Windows says offline while the printer blinks back at you, remember what the message really means. The printer probably isn't broken. The two machines just lost track of each other — and now you know how to reintroduce them.

## Sources

- [Microsoft Support — Troubleshooting offline printer problems in Windows](https://support.microsoft.com/en-au/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows)
- [Microsoft Q&A — Printer stating it is offline](https://learn.microsoft.com/en-us/answers/questions/6057745/printer-stating-it-is-offline)
- [StarkFront — Printer says offline on the same Wi-Fi? How to fix it](https://www.starkfront.com/fix-it/printer-says-offline/)
