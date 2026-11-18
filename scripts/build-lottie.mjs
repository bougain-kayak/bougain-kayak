/**
 * Writes the four step animations used in chapter 05 of the landing page.
 *
 *   node scripts/build-lottie.mjs
 *
 * They are drawn here, in the brand colours, rather than downloaded, so there
 * is nothing to license and they can be retuned. Each is a three-second loop
 * on a 200 x 200 canvas. To use an animation from elsewhere instead, drop its
 * JSON over the matching file in src/assets/lottie.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "assets", "lottie");
const FPS = 30;
const END = 90;

const hex = (value) => [1, 3, 5].map((at) => parseInt(value.slice(at, at + 2), 16) / 255).concat(1);
const ROSE = hex("#a82748");
const DEEP = hex("#4d0f21");
const PINK = hex("#fcb2c5");
const WHITE = hex("#ffffff");

/* ---------- Properties ---------- */

const fixed = (k) => ({ a: 0, k });
const EASE = { o: { x: [0.42], y: [0] }, i: { x: [0.58], y: [1] } };
const LINEAR = { o: { x: [0.167], y: [0.167] }, i: { x: [0.833], y: [0.833] } };

/** `frames` is a list of [time, value]; every span uses the same easing. */
const moving = (frames, ease = EASE) => ({
  a: 1,
  k: frames.map(([t, value], index) => {
    const s = Array.isArray(value) ? value : [value];
    return index === frames.length - 1 ? { t, s } : { t, s, ...ease };
  }),
});

/* ---------- Shapes ---------- */

const fill = (colour, opacity = 100) => ({ ty: "fl", c: fixed(colour), o: fixed(opacity), r: 1 });
const stroke = (colour, width, opacity = fixed(100)) => ({
  ty: "st",
  c: fixed(colour),
  o: opacity,
  w: fixed(width),
  lc: 2,
  lj: 2,
});
const rect = (x, y, w, h, r = 0) => ({ ty: "rc", d: 1, p: fixed([x, y]), s: fixed([w, h]), r: fixed(r) });
const ellipse = (x, y, w, h = w) => ({ ty: "el", d: 1, p: fixed([x, y]), s: fixed([w, h]) });
const trim = (start, end) => ({ ty: "tm", s: start, e: end, o: fixed(0), m: 1 });

/** A polyline, or a smooth curve when `smooth` gives a tangent length. */
const path = (points, { closed = false, smooth = 0 } = {}) => ({
  ty: "sh",
  ks: fixed({
    c: closed,
    v: points,
    i: points.map(() => [-smooth, 0]),
    o: points.map(() => [smooth, 0]),
  }),
});

/** A curve with an explicit pair of tangents per point: [x, y, inX, inY, outX, outY]. */
const curve = (nodes, closed = false) => ({
  ty: "sh",
  ks: fixed({
    c: closed,
    v: nodes.map(([x, y]) => [x, y]),
    i: nodes.map((node) => [node[2] ?? 0, node[3] ?? 0]),
    o: nodes.map((node) => [node[4] ?? 0, node[5] ?? 0]),
  }),
});

const group = (items, transform = {}) => ({
  ty: "gr",
  it: [
    ...items,
    {
      ty: "tr",
      p: transform.p ?? fixed([0, 0]),
      a: transform.a ?? fixed([0, 0]),
      s: transform.s ?? fixed([100, 100]),
      r: transform.r ?? fixed(0),
      o: transform.o ?? fixed(100),
      sk: fixed(0),
      sa: fixed(0),
    },
  ],
});

let layerIndex = 0;
/** A shape layer. Its origin is the centre of the canvas unless moved. */
const layer = (name, shapes, transform = {}) => ({
  ddd: 0,
  ind: (layerIndex += 1),
  ty: 4,
  nm: name,
  sr: 1,
  ks: {
    o: transform.o ?? fixed(100),
    r: transform.r ?? fixed(0),
    p: transform.p ?? fixed([100, 100, 0]),
    a: transform.a ?? fixed([0, 0, 0]),
    s: transform.s ?? fixed([100, 100, 100]),
  },
  ao: 0,
  shapes,
  ip: 0,
  op: END,
  st: 0,
  bm: 0,
});

/** Layers are listed front to back. */
const animation = (name, layers) => ({
  v: "5.7.4",
  fr: FPS,
  ip: 0,
  op: END,
  w: 200,
  h: 200,
  nm: name,
  ddd: 0,
  assets: [],
  layers,
});

const bob = (amount) =>
  moving([
    [0, [100, 100, 0]],
    [45, [100, 100 - amount, 0]],
    [90, [100, 100, 0]],
  ]);

/* ---------- 01 Tell us when: a calendar, and the day being ticked ---------- */

const calendar = animation("Tell us when", [
  layer(
    "tick",
    [
      group([
        path([
          [-20, 16],
          [-6, 30],
          [22, 2],
        ]),
        trim(
          fixed(0),
          moving([
            [0, 0],
            [14, 0],
            [34, 100],
            [78, 100],
            [88, 0],
            [90, 0],
          ]),
        ),
        stroke(ROSE, 9),
      ]),
    ],
    { p: bob(5) },
  ),
  layer(
    "rings",
    [
      group([rect(-26, -50, 9, 26, 4.5), fill(DEEP)]),
      group([rect(26, -50, 9, 26, 4.5), fill(DEEP)]),
    ],
    { p: bob(5) },
  ),
  layer(
    "page",
    [
      group([rect(0, -27, 96, 16, 8), fill(ROSE)]),
      group([rect(0, 6, 116, 100, 18), fill(WHITE), stroke(ROSE, 6)]),
    ],
    { p: bob(5) },
  ),
  layer("shadow", [group([ellipse(0, 78, 96, 12), fill(ROSE, 14)])], {
    s: moving([
      [0, [100, 100, 100]],
      [45, [86, 100, 100]],
      [90, [100, 100, 100]],
    ]),
  }),
]);

/* ---------- 02 Briefing and jacket: a lifebuoy, turning as it floats ---------- */

// Four rose bands on a pink ring. A quarter turn brings it back to itself.
const bands = [0, 90, 180, 270].map((angle) =>
  group([rect(0, -47, 22, 30, 3), fill(ROSE)], { r: fixed(angle) }),
);

const buoy = animation("Briefing and jacket", [
  layer("bands", bands, {
    p: bob(6),
    r: moving(
      [
        [0, 0],
        [90, 90],
      ],
      LINEAR,
    ),
  }),
  layer("ring", [group([ellipse(0, 0, 94), stroke(PINK, 30)]), group([ellipse(0, 0, 94), stroke(WHITE, 34)])], {
    p: bob(6),
  }),
  layer("ripple", [group([ellipse(0, 0, 150), stroke(ROSE, 3)])], {
    s: moving([
      [0, [70, 70, 100]],
      [90, [128, 128, 100]],
    ]),
    o: moving([
      [0, 0],
      [20, 40],
      [90, 0],
    ]),
  }),
]);

/* ---------- 03 Calm water: a kayak riding gentle waves ---------- */

// One wavelength is 60 wide, so sliding the row by 60 loops without a seam.
const wave = (y) =>
  path(
    Array.from({ length: 9 }, (_, index) => [-180 + index * 60, y + (index % 2 ? 7 : -7)]),
    { smooth: 22 },
  );
const slide = (from, to) =>
  moving(
    [
      [0, [100 + from, 100, 0]],
      [90, [100 + to, 100, 0]],
    ],
    LINEAR,
  );

const kayak = animation("Calm water", [
  layer("front wave", [group([wave(52), stroke(ROSE, 5)])], { p: slide(0, -120) }),
  layer(
    "kayak",
    [
      // paddle
      group([
        path([
          [-34, -52],
          [30, 6],
        ]),
        stroke(DEEP, 5),
      ]),
      group([ellipse(-38, -56, 12, 20), fill(DEEP)], { r: fixed(-42), p: fixed([-38, -56]), a: fixed([-38, -56]) }),
      // paddler
      group([ellipse(0, -44, 22), fill(DEEP)]),
      group([rect(0, -16, 26, 36, 11), fill(PINK), stroke(ROSE, 5)]),
      // hull
      group([
        curve(
          [
            [-78, 6, 0, 0, 26, 30],
            [78, 6, -26, 30, 0, 0],
          ],
          true,
        ),
        fill(ROSE),
      ]),
    ],
    {
      p: moving([
        [0, [100, 112, 0]],
        [45, [100, 104, 0]],
        [90, [100, 112, 0]],
      ]),
      r: moving([
        [0, -4],
        [45, 4],
        [90, -4],
      ]),
    },
  ),
  layer("back wave", [group([wave(40), stroke(PINK, 5)])], { p: slide(-60, 0) }),
]);

/* ---------- 04 Tea on the bank: a cup, and steam coming off it ---------- */

const steam = (x, delay) =>
  layer(
    "steam",
    [
      group([
        curve([
          [x, -26, 0, 0, -12, -10],
          [x, -48, 12, 10, 12, -10],
          [x, -70, -12, 10, 0, 0],
        ]),
        stroke(ROSE, 6),
      ]),
    ],
    {
      p: moving(
        [
          [0, [100, 108, 0]],
          [delay, [100, 108, 0]],
          [delay + 60, [100, 88, 0]],
          [90, [100, 88, 0]],
        ].filter(([t], index, all) => index === 0 || t > all[index - 1][0]),
        LINEAR,
      ),
      o: moving(
        [
          [0, 0],
          [delay, 0],
          [delay + 18, 85],
          [delay + 60, 0],
          [90, 0],
        ].filter(([t], index, all) => index === 0 || t > all[index - 1][0]),
        LINEAR,
      ),
    },
  );

const tea = animation("Tea on the bank", [
  steam(-22, 0),
  steam(4, 12),
  steam(28, 26),
  layer("cup", [
    // bowl (items listed first are drawn on top)
    group([
      curve(
        [
          [-52, 0, 0, 0, 0, 0],
          [52, 0, 0, 0, 0, 44],
          [10, 62, 26, 0, 0, 0],
          [-10, 62, 0, 0, -26, 0],
          [-52, 0, 0, 44, 0, 0],
        ],
        true,
      ),
      fill(WHITE),
      stroke(ROSE, 6),
    ]),
    // tea
    group([rect(0, 5, 86, 7, 3.5), fill(PINK)]),
    // handle, behind the bowl so only its outer half shows
    group([ellipse(52, 26, 34, 30), stroke(ROSE, 7)]),
    // saucer
    group([rect(0, 76, 132, 9, 4.5), fill(ROSE)]),
  ]),
]);

mkdirSync(OUT, { recursive: true });
for (const [file, data] of Object.entries({ calendar, buoy, kayak, tea })) {
  writeFileSync(join(OUT, `${file}.json`), `${JSON.stringify(data)}\n`);
  console.log(`wrote src/assets/lottie/${file}.json`);
}
