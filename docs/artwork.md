# 首页视觉素材

背景和月亮由内置 ImageGen 生成，再用 cwebp 转码。页面只读取本地资源。黄道刻度、十二星座符号、星轨和光点由 `assets/sky.js` 绘制。首页的月亮是装饰，报告中的月相另行计算。

## 星空背景

[`assets/media/night.webp`](../assets/media/night.webp) 使用质量参数 90。原始提示词如下。

```text
A single very wide 16:10 landscape, full-bleed dark romantic celestial night sky for a luxury astrology app, a background plate ONLY. An exquisite hand-painted cinematic skyscape, rich deep midnight ink blue and slightly desaturated Prussian navy. Innumerable very fine pinpoints of stars in varying luminosities with a few brighter champagne-colored glints, and a gauzy subtly luminous band of dusty blue Milky Way nebula drifting diagonally up from the middle left edge toward the top center, with intricate edges and depths of interstellar dust. Dreamlike piles of voluminous nocturnal cumulus clouds growing in from the bottom LEFT corner, a few from bottom right trailing off into soft mist along the very bottom edge, as in a romantic oil painting, dark shadowy royal indigo clouds with delicate, narrow champagne-gold and dusty rose moonlit rim highlights, finely textured and detailed. Dramatic, subtly grainy velvet and gold dust, serene, mysterious, ethereal. Restrained contrast. Keep 80 percent of the frame as dark starry sky, dark open center, darker sky on the right. No extreme bright areas. No moon, no sun, no planets, no symbols, no lines, no geometric design, no shapes, no text, no diagram, no typography, no figures, no land or water or buildings, no UI, no border. Just sky from edge to edge.
```

## 弦月

[`assets/media/moon.webp`](../assets/media/moon.webp) 使用质量参数 92。原始提示词如下。

```text
Square composition. Full view of a SINGLE elegant realistic crescent moon suspended in pitch black space, absolutely centered astronomical fine art macro photograph. The moon's whole circular disk fills about 80 percent of the image width, not cropped. The lit crescent is on the LOWER LEFT side, its two tapering fine tips point up and toward the right. Gorgeous pale luminous warm champagne cream with delicate gold highlights and exquisitely sharp richly detailed craters, dappled softly gilded markings with fine light catching mountain edges, the texture of a real moon. Contrast against an almost black unlit portion very subtly visible in faint earthshine. A thin, exceptionally gentle diffusion halo along the lit edge. A crescent about 25% illuminated by the sun. Dreamy, timeless, luxurious celestial still life. Pure uniform solid pitch BLACK #000000 background, entirely empty. No stars, planets, text, clouds, face, decorations, frame or lens flares.
```
