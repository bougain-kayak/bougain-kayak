# Bougain Kayak hero backgrounds

Created with the built-in image generator. The generated PNGs are in [masters](masters/). The source screenshots were captured locally before editing.

## Desktop first pass

References were [the original desktop hero](before-1440x900.png) and [the existing transparent hull](../public/images/hero/foreground-kayak.png).

Use case: photorealistic-natural. Produce ONE full-bleed 16:9 landscape photograph, maximum native resolution, target 2560 x 1440. Re-photograph the setting entirely. Reference 1 is a desktop screenshot for framing ONLY, reference 2 is the transparent kayak showing the matching camera perspective and low left light ONLY. Neither the kayak nor the website is to be in the output. Deliver just the unobstructed natural scene, edge to edge.

A quiet evening on the broad Alappuzha backwaters, Vembanad Lake, Kerala, India. A genuine, beautifully observed travel photographer's frame, taken facing forward from 70 cm over the lake surface, seated perspective, level horizon, 26 mm full frame, natural unprocessed color and dynamic range. Waterline at 51-52 percent down the image. A very low, flat, broken line of distant Kerala vegetation receding into humid air, some recognizable but small uneven coconut palms rising above the thickets especially toward the right, gaps in the distance, no elevation whatsoever. Lots of open lake. The foreground is entirely calm freshwater. Fine irregular wind ripples in patches and subtle crossing undulations of varying scale, textured but peaceful, getting very fine in the distance. Deep slate blue-grey, muted grey-green and warm reflected sky, with a narrow irregular trail of warm sun glints broken by tiny ripples on the left. Strong natural raking light from left to match the reference hull. No large waves.
A small pale, softly exposed round solar disc at 22 percent from left and about 46 percent down, just clear of the treeline behind a thin veil of coastal humidity. Gradual natural highlight rolloff to peach, pale amber and soft apricot toward the horizon, dusty medium blue and soft slate lavender-grey high sky with a few asymmetrically scattered patches of real tropical evening clouds with subtle warm edges. Keep upper middle quiet, medium toned and uncluttered, including at 30% down. Restrained color, authentic evening exposure, subtle distance softness, natural fine photographic detail. The reference's oversaturated orange, dramatic grading, mountains, birds and ocean waves must all disappear.
Strictly EMPTY water and sky. No kayak, canoe, paddle, hands, people, boat, wakes, birds, mountains, islands with hills, buildings, resort, frame, graphics, lettering, UI, logo or watermark. No fantasy sun, flare, HDR, neon, heavy purple, magenta, huge reflection, excessive sharpening, fake depth of field, repetitive waves, CGI, illustration, rendered or painted look.

## Desktop refinement

The first pass was the input for [the selected desktop master](masters/desktop.png).

Use case: photorealistic-natural. Edit this Kerala backwaters photograph for a slightly lower camera aim, keeping this beautiful natural exposure and the atmosphere. Output a single 4K wide landscape 3840x2160 photograph, 16:9 at highest available resolution and fidelity. Reframe the scene so the waterline bisects the frame at EXACTLY HALF HEIGHT. Show more of the near water below and a little less sky. Keep the sun above the tree line, at x=23%, y=45%, a small circular solar disk softened by haze. Keep the same quiet Vembanad Lake near Alappuzha, same low coconut palm shore, gaps, peach clouds, subdued dusty slate blue-grey sky slightly deeper medium toned in the upper middle, same light raking from left. Optimize for documentary photographic realism. Make fine shadow detail in the palms and the natural variations in water texture read like a real photograph by a professional travel photographer. Calm freshwater with subtly varying patches of fine capillary ripples and occasional low, longer undulations, broken path of glints across the water. No blur or oil paint smoothing. Camera 70 cm above the water, full frame, 26 mm lens. No strong color grading. No boats, no kayaks, no people, no paddles, no birds or hills, no flare, no interface, no lettering, no watermark. Full bleed.

## Portrait reframe

Inputs were [the selected desktop master](masters/desktop.png) and [the original mobile hero](before-390x844.png). This produced [the wider portrait master](masters/tablet.png) used for tablets.

Use case: photorealistic-natural, photographic reframing and vertical outpainting. Deliver ONE very tall narrow 9:20 portrait photograph, target 1440 x 3200, maximum native resolution. Reference 1 is the exact photograph to reframe and extend vertically. Reference 2 (mobile screenshot) is only for how much empty sky and water space to leave. Ignore all its colors and scenery, all of its text and objects. Output just the clean, unobstructed backwater scene from reference 1.

Same photographer in the same place on Vembanad Lake, Alappuzha, Kerala, same instant, turning the 26mm camera into portrait orientation 70cm above water. Preserve the photographic identity of reference 1 as closely as possible. Extend the quiet dusty grey-blue sky upwards to take a little more than the upper half of the frame, and gently rippled lake water downwards. Keep the small warm white sun to the LEFT at 26% of the image width and 52% of the height. Place the flat distant shoreline 56% down the frame, slightly below the middle. Keep the same natural palm clusters, gaps, warm hazy low light through the thin wisps of clouds, peach-edged broken cloud formations, exposure, white balance and subtle atmosphere of the supplied landscape. Leave the top 40 percent clean and quiet medium slate-blue, a few wisps toward edges. Maintain same deep muted blue-green grey rippled water with broken warm sun glints on left. Continuous open freshwater below horizon to bottom edge, realistic fine small undulations, no distracting objects. Preserve the original photograph's natural texture and realism, no stretching. NOT a screenshot: strictly no text, no graphic design, no UI, no logo, no border, no boats, no kayak, no people, no paddle, no birds, no hills, no mountains or structures, no artificial glow, HDR, oversaturation, neon orange, magenta, excessive contrast, no artificial lens effects or painted textures. No comparison panels, just the one tall edge-to-edge photo.

## Phone outpainting

The wider portrait master provided the reference for [the tall phone master](masters/mobile.png).

Outpaint this exact photograph into a much TALLER and NARROWER full screen smartphone wallpaper. Portrait 9:20 aspect ratio, width 1440 height 3200, more than twice as tall as wide. Full bleed. Make the image taller by extending the natural water at bottom and extending the sky at top. Add more water than sky so the horizon sits only very slightly below the vertical middle of the frame, at 55% of total height from top, with small sun at 26% from left and 52% from top. Preserve exactly the supplied image's scene across the middle: same sun and clouds, low distant coconut palm shoreline and gaps of Kerala backwaters, warm light reflecting on left on rippled slate water. Keep fine photographic detail and same color balance throughout. No new objects. No people, kayak, birds, boats, hills, lens flare, UI, text or watermark. Just the same realistic photograph extended to extra tall portrait phone format 9:20.

## Production exports

The requested native sizes in these prompts exceeded the generator's output. All three exports retain native pixel density. WebP quality was 94 with smart chroma subsampling. No color filters were applied.

| Version | Master size | Export rectangle, x and y from top left | WebP bytes |
|---|---|---|---|
| Desktop | 1672 x 941 | Full image | 283,366 |
| Mobile | 709 x 2216 | 702 x 1560 at 0, 302 | 157,908 |
| Portrait tablet | 1064 x 1478 | 1064 x 1330 at 0, 148 | 191,338 |
