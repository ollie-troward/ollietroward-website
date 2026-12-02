---
title: 'Beatrix in Ivalice Chronicles: chasing negative colours'
date: 2026-12-02
category: modding
summary: 'Swapping Beatrix from Final Fantasy IX into Final Fantasy Tactics: The Ivalice Chronicles in place of Agrias, and the bugs I fixed one at a time to get her there.'
draft: true
---
I spend most of my working week on people, plans and delivery. Every so often I need a problem that fights back in a way a spreadsheet never will, so I put Beatrix from Final Fantasy IX into Final Fantasy Tactics: The Ivalice Chronicles. The modding was the easy bit. The bugs were the story, and each one gave way the same way bugs at work do: one at a time, simplest case first.

[TODO Ollie: a line or two on why Beatrix, and your history with FFIX.]

### The plan

Agrias was the obvious slot. Both are Holy Knights, and both are sword-wielding knights sworn to protect a princess. Swap one for the other and the job, the abilities and the story role all line up.

The ingredients:

- A Beatrix sprite from the FFHacktics community, made by [TODO Ollie: sprite author, with a link].
- [TODO Ollie: toolkit name. Possibly the FFT Ivalice Chronicles Sprite Modding Toolkit on Nexus Mods] to unpack the game's sprite sheets and repack them with Beatrix in place.

### Prove it on the simplest case

Before touching Agrias, I put the Beatrix sprite over a generic job sprite. Generic units have no story attached and no special handling, so if anything went wrong, it would be my sprite and not the game being clever.

The original sprite was drawn for the PlayStation-era resolution, and the remaster runs much higher. The toolkit has an upscale feature to bridge the gap, and the result looked fine in game. Proof of concept done: the pipeline worked from sprite file to battlefield.

[TODO Ollie: screenshot of Beatrix on the generic sprite, if you have one.]

### First bug: Agrias in negative

Then the real swap. I put Beatrix into Agrias's slot, loaded a battle and got Agrias. Not Beatrix: the original Agrias, in negative colours, like a film negative of herself. She never changed to Beatrix, while the generic slot carried on working perfectly.

[TODO Ollie: screenshot of the negative-colour Agrias.]

Half-working is the most useful kind of broken. The pipeline was proven on the generic sprite, so the problem had to be something specific to Agrias.

### Root cause: four sheets, not two

Agrias doesn't live in one sprite sheet. She lives in four: `880` and `881`, plus `914` and `915`, where the second pair duplicates the first. I'd only replaced some of them. The game was stitching together a character from new and original files, and the result was an Agrias it couldn't draw properly.

Overwriting all four with the Beatrix PNGs fixed it. She loaded in, looked right and fought like a Holy Knight should.

[TODO Ollie: screenshot of Beatrix in battle.]

### Putting her in the party

A sprite is only half the job; she also needs to be in the party. I used Cheat Engine to override a generic unit's character ID with Agrias's, so the game treated that unit as Agrias and drew her with the new sprite.

### A face to match

Agrias's portrait lives in `wldface_052_08_uitx.png`, a 520 by 388 RGBA sheet. The FFHacktics BMP for Beatrix includes a portrait, so I built a Beatrix portrait sheet from it. The eyes and mouth are static rather than animated, which is a fair trade for a hobby project, and it worked first time in game.

[TODO Ollie: screenshot of the portrait.]

### What's in a name

Story characters like Agrias can't be renamed, and a Beatrix called Agrias rather undoes the point. So I switched approach for the name: a generic unit renamed Beatrix, using the Holy Knight job.

### Moving to the Steam Deck

With everything working, I migrated the mods and my save to the Steam Deck. Beatrix carried over without complaint, which after the last few steps felt almost suspicious.

### Chapter 2: the script wins

Then the story caught up with me. The generic unit I'd set to Agrias's ID left the party when Agrias departs in chapter 2. The game tracks identity by ID, and it was faithfully following its script: as far as it knew, that was Agrias, and Agrias was leaving.

The fix was to revive her the long way round: swap the unit back to a generic ID, then back to Agrias's ID once the departure had passed.

### Bonus round

While I had the tools out, I also set up the Red Mage and Blue Mage jobs mod. [TODO Ollie: link to the mod and its author.]

### What I took from it

- **Prove it on the simplest case first.** The generic sprite told me the pipeline worked, so when Agrias broke, I knew where not to look.
- **When a swap half-works, look for duplicates.** The negative colours weren't a colour problem. They were two of four files still being the original.
- **Systems that track identity by ID will follow their script.** Change what a thing looks like and it will still go where its ID says. Chapter 2 made that point for me.

### Knowing when to stop

Once Beatrix was in, named, with her portrait and surviving chapter 2, the fun wore off, so I stopped. That's not giving up; that's done. The project was a great success, and finishing a hobby project means stopping when it's done for you, not when the backlog says so.
