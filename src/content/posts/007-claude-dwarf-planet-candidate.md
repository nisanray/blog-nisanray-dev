---
title: "A PhD student asked Claude to find Planet Nine. It found a dwarf planet candidate instead"
description: "Nolan Koblischke pointed Anthropic's Claude at public telescope archives. In under five hours it flagged a bright object beyond Neptune that an MIT team had also just found."
date: 2026-12-09T16:00:00+06:00
lang: en
tags: ["ai", "claude", "anthropic", "astronomy", "space"]
draft: false
category: "AI"
image: "/images/claude-dwarf-planet-hero.jpg"
number: 7
---

![A small icy world glowing faintly in a crowded star field beyond Neptune, traced by a thin amber orbit line](/images/claude-dwarf-planet-hero.jpg)

*The object had been sitting in public telescope images for years. Nobody had noticed it.*

Anthropic said on Tuesday that a University of Toronto PhD student used Claude to find a likely new dwarf planet hiding in public telescope data. The student, Nolan Koblischke, studies galaxies. Until recently he had never searched for a dwarf planet at all.

His request to the model was almost absurdly simple. When Claude Fable 5.2 came out in early November, he told it to find Planet Nine, the hypothetical full-size planet beyond Neptune that astronomers proposed in 2016 and still have not observed. If that failed, a new dwarf planet candidate would do.

Claude did not find Planet Nine. In just under five hours, though, it flagged an exceptionally bright object in images from TESS, NASA's small space telescope built to hunt exoplanets. Koblischke estimates the object is 700 to 900 kilometres across, about a third the diameter of Pluto. At its farthest point from the Sun, it travels almost twice as far out as Pluto does.

That puts it around 20th by estimated size among known dwarf planets and candidates, according to Anthropic's account. Only five dwarf planets are officially recognised: Ceres, Pluto, Eris, Haumea and Makemake.

## The hard part was where it was hiding

Discoveries like this have slowed to a trickle. Anthropic notes that at least 18 very bright objects beyond Neptune turned up in the 2000s, eight in the 2010s, and just one between 2020 and 2025.

Part of the problem is where astronomers look. A distant object shows up because it moves against the background stars. Along the Milky Way's bright band, stars are so crowded that faint moving objects get lost, so big searches have mostly stuck to emptier patches of sky. Other telescopes still photographed that crowded band for more than a decade, and the images are public.

Claude wrote its own "shift and stack" software for the job. The idea is to shift each image so a moving object's light lands on the same pixels, then add the images together so the faint signal builds up while noise cancels out. Stars, which do not move, have to be subtracted first. Koblischke says Claude spent more effort on that subtraction than on anything else, testing its approach on fake objects planted in real images.

Then the model picked its own hunting ground, fields in the northern part of the Milky Way's band, and tried up to 25,000 possible paths for each patch of sky.

![Stacked telescope frames aligning so one faint moving point of light stands out from the stars](/images/claude-dwarf-planet-archive.jpg)

## One detection was not enough

The candidate first appeared in a TESS field from December 2019. On its own that meant little. Try enough paths and chance alignments will produce convincing fakes.

So Claude had to find it again, in the places gravity said it should be. It turned up in TESS images from 2022 and 2023, then in the ground-based Zwicky Transient Facility survey. Over four years the object had moved across the sky by about seven times the width of the Moon. It was also sitting in Pan-STARRS images from 2010 to 2014, at the predicted positions.

Koblischke then contacted two specialists, Matt Holman and Mario Jurić. On Jurić's suggestion he checked archives Claude had not used. In an image from Japan's Subaru telescope in Hawaii, the object was exactly where the orbit predicted. That mattered, because that image played no part in calculating the orbit. He submitted the measurements to the Minor Planet Center, the International Astronomical Union's clearinghouse for such discoveries.

![A telescope dome under the dense band of the Milky Way, where crowded stars hide faint distant objects](/images/claude-dwarf-planet-telescope.jpg)

## MIT found the same object, separately

Here is the twist. On November 16, about a week after sending his prompt, Koblischke saw a new paper from an MIT team led by Te Han. They had searched eight years of TESS images and found 11 objects beyond Neptune.

Reading down their list, he recognised one of them. The object they called TESS TNO-2 was his.

The two searches were independent. MIT's was broader, and Koblischke's had started from the team's earlier paper, but neither side knew about the other. MIT also used AI tools for analysis code and figures, though they did not have AI drive the search itself.

When the two sides compared notes, each had something the other lacked. Koblischke brought five observations from Subaru and the Isaac Newton Telescope. Combining all the measurements produced an orbit about four times more precise than MIT's original fit. The team invited him onto their paper as a co-author.

## What this actually shows

It is still a candidate, not a confirmed dwarf planet. The size estimate depends on how reflective the surface is, and formal recognition is a separate, slower process.

But the method is the story. Koblischke's prompt, by his own account, was simple enough that someone outside astronomy could have written it. The data was already public, some of it more than a decade old. What changed was that a model could write the search software, choose where to look, and grind through tens of thousands of possible paths in an afternoon.

Anthropic estimates roughly three more objects this bright remain undiscovered away from the Milky Way's band, and probably more inside it. Some have likely already been photographed, the same way this one was in 2010, without anyone noticing.

The next question is not whether AI can help search the archives. It just did, twice in parallel. The question is how many other discoveries are already sitting in public data, waiting for someone to ask.

## Sources

- [Anthropic: Using Claude to find a new dwarf planet candidate in public telescope data](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)
- [Reuters: Claude helped find dwarf planet candidate, Anthropic says](https://www.reuters.com/science/claude-helped-find-dwarf-planet-candidate-anthropic-says-2026-12-09/)
