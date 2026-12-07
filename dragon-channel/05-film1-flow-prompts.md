# THE DRAGON'S WARD — Film 1: Google Flow Prompts
## Image prompts and video prompts, separated, scene by scene

Each scene below has two lists:
1. **🖼️ Images:** make these first in Flow's image generator, with the listed ingredients attached.
2. **🎬 Videos:** then animate each image with **Frames to Video**, using that image as the start frame and pasting
   the matching video prompt.

Shot numbers (S01–S93) match the script (`02-episode-01-script.md`), so **IMG S30** becomes the start frame for
**VID S30**.

> Flow changes often. This guide assumes the features Flow has had in 2026: image generation with reference
> "ingredients" (up to 3), **Frames to Video**, **Extend**, 8-second clips, a Scenebuilder timeline and native audio.
> If a name or limit differs in your version, the prompts still work.

---

## 1. One-time setup in Flow

1. **Create a project** called "The Dragon's Ward — Film 1", aspect ratio **16:9**.
2. **Upload your reference images as ingredients** (all files are in `dragon-channel/`):

   | Ingredient name in Flow | File |
   |---|---|
   | `Wren9` | `characters/wren-child-turnaround.jpg` (the full-body sheet works better than the face portrait, and is less likely to be blocked) |
   | `Wren17` | `characters/wren-teen-master.jpg` |
   | `Emberclaw` | `characters/emberclaw-turnaround.jpg` (body shots) |
   | `EmberFace` | `characters/emberclaw-master.jpg` (close-ups) |
   | `Cinder0` | `characters/cinder-hatchling-master.jpg` |
   | `Cinder8` | `characters/cinder-grown-master.jpg` |
   | `Harrow` | `characters/harrow-master.jpg` |
   | `Brannoc` | `characters/brannoc-master.jpg` |
   | `Maeve` | `characters/maeve-master.jpg` |
   | `Greyhallow` | `locations/greyhallow.jpg` |
   | `Nest` | `locations/nest-cavern.jpg` |
   | `Valley` | `locations/maeve-valley.jpg` |

3. **Model:** use the highest-quality Veo model for character close-ups, and the fast model for drafts, wide shots
   and landscapes. Draft every shot in fast mode first, then regenerate only the keepers in quality mode.


## 2. Style lines

Replace the placeholder at the end of each prompt with these:

**[IMAGE STYLE]**
> cinematic epic fantasy film still, photorealistic, highly detailed, dramatic volumetric lighting, warm ember orange
> and cold steel blue colour palette, shallow depth of field, anamorphic lens, 35mm film grain, 16:9, no text

**[VIDEO STYLE]**
> Cinematic epic fantasy film, photorealistic, anamorphic lens, warm ember orange and cold steel blue lighting,
> 35mm film grain. No subtitles, no on-screen text, no music.

## 3. Workflow per shot

1. **Image:** attach the listed ingredients, paste the IMG prompt plus [IMAGE STYLE], and generate 2–4 versions.
2. **Check it** against the consistency checklist in `03-character-reference-prompts.md` (Emberclaw's scar on the
   left eye, Cinder's white star, Wren's copper hair, Brannoc's scar on the right). Save the best one.
3. **Video:** open Frames to Video, set the saved image as the start frame, paste the VID prompt plus [VIDEO STYLE].
4. Draft in the fast model; regenerate only the keepers in the quality model.

**Narration and music are added in the edit, not in Flow.** Veo voices change from clip to clip, so record the
narrator separately in one consistent voice. Short character lines are written into the video prompts in quotes; if
a voice doesn't match, mute the clip and re-record that line with your narrator tool.

## 4. Young Wren and Flow's safety filters

Flow is strict about **realistic children**, especially when a child's photo is uploaded. Shots with young Wren's
face are marked ⚠️. For those:
1. Try the main prompt with the `Wren9` full-body sheet.
2. If Flow refuses, use the **SAFE** line instead: Wren from behind, in silhouette, or only her hands.
3. If Flow refuses every version of a shot, use TEXT mode without any Wren ingredient and describe "a small figure
   in a grey tunic seen from behind".

Wren at 17 (`Wren17`) is an adult-looking character and should generate normally.

---


If a shot has a **SAFE image** but no SAFE video, animate the SAFE image with the main video prompt: Flow follows the
start frame, so the framing from the image is kept.

---

## COLD OPEN (0:00 – 1:00)

### 🖼️ Images (make these first)

**IMG S01 — Torch in hand** · Ingredients: Wren9, Nest
> Extreme close-up of a small soot-blackened child's hand gripping a burning wooden torch at night, flames roaring, embers flying, a burning mountain ledge blurred behind. [IMAGE STYLE]

**IMG S02 — Torch falls** · Ingredients: Nest
> A burning wooden torch falling through the air in slow motion toward a nest of dry pine branches inside a dark volcanic cave, sparks trailing behind it. [IMAGE STYLE]

**IMG S03 — The eye opens** · Ingredients: EmberFace
> Extreme close-up of Emberclaw's huge amber dragon eye with a slit pupil and a pale vertical scar through it, opening in total darkness, reflecting orange flames. Red-gold scales glowing at the edges. [IMAGE STYLE]

**IMG S04 — Dragon rises over the girl** · Ingredients: EmberFace, Emberclaw, Wren9
> Wide shot of a burning dragon nest in a vast cave. Emberclaw, a colossal red-gold dragon with black horns and glowing seams between her scales, rises above the flames with her wings spreading across the whole frame. A tiny silhouette of a small girl stands in front of her, seen from behind, backlit by fire. [IMAGE STYLE]

**IMG S05 — Title card background** · Ingredients: Nest
> Dark cave wall glowing with embers and smoke, empty centre for a title, sparks drifting. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S01** · Start frame: IMG S01
> Extreme close-up of a small soot-blackened hand gripping a burning wooden torch at night. The hand trembles, the flame roars and flickers, embers drift upward. A burning mountain ledge is blurred in the background. Static camera, shallow focus. Sound: crackling fire, howling wind. [VIDEO STYLE]

**VID S02** · Start frame: IMG S02
> Slow motion: a burning wooden torch falls through the air and lands in the dry pine branches of a giant dragon nest in a dark volcanic cave. Sparks burst out and flames begin to catch. Camera follows the torch down. Sound: whoosh, a soft crackle growing louder. [VIDEO STYLE]

**VID S03** · Start frame: IMG S03
> Extreme close-up of an enormous amber dragon eye with a narrow slit pupil and a pale vertical scar running through it, slowly opening in total darkness. The pupil narrows; flames reflect in it. Red-gold scales glow at the edges. Static camera. Sound: a deep rumbling breath. [VIDEO STYLE]

**VID S04** · Start frame: IMG S04
> Wide shot of a burning dragon nest in a vast cave. The colossal red-gold dragon with black horns and glowing seams between her scales rises above the flames and unfurls her wings across the whole frame. A tiny silhouette of a small child stands in front of her, seen from behind, backlit by fire. Camera slowly pulls back. Sound: roaring fire, a heavy wing snap. [VIDEO STYLE]

**VID S05** · Start frame: IMG S05
> A dark cave wall glowing with embers and drifting smoke, the centre of the frame left empty for a title. Sparks float slowly upward. Very slow push-in. Sound: low ember crackle. [VIDEO STYLE]

*(Add the "THE DRAGON'S WARD" title in your editor.)*

---

## SCENE 1 — GREYHALLOW (1:00 – 4:00)

### 🖼️ Images (make these first)

**IMG S06 — Greyhallow at dawn** · Ingredients: Greyhallow
> The grim grey stone fortress of Greyhallow built into a steep mountainside at dawn, tall narrow towers, black banners with a gold hawk, mist filling the valley below, crows circling. [IMAGE STYLE]

**IMG S07 — Castle kitchens** · Ingredients: Wren9 ⚠️
> A busy medieval castle kitchen full of steam and firelight, servants rushing past. In the foreground Wren, the thin copper-haired freckled girl in an oversized grey tunic, scrubs a huge iron pot with her whole arm inside it. [IMAGE STYLE]

**SAFE image:** the same kitchen; Wren seen from behind at the pot, only her copper hair and grey tunic visible. [IMAGE STYLE]

**IMG S08 — Wren's face** · Ingredients: Wren9 ⚠️
> Close-up of Wren, the 9-year-old girl with tangled copper-red hair, freckles, large green eyes and soot on her cheeks, tired but humming quietly to herself, warm firelight on her face. [IMAGE STYLE]

**SAFE image:** close-up of her soot-covered hands scrubbing the iron pot; humming implied by sound. [IMAGE STYLE]

**IMG S09 — Tower window at night** · Ingredients: Wren9, Greyhallow
> Night. A small girl with copper hair in a grey tunic, seen from behind, resting her chin on her arms at a narrow stone tower window, looking out at a distant snowy mountain peak under the stars. [IMAGE STYLE]

**IMG S10 — The glow on the peak** · No ingredients
> A distant snowy mountain peak at night under a starry sky, a faint orange glow pulsing on the summit like a heartbeat. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S06** · Start frame: IMG S06
> Slow aerial push toward a grim grey stone fortress built into a steep mountainside at dawn. Black banners with a gold hawk ripple from the towers, mist drifts through the valley, crows circle. Sound: wind, distant crows, a far-off bell. [VIDEO STYLE]

**VID S07** · Start frame: IMG S07 ⚠️
> A busy medieval castle kitchen full of steam and firelight, servants rushing past. In the foreground a thin girl with tangled copper-red hair in an oversized grey tunic scrubs a huge iron pot with her whole arm inside it. Handheld camera drifting past servants. Sound: clattering pots, bubbling cauldrons, chatter. [VIDEO STYLE]

**SAFE video:** same kitchen, the girl seen only from behind at the pot, copper hair and grey tunic visible. (start frame: the SAFE image) [VIDEO STYLE]

**VID S08** · Start frame: IMG S08 ⚠️
> Close-up of a tired freckled girl with tangled copper-red hair, soot on her cheeks and large green eyes, humming quietly to herself as she works, warm firelight on her face. Slow push-in. Sound: soft humming, kitchen ambience. [VIDEO STYLE]

**SAFE video:** close-up of only her soot-covered hands scrubbing the iron pot, soft humming. (start frame: the SAFE image) [VIDEO STYLE]

**VID S09** · Start frame: IMG S09
> Night. A small girl with copper hair in a grey tunic, seen from behind, rests her chin on her arms at a narrow stone tower window, looking at a distant snowy mountain peak under the stars. Her hair moves in the wind. Slow push-in over her shoulder toward the peak. Sound: night wind. [VIDEO STYLE]

**VID S10** · Start frame: IMG S10
> A distant snowy mountain peak at night under a starry sky. On the summit, a faint orange glow slowly brightens and dims like a heartbeat. Locked-off camera. Sound: a very deep, distant rumble on each pulse. [VIDEO STYLE]

---

## SCENE 2 — THE KING'S LETTER (4:00 – 6:30)

### 🖼️ Images (make these first)

**IMG S11 — Harrow reads the letter** · Ingredients: Harrow
> Lord Aldric Harrow, the tall lean lord with a silver-streaked black beard and black fur-lined cloak, seated at the head of a long candlelit table in a dark stone great hall, reading a letter sealed with white wax stamped with a crown. A hawk sits on a perch behind him. [IMAGE STYLE]

**IMG S12 — Wren pours wine** · Ingredients: Wren9, Harrow ⚠️
> Over-the-shoulder shot: a small servant girl with copper hair and a grey tunic, face turned down and away, pouring red wine from a clay jug into Lord Harrow's silver goblet. [IMAGE STYLE]

**SAFE image:** close-up of the clay jug and the goblet; only the girl's small hands are visible. [IMAGE STYLE]

**IMG S13 — Brannoc at his shoulder** · Ingredients: Brannoc, Harrow
> Captain Brannoc, the broad bald huntsman with a scar across the right side of his face and a crossbow on his back, standing behind Lord Harrow's chair in the candlelit hall, arms folded. [IMAGE STYLE]

**IMG S14 — Harrow's slow smile** · Ingredients: Harrow
> Close-up of Lord Aldric Harrow's face in candlelight, cold pale grey eyes, a slow cruel smile spreading under his silver-streaked beard. [IMAGE STYLE]

**IMG S15 — Wine spills** · Ingredients: Wren9
> Close-up of a small trembling child's hand holding a clay jug, red wine spilling over the rim of a silver goblet onto a dark wooden table. [IMAGE STYLE]

**IMG S16 — Harrow grabs her wrist** · Ingredients: Harrow, Wren9
> Close-up of a man's large hand with a heavy gold hawk signet ring tightly gripping a small child's thin wrist above a wine-soaked table, candlelight. [IMAGE STYLE]

**IMG S17 — Courtyard at night** · Ingredients: Greyhallow
> A castle courtyard at night, soldiers sharpening swords on grindstones by torchlight, sparks flying. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S11** · Start frame: IMG S11
> A tall lean medieval lord with a silver-streaked black beard and a black fur-lined cloak sits at the head of a long candlelit table in a dark stone great hall and breaks the white wax crown seal of a letter, then reads it. A hawk on a perch behind him turns its head. He says coldly: "Five thousand gold crowns… for one egg." Slow dolly in. Sound: crackling candles, paper unfolding. [VIDEO STYLE]

**VID S12** · Start frame: IMG S12 ⚠️
> Over-the-shoulder shot: a small servant girl with copper hair and a grey tunic, face turned down, pours red wine from a clay jug into the lord's silver goblet. Static camera. Sound: wine pouring. [VIDEO STYLE]

**SAFE video:** close-up of only the clay jug, small hands and the silver goblet as the wine pours. (start frame: the SAFE image) [VIDEO STYLE]

**VID S13** · Start frame: IMG S13
> A broad bald huntsman with a scar across the right side of his face and a crossbow on his back leans down beside the lord's chair and says in a low voice: "The Red Mother hasn't left her nest in a month, my lord." Medium two-shot, candlelight. Sound: low room tone. [VIDEO STYLE]

**VID S14** · Start frame: IMG S14
> Close-up of the lord's face in candlelight: cold pale grey eyes as a slow cruel smile spreads under his silver-streaked beard. He says quietly: "Then she has laid." Very slow push-in. Sound: a candle flame hissing. [VIDEO STYLE]

**VID S15** · Start frame: IMG S15
> Close-up of a small trembling hand holding a clay jug; red wine spills over the rim of a silver goblet and spreads across a dark wooden table. Static camera, shallow focus. Sound: liquid splashing, a sharp intake of breath. [VIDEO STYLE]

**VID S16** · Start frame: IMG S16
> Close-up: a man's large hand wearing a heavy gold hawk signet ring grabs a small thin wrist above the wine-soaked table and tightens its grip. A cold voice says: "Careful, girl. Spilled things can't be put back." Static camera. Sound: a sharp grip, silence. [VIDEO STYLE]

**VID S17** · Start frame: IMG S17
> A castle courtyard at night, soldiers sharpening swords on grindstones by torchlight, sparks flying. Slow lateral track. Sound: metal scraping on stone, low voices. [VIDEO STYLE]

---

## SCENE 3 — THE PLAN (6:30 – 8:30)

### 🖼️ Images (make these first)

**IMG S18 — The map room** · Ingredients: Harrow, Brannoc
> A torch-lit medieval map room. Lord Harrow, Captain Brannoc and six rough hunters lean over a large parchment map of a mountain spread on a stone table. [IMAGE STYLE]

**IMG S19 — The cave on the map** · Ingredients: Harrow
> Close-up of a hand with a gold hawk signet ring tapping a hand-drawn parchment map at a cave marked with a red dragon symbol. [IMAGE STYLE]

**IMG S20 — Harrow looks to the doorway** · Ingredients: Harrow
> Lord Harrow looking up from the map toward a doorway with a calculating expression, candlelight from below. [IMAGE STYLE]

**IMG S21 — Wren frozen in the doorway** · Ingredients: Wren9 ⚠️
> Wide shot from inside the map room: a small servant girl with copper hair in a grey tunic, holding a wooden tray, frozen in a dark stone doorway, lit only from the side. [IMAGE STYLE]

**SAFE image:** the same doorway with the girl in full silhouette against the corridor light. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S18** · Start frame: IMG S18
> A torch-lit medieval map room. The lord, the scarred bald huntsman and six rough hunters lean over a large parchment map of a mountain on a stone table. Slow orbit around the table. The lord says: "We can't fight her. So we wait until she hunts." Sound: torches crackling. [VIDEO STYLE]

**VID S19** · Start frame: IMG S19
> Close-up of a hand with a gold hawk signet ring tapping twice on a hand-drawn map, on a cave marked with a red dragon symbol. Static overhead camera. Sound: two soft taps on parchment. [VIDEO STYLE]

**VID S20** · Start frame: IMG S20
> The huntsman says: "The nest path is too narrow for a man in armour, my lord." The lord slowly looks up from the map toward the doorway with a calculating expression and says: "Then we send someone small." Push-in on the lord. [VIDEO STYLE]

**VID S21** · Start frame: IMG S21 ⚠️
> Wide shot from inside the map room: a small servant girl with copper hair in a grey tunic, holding a wooden tray, stands frozen in a dark stone doorway, lit from the side. The tray trembles slightly. Static camera. Sound: a cup rattling on the tray. [VIDEO STYLE]

**SAFE video:** the same doorway, the girl in full silhouette against the corridor light. (start frame: the SAFE image) [VIDEO STYLE]

---

## SCENE 4 — THE CLIMB (8:30 – 11:30)

### 🖼️ Images (make these first)

**IMG S22 — Line of torches** · No ingredients
> Night. A line of burning torches winding up a steep snowy mountain path, snow blowing sideways in strong wind. [IMAGE STYLE]

**IMG S23 — Roped to Brannoc** · Ingredients: Brannoc, Wren9
> Captain Brannoc climbing a frozen rocky mountain path at night, holding a rope tied to a small barefoot girl in a grey tunic walking ahead of him, seen from behind, snow swirling, torchlight. [IMAGE STYLE]

**IMG S24 — Moonrise** · No ingredients
> Wide shot of a full moon rising behind a jagged snowy mountain peak at night. [IMAGE STYLE]

**IMG S25 — Emberclaw takes off** · Ingredients: Emberclaw
> An enormous dragon silhouette lifting off a mountain summit, wings blotting out the full moon, flying away over a dark valley. [IMAGE STYLE]

**IMG S26 — Wind blast** · Ingredients: Brannoc
> Hunters on a snowy mountain ledge shielding their faces as a huge gust of wind hits them, torches flickering sideways, Captain Brannoc in front. [IMAGE STYLE]

**IMG S27 — The glowing crack** · No ingredients
> A narrow vertical crack in a dark cliff face at night, glowing faintly orange from deep inside, snow drifting past. [IMAGE STYLE]

**IMG S28 — Torch and sack** · Ingredients: Brannoc, Wren9
> Captain Brannoc pushing a small torch and an empty cloth sack into the hands of a small girl in a grey tunic, seen from behind, at the entrance to a glowing cliff crack. [IMAGE STYLE]

**IMG S29 — Squeezing through** · Ingredients: Wren9
> Inside a very narrow glowing rock tunnel: a small barefoot girl in a grey tunic squeezing sideways between the walls, seen from behind, holding a torch, orange light ahead. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S22** · Start frame: IMG S22
> Night. A line of burning torches winds up a steep snowy mountain path, snow blowing sideways in a strong wind. Extreme wide shot, slow crane up. Sound: howling wind, crunching footsteps. [VIDEO STYLE]

**VID S23** · Start frame: IMG S23
> The scarred bald huntsman climbs a frozen rocky path at night holding a rope tied to a small barefoot girl in a grey tunic walking ahead of him, seen from behind. Snow swirls in the torchlight. Tracking shot behind them. Sound: wind, rope creaking, bare feet on frozen rock. [VIDEO STYLE]

**VID S24** · Start frame: IMG S24
> A full moon slowly rising behind a jagged snowy mountain peak at night. Locked-off wide shot. Sound: wind. [VIDEO STYLE]

**VID S25** · Start frame: IMG S25
> An enormous dragon silhouette lifts off a mountain summit with huge wingbeats, blotting out the full moon, and flies away across a dark valley. Low-angle wide shot. Sound: deep thunderous wingbeats fading into the distance. [VIDEO STYLE]

**VID S26** · Start frame: IMG S26
> Hunters on a snowy ledge shield their faces as a huge gust of wind from passing wings hits them, torches bending sideways, cloaks whipping. The scarred bald huntsman shouts: "There she goes. Move!" Handheld camera. Sound: a wind blast, flapping cloaks. [VIDEO STYLE]

**VID S27** · Start frame: IMG S27
> A narrow vertical crack in a dark cliff face at night, glowing faintly orange from deep inside, snow drifting past. The glow pulses gently. Slow push-in. Sound: a low, warm hum from inside the rock. [VIDEO STYLE]

**VID S28** · Start frame: IMG S28
> At the glowing cliff crack, the scarred bald huntsman shoves a torch and an empty cloth sack into the hands of a small girl in a grey tunic, seen from behind, and growls: "Every egg into the sack. Then set the nest alight." Medium shot. Sound: wind, torch flame. [VIDEO STYLE]

**VID S29** · Start frame: IMG S29
> Inside a very narrow glowing rock tunnel, a small barefoot girl in a grey tunic squeezes sideways between the walls, seen from behind, holding a torch. The orange light ahead grows warmer. Camera follows behind her. Sound: rock scraping, her breathing. [VIDEO STYLE]

---

## SCENE 5 — THE NEST (11:30 – 14:30)

### 🖼️ Images (make these first)

**IMG S30 — The nest revealed** · Ingredients: Nest
> A vast volcanic cavern lit by glowing orange veins in black rock, a house-sized nest of charred pine trunks, wool, old armour and gold coins, five glowing dark-red dragon eggs with golden cracks in the centre, heat haze. A tiny silhouette of a girl in the tunnel mouth in the foreground. [IMAGE STYLE]

**IMG S31 — The five eggs** · Ingredients: Nest, Cinder0
> Close-up of five pumpkin-sized dark-red dragon eggs with glowing golden cracks nestled in wool and gold coins, softly pulsing with light. [IMAGE STYLE]

**IMG S32 — Reflection in the egg** · Ingredients: Wren9 ⚠️
> Macro close-up of a polished dark-red dragon egg shell with golden cracks, reflecting the face of a freckled copper-haired girl. [IMAGE STYLE]

**SAFE image:** macro of the egg shell reflecting only torchlight and a small blurred silhouette. [IMAGE STYLE]

**IMG S33 — Ear to the egg** · Ingredients: Wren9 ⚠️
> A small girl with copper hair kneeling with her ear pressed against a glowing dragon egg, seen from behind and slightly to the side, her hand flat on the shell. [IMAGE STYLE]

**SAFE image:** close-up of only her small hand flat on the shell. [IMAGE STYLE]

**IMG S34 — Hunters enter** · Ingredients: Brannoc
> Captain Brannoc and two hunters squeezing into the glowing cavern from a narrow tunnel, crossbows raised. [IMAGE STYLE]

**IMG S35 — Eggs stolen** · Ingredients: Nest
> Rough hunters' gloved hands grabbing glowing dragon eggs from the nest and stuffing them into cloth sacks. One egg rolls away into a dark corner behind the nest, unseen. [IMAGE STYLE]

**IMG S36 — Forced hand** · Ingredients: Brannoc
> Close-up: Captain Brannoc's large gloved hand forcing a small child's hand holding a burning torch down toward dry pine branches. [IMAGE STYLE]

**IMG S37 — The nest ignites** · Ingredients: Nest
> Slow-motion: a torch touching dry pine branches of a giant dragon nest, fire racing across it, gold coins glinting in the flames. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S30** · Start frame: IMG S30
> A slow reveal of a vast volcanic cavern lit by glowing orange veins in black rock: a house-sized nest of charred pine trunks, wool, old armour and gold coins, five glowing dark-red dragon eggs in the centre, heat haze. Camera pushes in from the tunnel mouth. Sound: deep cavern hum, soft heartbeats. [VIDEO STYLE]

**VID S31** · Start frame: IMG S31
> Close-up of five pumpkin-sized dark-red dragon eggs with glowing golden cracks nestled in wool and gold coins, each pulsing with light like a slow heartbeat. Slow slide across the eggs. Sound: soft overlapping heartbeats. [VIDEO STYLE]

**VID S32** · Start frame: IMG S32 ⚠️
> Macro close-up of a polished dark-red dragon egg shell with golden cracks, reflecting torchlight and a small blurred figure. The glow pulses. Static macro. Sound: a heartbeat. [VIDEO STYLE]

**VID S33** · Start frame: IMG S33 ⚠️
> A small girl with copper hair kneels with her ear pressed against a glowing dragon egg, seen from behind, her hand flat on the shell. The egg brightens under her palm, and she whispers: "Hello." Static camera. Sound: a heartbeat, a soft knock from inside the egg. [VIDEO STYLE]

**SAFE video:** close-up of only her small hand flat on the shell as it brightens. (start frame: the SAFE image) [VIDEO STYLE]

**VID S34** · Start frame: IMG S34
> The scarred bald huntsman and two hunters squeeze into the glowing cavern from a narrow tunnel, crossbows raised, and spread out. The huntsman says: "Too slow." Medium wide shot. Sound: boots on rock, crossbows clicking. [VIDEO STYLE]

**VID S35** · Start frame: IMG S35
> Rough gloved hands grab glowing dragon eggs from the nest and stuff them into cloth sacks. One egg rolls away into a dark corner behind the nest, unseen. Fast handheld close-ups. Sound: rustling sacks, a soft rolling sound. [VIDEO STYLE]

**VID S36** · Start frame: IMG S36
> Close-up: the huntsman's large gloved hand forces a small hand holding a burning torch down toward dry pine branches. A small voice pleads: "Please, don't…" Static close-up. Sound: struggling breath, the torch flame. [VIDEO STYLE]

**VID S37** · Start frame: IMG S37
> Slow motion: a torch touches the dry pine branches of the giant nest and fire races across it, gold coins glinting in the flames. Wide shot. Sound: a whoosh of ignition, then a roaring fire. [VIDEO STYLE]

---

## SCENE 6 — THE LAST EGG (14:30 – 16:30)

### 🖼️ Images (make these first)

**IMG S38 — Smoke and retreat** · Ingredients: Brannoc, Nest
> The cavern filling with thick smoke and fire, hunters retreating into the tunnel carrying bulging sacks, Brannoc looking back. [IMAGE STYLE]

**IMG S39 — Wren dives** · Ingredients: Wren9
> A small copper-haired girl in a grey tunic diving behind a burning nest, seen from behind, flames everywhere. [IMAGE STYLE]

**IMG S40 — The fifth egg** · Ingredients: Cinder0, Nest
> A single dark-red dragon egg with glowing golden cracks lying alone in a dark rocky corner, its shell starting to blacken from the heat, flames close by. [IMAGE STYLE]

**IMG S41 — Curled around the egg** · Ingredients: Wren9
> A small girl curled tightly around a glowing dragon egg wrapped in her grey tunic, in a stone hollow beneath a burning nest, seen from above and behind, flames roaring above her. [IMAGE STYLE]

**IMG S42 — Overhead fire** · Ingredients: Nest
> Top-down shot of a giant dragon nest entirely on fire, a tiny curled shape visible in a dark hollow beneath it. [IMAGE STYLE]

**IMG S43 — Crawling out** · Ingredients: Wren9 ⚠️
> Hours later: smoke, ash and glowing embers in the ruined nest. A small girl, black with soot from head to toe, crawls out of the ash clutching a glowing dragon egg to her chest. [IMAGE STYLE]

**SAFE image:** a wider shot in heavy smoke, the girl a dark silhouette, the egg's glow the brightest thing in frame. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S38** · Start frame: IMG S38
> The cavern fills with thick smoke and fire; hunters retreat into the tunnel carrying bulging sacks, and the huntsman looks back and shouts: "Leave her! She's done!" Wide shot. Sound: roaring fire, coughing. [VIDEO STYLE]

**VID S39** · Start frame: IMG S39
> A small copper-haired girl in a grey tunic, seen from behind, dives behind the burning nest through the flames. Handheld. Sound: fire roar, a gasp. [VIDEO STYLE]

**VID S40** · Start frame: IMG S40
> A single dark-red dragon egg with glowing golden cracks lies alone in a dark rocky corner; soot creeps across its shell as flames lick nearby. Slow push-in. Sound: heat crackle, a faint heartbeat. [VIDEO STYLE]

**VID S41** · Start frame: IMG S41
> High angle from behind: a small girl curls tightly around a glowing dragon egg wrapped in her grey tunic, in a stone hollow beneath a burning nest, flames roaring just above her. Static camera. Sound: muffled roaring fire. [VIDEO STYLE]

**VID S42** · Start frame: IMG S42
> Top-down shot of a giant dragon nest entirely on fire, a tiny curled shape visible in a dark hollow beneath it. The camera slowly rotates. Sound: roaring fire. [VIDEO STYLE]

**VID S43** · Start frame: IMG S43 ⚠️
> Hours later: smoke, ash and glowing embers in the ruined nest. A small soot-blackened girl crawls out of the ash, coughing, clutching a glowing dragon egg to her chest. Low-angle medium shot. Sound: coughing, settling embers. [VIDEO STYLE]

**SAFE video:** a wider shot in heavy smoke, the girl a dark silhouette, the egg's glow the brightest thing in frame. (start frame: the SAFE image) [VIDEO STYLE]

---

## SCENE 7 — THE RED MOTHER RETURNS (16:30 – 20:00)

### 🖼️ Images (make these first)

**IMG S44 — Emberclaw lands** · Ingredients: Emberclaw, EmberFace
> Emberclaw, a colossal red-gold dragon with black horns and glowing scale seams, landing on a snowy mountain summit at night, a deer carcass dropping from her claws. [IMAGE STYLE]

**IMG S45 — She sees the smoke** · Ingredients: EmberFace
> Close-up of Emberclaw's scarred face as she turns toward smoke pouring from a cave entrance, her amber slit pupils narrowing. [IMAGE STYLE]

**IMG S46 — Tearing in** · Ingredients: Emberclaw
> Emberclaw ripping a narrow cave entrance wider with her huge black claws, rocks crashing down, smoke pouring out. [IMAGE STYLE]

**IMG S47 — Over the ruined nest** · Ingredients: EmberFace, Emberclaw, Nest
> Inside the smoky cavern, Emberclaw standing over the burned ruin of her nest, ash falling like snow, lowering her head to nudge an empty blackened hollow. [IMAGE STYLE]

**IMG S48 — The molten tear** · Ingredients: EmberFace
> Extreme close-up of Emberclaw's scarred left eye, a single tear of glowing molten light running down her red-gold scales and hissing on the stone below. [IMAGE STYLE]

**IMG S49 — Head snaps around** · Ingredients: EmberFace, Wren9
> Emberclaw's head snapping toward a dark corner of the cave where a small figure stands in the shadows, seen from behind the dragon. [IMAGE STYLE]

**IMG S50 — Wren holds the egg** · Ingredients: Wren9, Cinder0 ⚠️
> A small soot-covered girl with copper hair standing in a dark cave holding a glowing dragon egg tightly against her chest with both arms, the egg lighting her from below. [IMAGE STYLE]

**SAFE image:** a low angle from behind the girl, showing her small silhouette and the glowing egg in her arms, with the [IMAGE STYLE]

**IMG S51 — Fire builds** · Ingredients: EmberFace, Emberclaw
> Emberclaw rearing up in the cave, jaws open, fire building in her throat so that her neck and chest glow bright orange through the scales. [IMAGE STYLE]

**IMG S52 — Wren steps forward** · Ingredients: Wren9, Cinder0
> A small girl, seen from behind, stepping toward a colossal dragon and holding a glowing egg up above her head with both arms. [IMAGE STYLE]

**IMG S53 — Girl reflected in the eye** · Ingredients: EmberFace
> Extreme close-up of Emberclaw's amber eye with a tiny figure of a girl holding a glowing egg reflected in it. [IMAGE STYLE]

**IMG S54 — The fire fades** · Ingredients: EmberFace
> Emberclaw's throat and chest, the bright orange fire glow slowly fading back into dull embers under the scales. [IMAGE STYLE]

**IMG S55 — The breath** · Ingredients: EmberFace, Wren9, Cinder0
> Emberclaw lowering her enormous head until her nose is inches from a small girl holding a glowing egg, warm breath blowing the girl's copper hair back. Wide shot showing the huge size difference. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S44** · Start frame: IMG S44
> The colossal red-gold dragon with black horns lands heavily on a snowy mountain summit at night, snow bursting up, a deer carcass dropping from her claws. Low-angle wide shot. Sound: a ground-shaking impact, wings folding. [VIDEO STYLE]

**VID S45** · Start frame: IMG S45
> Close-up of the dragon's scarred face as she turns sharply toward smoke pouring from a cave entrance, her amber slit pupils narrowing. Sound: a low furious growl, then a mountain-shaking scream. [VIDEO STYLE]

**VID S46** · Start frame: IMG S46
> The dragon rips a narrow cave entrance wider with her huge black claws; rocks crash down and smoke pours out. Handheld shake. Sound: rock cracking, boulders falling. [VIDEO STYLE]

**VID S47** · Start frame: IMG S47
> Inside the smoky cavern the dragon stands over the burned ruin of her nest, ash falling like snow, and slowly lowers her head to nudge an empty blackened hollow. Slow push-in. Sound: complete silence except falling ash. [VIDEO STYLE]

**VID S48** · Start frame: IMG S48
> Extreme close-up of the dragon's scarred left eye; a single tear of glowing molten light runs down her red-gold scales and hisses as it hits the stone. Static camera. Sound: a soft hiss. [VIDEO STYLE]

**VID S49** · Start frame: IMG S49
> From behind the dragon, her head snaps toward a dark corner of the cave where a small figure stands in the shadows. Fast head turn. Sound: a sharp intake of breath like a furnace. [VIDEO STYLE]

**VID S50** · Start frame: IMG S50 ⚠️
> A small soot-covered girl with copper hair stands in a dark cave holding a glowing dragon egg tightly against her chest, trembling, the egg lighting her from below. Static medium shot. Sound: her shaky breathing. [VIDEO STYLE]

**SAFE video:** low angle from behind the girl: her small silhouette and the glowing egg in her arms, the dragon's huge (start frame: the SAFE image) [VIDEO STYLE]

**VID S51** · Start frame: IMG S51
> The dragon rears up, jaws open, fire building in her throat so that her neck and chest glow bright orange through the scales; smoke pours from her mouth. Low-angle shot. Sound: a rising furnace roar. [VIDEO STYLE]

**VID S52** · Start frame: IMG S52
> A small girl, seen from behind, steps toward the colossal dragon and holds a glowing egg up above her head with both arms. A small voice says: "I'm sorry. They took four. I only saved one." Wide shot. [VIDEO STYLE]

**VID S53** · Start frame: IMG S53
> Extreme close-up of the dragon's amber eye with a tiny figure of a girl holding a glowing egg reflected in it. The pupil slowly widens. Static macro. Sound: the furnace roar fading. [VIDEO STYLE]

**VID S54** · Start frame: IMG S54
> The dragon's throat and chest: the bright orange fire glow slowly fades back to dull embers under the scales. Slow tilt up. Sound: the fire dying down to a low rumble. [VIDEO STYLE]

**VID S55** · Start frame: IMG S55
> The dragon lowers her enormous head until her nose is inches from a small girl holding a glowing egg; her warm breath blows the girl's copper hair back. Wide shot showing the huge size difference. Sound: a long deep exhale, then a loud heartbeat from the egg and a crack. [VIDEO STYLE]

---

## SCENE 8 — HATCHING (20:00 – 22:30)

### 🖼️ Images (make these first)

**IMG S56 — The crack spreads** · Ingredients: Cinder0
> Macro close-up of a dark-red dragon egg shell with a crack of bright golden light spreading across it. [IMAGE STYLE]

**IMG S57 — Egg set down** · Ingredients: EmberFace, Cinder0
> Small hands setting a cracking glowing egg down on the stone between Emberclaw's two huge black-clawed front feet. [IMAGE STYLE]

**IMG S58 — Cinder emerges** · Ingredients: Cinder0, Nest
> The egg breaking open and Cinder, a newborn baby dragon with wet smoky charcoal-grey scales, an ember-orange belly, oversized wings, golden eyes and a white star mark on his forehead, tumbling out of the shell. [IMAGE STYLE]

**IMG S59 — Cinder walks to Wren** · Ingredients: Cinder0, Wren9
> Cinder, the newborn grey baby dragon with a white star on his forehead, tottering toward a small girl's lap, the girl seen from behind sitting on the cave floor. [IMAGE STYLE]

**IMG S60 — Sparks on her nose** · Ingredients: Cinder0, Wren9 ⚠️
> Close-up: Cinder curled in a girl's lap sneezing a tiny puff of sparks, one spark landing on the freckled nose of the laughing copper-haired girl. [IMAGE STYLE]

**SAFE image:** a close-up of Cinder in her arms sneezing sparks; her face is out of frame, only her hands and tunic visible. [IMAGE STYLE]

**IMG S61 — The tail ring** · Ingredients: Emberclaw, Cinder0, Wren9
> Wide shot from above: Emberclaw curling her enormous glowing tail in a full ring around a small girl and a baby dragon sitting on the cave floor. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S56** · Start frame: IMG S56
> Macro close-up of a dark-red dragon egg shell as a crack of bright golden light spreads across it. Static macro. Sound: shell cracking, a tiny squeak. [VIDEO STYLE]

**VID S57** · Start frame: IMG S57
> Small hands set a cracking glowing egg down on the stone between the dragon's two huge black-clawed front feet and pull back. Close-up. Sound: soft cracking. [VIDEO STYLE]

**VID S58** · Start frame: IMG S58
> The egg breaks open and a newborn baby dragon with wet smoky charcoal-grey scales, an ember-orange belly, oversized wings, golden eyes and a small white star mark on his forehead tumbles out, wobbles upright and shakes his head. Slow push-in. Sound: shell breaking, tiny squeaks. [VIDEO STYLE]

*(You already have a vidIQ test clip of this shot; compare the two.)*

**VID S59** · Start frame: IMG S59
> The newborn grey baby dragon with a white star on his forehead totters toward a small girl sitting on the cave floor, seen from behind, and climbs clumsily into her lap. Low angle. Sound: tiny claws on stone, a happy chirp, a girl's soft laugh. [VIDEO STYLE]

**VID S60** · Start frame: IMG S60 ⚠️
> Close-up: the baby dragon curled in a girl's arms sneezes a tiny puff of sparks; one spark floats up toward her freckled face and she laughs through tears and says: "Cinder. Your name's Cinder." Static close-up. [VIDEO STYLE]

**SAFE video:** close-up of the baby dragon in her arms sneezing sparks, her face out of frame, her laugh heard. (start frame: the SAFE image) [VIDEO STYLE]

**VID S61** · Start frame: IMG S61
> High overhead wide shot: the colossal dragon slowly curls her enormous glowing tail into a full ring around a small girl and a baby dragon sitting on the cave floor. Slow crane down. Sound: scales sliding on stone, a deep content rumble. [VIDEO STYLE]

---

## SCENE 9 — HARROW'S PRIZE (22:30 – 24:30)

### 🖼️ Images (make these first)

**IMG S62 — Eggs on the table** · Ingredients: Greyhallow, Nest
> Greyhallow castle courtyard in morning light: four glowing dark-red dragon eggs spilled from cloth sacks onto a heavy wooden table. [IMAGE STYLE]

**IMG S63 — Harrow lifts an egg** · Ingredients: Harrow
> Lord Aldric Harrow lifting a glowing dragon egg into the morning light, smiling coldly, his hawk ring visible. [IMAGE STYLE]

**IMG S64 — Shadow overhead** · Ingredients: Greyhallow
> Soldiers in the castle courtyard looking up in alarm as a huge dragon shadow passes over the stones. [IMAGE STYLE]

**IMG S65 — Circling high** · Ingredients: Emberclaw, Greyhallow
> Emberclaw circling high above the Greyhallow fortress against a grey sky, far out of range. [IMAGE STYLE]

**IMG S66 — The vault door** · Ingredients: Harrow
> Soldiers carrying glowing eggs down torch-lit stone stairs toward a heavy iron vault door carved with hawks, Lord Harrow watching. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S62** · Start frame: IMG S62
> A castle courtyard in morning light: four glowing dark-red dragon eggs spill from cloth sacks onto a heavy wooden table as soldiers gather around. Slow push-in. Sound: murmuring soldiers. [VIDEO STYLE]

**VID S63** · Start frame: IMG S63
> The lord lifts a glowing dragon egg into the morning light, turning it with a cold smile, his hawk ring visible. He asks: "And the girl?" A voice answers: "Burned with the nest, my lord." He says without looking up: "Pity. She poured well." Medium close-up. [VIDEO STYLE]

**VID S64** · Start frame: IMG S64
> Soldiers in the castle courtyard look up in alarm as a huge dragon shadow sweeps across the stones. Low-angle shot. Sound: distant wingbeats, gasps. [VIDEO STYLE]

**VID S65** · Start frame: IMG S65
> The colossal dragon circles high above the grey fortress in a wide slow arc against a grey sky. Extreme wide shot. Sound: distant wind and wingbeats. [VIDEO STYLE]

**VID S66** · Start frame: IMG S66
> Soldiers carry glowing eggs down torch-lit stone stairs toward a heavy iron vault door carved with hawks; the lord watches as the door swings shut. Sound: footsteps, then a heavy iron thud and a lock turning. [VIDEO STYLE]

---

## SCENE 10 — OLD MAEVE (24:30 – 27:30)

### 🖼️ Images (make these first)

**IMG S67 — Flight at dawn** · Ingredients: Emberclaw, Wren9, Cinder0
> Dawn over a hidden mountain valley: Emberclaw flying with a small girl, seen from behind, clinging to her black horns, a baby dragon tucked in her tunic. [IMAGE STYLE]

**IMG S68 — Landing at the hut** · Ingredients: Emberclaw, Valley
> Emberclaw landing beside a tiny moss-covered stone hut with smoke rising from its chimney, beside a clear lake. [IMAGE STYLE]

**IMG S69 — Maeve unafraid** · Ingredients: Maeve, Valley
> Old Maeve, the ancient woman with white braids, blue eyes and green shawls, stepping out of her hut leaning on her rune-carved staff, looking up at a dragon without fear, a knowing smile. [IMAGE STYLE]

**IMG S70 — The bow** · Ingredients: EmberFace, Maeve
> Emberclaw lowering her huge head toward Old Maeve in a gesture like a bow. [IMAGE STYLE]

**IMG S71 — Inside the hut** · Ingredients: Maeve, Wren9, Cinder0
> Inside a cosy stone hut lit by firelight, dried herbs hanging from the ceiling. Old Maeve sits by the fire across from a small girl wrapped in a blanket, seen from behind, a baby dragon asleep on her feet. [IMAGE STYLE]

**IMG S72 — Maeve close-up** · Ingredients: Maeve
> Close-up of Old Maeve's wrinkled face in firelight, her sharp blue eyes serious. [IMAGE STYLE]

**IMG S73 — The dragon in the doorway** · Ingredients: EmberFace
> Emberclaw's huge amber eye filling the open doorway of the stone hut, firelight reflected in it. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S67** · Start frame: IMG S67
> Dawn over a hidden mountain valley: the colossal red-gold dragon glides down with a small girl, seen from behind, clinging to her black horns, a baby dragon tucked in her tunic. Sweeping aerial tracking shot. Sound: rushing wind, wingbeats. [VIDEO STYLE]

**VID S68** · Start frame: IMG S68
> The dragon lands gently beside a tiny moss-covered stone hut with chimney smoke next to a clear lake; grass and mist ripple outward. Wide shot. Sound: wings folding, birdsong. [VIDEO STYLE]

**VID S69** · Start frame: IMG S69
> An ancient woman with white braids, sharp blue eyes and moss-green shawls steps out of the hut leaning on a rune-carved staff, looks up at the dragon without fear and smiles: "Eighty years I've waited for you to visit, old girl. And you bring me a child." Medium shot. [VIDEO STYLE]

**VID S70** · Start frame: IMG S70
> The dragon slowly lowers her huge head toward the old woman in a gesture like a bow. Side wide shot. Sound: a soft rumble. [VIDEO STYLE]

**VID S71** · Start frame: IMG S71
> Inside a cosy stone hut lit by firelight, dried herbs hanging from the ceiling, the old woman sits by the fire facing a small girl wrapped in a blanket, seen from behind, a baby dragon asleep on her feet. The old woman asks: "What did you do, girl?" A small voice answers: "I burned it." Static wide shot. [VIDEO STYLE]

**VID S72** · Start frame: IMG S72
> Close-up of the old woman's wrinkled face in firelight, her blue eyes serious. She leans forward and says: "Her fire is yours now. And your debt is hers. Four eggs, child." Slow push-in. Sound: the fire crackling. [VIDEO STYLE]

**VID S73** · Start frame: IMG S73
> The dragon's huge amber eye fills the open doorway of the stone hut, firelight reflected in it; it blinks slowly. Static camera. Sound: low drums would start here (add in edit). [VIDEO STYLE]

---

## SCENE 11 — EIGHT YEARS (27:30 – 30:30) — montage

### 🖼️ Images (make these first)

**IMG S74 — Stick sword** · Ingredients: Wren9, Maeve, Valley
> A young copper-haired girl, seen from the side and back, swinging a stick sword at a straw scarecrow in a meadow while Old Maeve watches, leaning on her staff. [IMAGE STYLE]

**IMG S75 — First flight crash** · Ingredients: Cinder0, Cinder8, Valley
> Cinder, a dog-sized young dragon with grey scales, an orange belly and a white star on his forehead, crash-landing clumsily into a mountain lake with a big splash. [IMAGE STYLE]

**IMG S76 — Reading the runes** · Ingredients: Wren9
> A girl of about 12 with copper hair, seen from behind, reading old parchment scrolls covered in dragon runes by candlelight. [IMAGE STYLE]

**IMG S77 — Fire lesson** · Ingredients: Emberclaw, Cinder0, Maeve
> Emberclaw teaching young Cinder to breathe fire in the valley; Cinder's small flame sets fire to a washing line, and Old Maeve chases him with a broom. [IMAGE STYLE]

**IMG S78 — Climbing the tail** · Ingredients: Wren17, Emberclaw
> A teenage copper-haired girl, seen from behind, climbing up Emberclaw's massive spined tail toward her back. [IMAGE STYLE]

**IMG S79 — Above the clouds** · Ingredients: Cinder0, Cinder8, Emberclaw
> Cinder, now horse-sized, grey with an orange belly, flying beside Emberclaw above a sea of clouds at sunrise. [IMAGE STYLE]

**IMG S80 — Wren at 17 on the cliff** · Ingredients: Wren17
> Wren at 17, tall, a long copper warrior's braid, a scar on her forearm, a dark green cloak, standing on the edge of a high cliff and whistling, the wind whipping her cloak. [IMAGE STYLE]

**IMG S81 — The leap** · Ingredients: Wren17, Cinder8, Cinder0
> Wren at 17 leaping off a cliff edge onto the back of Cinder, a horse-sized grey dragon with a white star on his forehead, as he rises from the valley below. [IMAGE STYLE]

**IMG S82 — Yearly vigil** · Ingredients: Emberclaw, Greyhallow
> Night: Emberclaw circling the Greyhallow fortress under the moon. [IMAGE STYLE]

**IMG S83 — Harrow watches** · Ingredients: Harrow, Greyhallow
> Lord Harrow, older and greyer, standing on the castle battlements at night watching a glowing dragon circle above, turning his hawk ring. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S74** · Start frame: IMG S74
> In a sunny meadow a young copper-haired girl, seen from the side and back, swings a stick sword at a straw scarecrow and misses while the old woman watches, leaning on her staff, shaking her head. Wide shot. Sound: a stick swishing, birdsong. [VIDEO STYLE]

**VID S75** · Start frame: IMG S75
> A dog-sized young grey dragon with an orange belly and a white star on his forehead flaps wildly and crash-lands into a mountain lake with a big splash. Wide comedic shot. Sound: frantic flapping, a splash. [VIDEO STYLE]

**VID S76** · Start frame: IMG S76
> A girl of about twelve with copper hair, seen from behind, reads old parchment scrolls covered in dragon runes by candlelight and turns a page. Static shot. Sound: paper rustling, candle flicker. [VIDEO STYLE]

**VID S77** · Start frame: IMG S77
> In the valley the big red-gold dragon breathes a small demonstration flame; the young grey dragon copies her, his little flame sets a washing line on fire, and the old woman chases him with a broom. Wide comedic shot. Sound: a puff of fire, a shout, flapping wings. [VIDEO STYLE]

**VID S78** · Start frame: IMG S78
> A teenage girl with a long copper braid, seen from behind, climbs hand over hand up the dragon's massive spined tail toward her back. Low-angle tracking shot. Sound: scales scraping, wind. [VIDEO STYLE]

**VID S79** · Start frame: IMG S79
> A horse-sized young grey dragon with an orange belly and a white star on his forehead glides beside the colossal red-gold dragon above a sea of clouds at sunrise. Aerial tracking shot. Sound: wind, slow wingbeats. [VIDEO STYLE]

**VID S80** · Start frame: IMG S80
> A 17-year-old young woman with a long copper warrior's braid, a scar on her forearm and a dark green cloak stands at the edge of a high cliff and whistles sharply, the wind whipping her cloak. Low-angle medium shot. Sound: a sharp whistle, strong wind. [VIDEO STYLE]

**VID S81** · Start frame: IMG S81
> The young woman leaps off the cliff edge as the horse-sized grey dragon with a white star on his forehead rises from the valley below; she lands on his back and they soar away. Dynamic wide shot. Sound: a whoop, a powerful wingbeat. [VIDEO STYLE]

**VID S82** · Start frame: IMG S82
> Night: the colossal red-gold dragon circles the grey fortress under the moon, torches flickering on the walls. Extreme wide shot. Sound: distant wingbeats. [VIDEO STYLE]

**VID S83** · Start frame: IMG S83
> The lord, older and greyer, stands on the battlements at night watching a glowing dragon circle above, slowly turning his hawk ring. Medium shot from behind him, then his face. Sound: wind on the walls. [VIDEO STYLE]

---

## SCENE 12 — THE HUNTER IN THE VALLEY (30:30 – 32:30)

### 🖼️ Images (make these first)

**IMG S84 — Skimming the river** · Ingredients: Wren17, Cinder8, Cinder0
> Golden sunset: Wren at 17 and Cinder flying low through a pine forest valley, skimming the river, Wren laughing. [IMAGE STYLE]

**IMG S85 — The watcher** · Ingredients: Brannoc
> Captain Brannoc, eight years older and greyer, half-hidden among trees on a ridge with a crossbow, watching the valley below. [IMAGE STYLE]

**IMG S86 — Recognition** · Ingredients: Brannoc
> Close-up of Brannoc's scarred face, his eyes widening in recognition. [IMAGE STYLE]

**IMG S87 — Kneeling before Harrow** · Ingredients: Brannoc, Harrow
> Night in the great hall: Brannoc kneeling before an older, greyer Lord Harrow, who sits on his chair. [IMAGE STYLE]

**IMG S88 — Turning the ring** · Ingredients: Harrow
> Close-up of Lord Harrow's hand slowly turning his gold hawk signet ring on his finger. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S84** · Start frame: IMG S84
> Golden sunset: the young woman with a copper braid rides the grey dragon low through a pine forest valley, skimming the river, water spraying, laughing. Fast tracking shot. Sound: rushing wind, water, laughter. [VIDEO STYLE]

**VID S85** · Start frame: IMG S85
> The scarred bald huntsman, eight years older and greyer, is half-hidden among trees on a ridge with his crossbow, watching the valley below, then slowly lowers the crossbow. Medium shot. Sound: forest birds. [VIDEO STYLE]

**VID S86** · Start frame: IMG S86
> Close-up of the huntsman's scarred face, his eyes widening in recognition as he whispers: "…the kitchen girl." Static close-up. [VIDEO STYLE]

**VID S87** · Start frame: IMG S87
> Night in the great hall: the huntsman kneels before the older, greyer lord on his chair and says: "She's alive, my lord. And she's riding a dragon." The lord leans forward. Wide shot. [VIDEO STYLE]

**VID S88** · Start frame: IMG S88
> Close-up of the lord's hand slowly turning his gold hawk signet ring, then his face as he says quietly: "Then the fifth egg survived. Find their cave." Slow push-in. Sound: a candle flame. [VIDEO STYLE]

---

## SCENE 13 — FINAL SCENE AND CLIFFHANGER (32:30 – 34:00)

### 🖼️ Images (make these first)

**IMG S89 — Sleeping in the ring** · Ingredients: Wren17, Cinder8, Emberclaw
> Night inside a cave: Wren at 17 asleep against Cinder's warm side, Emberclaw's glowing tail curled around them both. [IMAGE STYLE]

**IMG S90 — Emberclaw wakes** · Ingredients: EmberFace
> Emberclaw's eye opening in the dark; she lifts her head and sniffs the wind. [IMAGE STYLE]

**IMG S91 — Torches in the forest** · No ingredients
> Wide night shot from a high cave mouth: dozens of torches moving through a dark forest toward the mountain. [IMAGE STYLE]

**IMG S92 — The ballista** · No ingredients
> A huge wooden wagon pulled by oxen through a dark forest carrying a ballista, a giant crossbow loaded with a bolt the size of a tree trunk, soldiers with torches around it. [IMAGE STYLE]

**IMG S93 — Emberclaw at full height** · Ingredients: EmberFace, Emberclaw
> Emberclaw rising to her full height at the mouth of the cave at night, fire building in her chest and glowing through every scale, facing the valley. [IMAGE STYLE]

### 🎬 Videos (Frames to Video)

**VID S89** · Start frame: IMG S89
> Night inside a cave: the young woman sleeps against the grey dragon's warm side, the colossal red-gold dragon's glowing tail curled around them both, the glow between her scales pulsing slowly. Slow crane down. Sound: deep slow breathing. [VIDEO STYLE]

**VID S90** · Start frame: IMG S90
> The dragon's amber eye opens in the dark; she lifts her head and sniffs the wind, nostrils flaring. Close-up. Sound: a long sniff, a low growl. [VIDEO STYLE]

**VID S91** · Start frame: IMG S91
> Wide night shot from a high cave mouth: dozens of torches move through a dark forest toward the mountain. Locked-off camera. Sound: distant marching, wind. [VIDEO STYLE]

**VID S92** · Start frame: IMG S92
> A huge wooden wagon pulled by oxen creaks through a dark forest carrying a ballista, a giant crossbow loaded with a bolt the size of a tree trunk, soldiers with torches around it. Tracking shot. Sound: creaking wood, hooves, chains. [VIDEO STYLE]

**VID S93** · Start frame: IMG S93
> The colossal red-gold dragon rises to her full height at the cave mouth at night, facing the valley, fire building in her chest and glowing through every scale. Low-angle shot, slow push-in. Sound: a rising roar that cuts to silence. [VIDEO STYLE]

*(Cut to black and add "THE DRAGON'S WARD will continue…" in your editor.)*

---
## 5. Assembling the film

1. **Generate in scene order** and drop each keeper into Flow's Scenebuilder (or download and edit in CapCut /
   DaVinci Resolve / Premiere).
2. **Use EXTEND** where one action continues across two clips: S04, S30, S37, S47, S58→S59, S81 and S93 are good
   candidates.
3. **Use FRAMES with the last frame of the previous clip** when Ingredients mode changes a character's look between
   two connected shots.
4. **Lay the narration over the edit**, then trim clips to match it. Slow clips (landscapes, embers) can be slowed
   to 50–75% speed to fill narration.
5. **Add music last:** one orchestral score across the whole film, with the "Cinder theme" on solo cello at S58.
6. **Runtime:** 93 clips × 8 seconds is about 12–13 minutes of footage. To reach 30+ minutes, use 2–3 takes or
   extended clips for big moments, hold landscapes longer under narration, and slow emotional shots down.
