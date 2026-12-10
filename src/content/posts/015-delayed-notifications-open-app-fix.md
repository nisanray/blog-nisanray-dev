---
title: "Notifications Only Arrive When You Open the App? Your Phone Put It to Sleep"
description: "Messages landing in a burst the moment you unlock your phone usually mean battery saving froze the app in the background. Taking that one app off the sleep list fixes it — here's the exact setting."
date: 2026-12-10T12:00:00+06:00
lang: en
tags: ["android", "notifications", "samsung", "battery", "troubleshooting"]
draft: false
category: "Problem Solve"
image: "/images/delayed-notifications-hero.jpg"
number: 15
---

![A phone on a dark desk with delayed message alerts arriving all at once](/images/delayed-notifications-hero.jpg)

*If alerts pile up and land together when you unlock the phone, the app was asleep, not broken.*

It is a familiar complaint in phone help forums, including [Samsung's own community](https://community.samsung.com/us/conversations/galaxy-s24/galaxy-s24-apps-notification-stops-working-after-ui-90-update/6af14ef8dbd9b1c1b05b09ae): a message was sent an hour ago, nothing showed, then you open the app and everything arrives at once. People blame the app, reinstall it, sometimes reset the phone. Usually none of that is needed.

The pattern itself is the clue. <mark>Alerts that arrive only when you open the app mean the phone stopped that app from running in the background.</mark>

## Why your phone does this on purpose

Android saves battery by holding back apps you are not using, and phone makers add their own layer on top. Samsung is unusually blunt about it in its [battery optimisation guide](https://www.samsung.com/nz/support/galaxy-battery/optimization/): a **sleeping app** may get delayed notifications, and a **deep sleeping app** will not run in the background at all — you get its updates and notifications only when you open it.

Read that again. That is not a bug description. That is the feature working as designed, just applied to an app you actually need awake — a messenger, your bank, an email app you check twice a day.

Power saving makes it worse. Samsung notes that once **Power saving** is on, background apps are restricted from Wi-Fi and mobile data. So an app can be allowed to notify you and still have no way to hear that a message exists.

![A hand holding a phone with glowing battery and sleep symbols](/images/delayed-notifications-battery-settings.jpg)

## The fix that actually works

Do this for the one app that is late. Not for everything — letting every app run freely costs real battery.

**1. Take it off the sleep lists (Samsung).** Go to **Settings > Device care > Battery > Background usage limits**. Check both **Sleeping apps** and **Deep sleeping apps**. If your app is in either, remove it. Menu names shift a bit between models, so search Settings for "Background usage limits" if you cannot find it.

**2. Add it to Never auto sleeping apps.** Same screen. Tap **Never auto sleeping apps**, tap **+**, pick the app, tap **Add**. This is the step people skip, and it is why the problem comes back a week later — without it, the phone can quietly put the app back to sleep.

**3. Set its battery use to Unrestricted.** Go to **Settings > Apps**, tap the app, tap **Battery**, choose **Unrestricted**. On a Pixel the path is **Settings > Apps > See all apps > [app] > App battery usage > Allow background usage > Unrestricted** — the same fix [Pixel owners keep landing on](https://support.google.com/pixelphone/thread/298621273/reminders-occurring-after-the-fact?hl=en) in Google's community threads.

**4. Check the obvious switches.** In **Settings > Apps > [app] > Notifications**, make sure notifications are allowed, and check the individual categories inside — a messages category set to silent looks exactly like a delayed app. Then confirm **Do Not Disturb** and any scheduled mode are not filtering it.

**5. Test properly.** Lock the phone, leave it alone for ten minutes, and have someone message you. Testing with the screen on proves nothing, because the restrictions bite when the phone is idle.

> The verdict: one app late, everything else fine — it is almost always that app's background limits, not your network and not the app itself.

![A phone waking up as notification bells and messages flow in](/images/delayed-notifications-alerts-arriving.jpg)

## If that still doesn't fix it

Check whether **Power saving** (Battery Saver on Pixel) is on all day. It restricts background data for everything, so turn it off and test before changing anything else. If alerts are late only on mobile data, look at **Data Saver** and allow that app unrestricted data usage.

Still stuck? Update the app and the phone, restart once, and clear the app's cache under **Settings > Apps > [app] > Storage > Clear cache**. Clear cache only — **Clear data** signs you out and wipes local settings, so treat that as a last resort, and back up chats first if the app stores them locally.

One honest limit: some people in [Google's Pixel community](https://support.google.com/pixelphone/thread/413927638/not-getting-notifications-on-time?hl=en) report delays across every app even with unrestricted battery use and modes off. If that is you, and it happens on Wi-Fi and mobile data alike, it is likely a system or account-level issue rather than a setting — that one belongs with the manufacturer's support, with a note of what you already tested.

## Avoid it next time

After a big system update, glance at the sleeping-apps lists. Updates are when phones reshuffle background rules, and it takes a minute to check. And resist the "optimise now" button that promises to fix battery life in one tap — it often does it by putting exactly the apps you rely on to sleep.

Keep the exemption list short: messenger, bank, email, maybe a camera or doorbell app. Everything else can sleep. Your battery will thank you, and your messages will show up when they are sent, not when you go looking for them.

## Sources

- [Samsung: Battery life and performance optimisation — sleeping and deep sleeping apps](https://www.samsung.com/nz/support/galaxy-battery/optimization/)
- [Samsung Community: app notifications stop working after an update](https://community.samsung.com/us/conversations/galaxy-s24/galaxy-s24-apps-notification-stops-working-after-ui-90-update/6af14ef8dbd9b1c1b05b09ae)
- [Google Pixel Community: reminders occurring after the fact](https://support.google.com/pixelphone/thread/298621273/reminders-occurring-after-the-fact?hl=en)
- [Google Pixel Community: not getting notifications on time](https://support.google.com/pixelphone/thread/413927638/not-getting-notifications-on-time?hl=en)
