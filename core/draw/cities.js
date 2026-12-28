const times = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0z`;
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const grid = (x, y, columns, rows, [w, h], [dx, dy]) => times(columns * rows, (i) => box(x + (i % columns) * dx, y + Math.floor(i / columns) * dy, w, h));
const aroundWheel = (x, y, r, count, draw) => times(count, (i) => {
  const angle = (i * 2 * Math.PI) / count;
  return draw(+(x + r * Math.cos(angle)).toFixed(1), +(y + r * Math.sin(angle)).toFixed(1));
});
const wheel = (x, y, r, spokes) => ({
  line: disc(x, y, r) + disc(x, y, r - 3) + aroundWheel(x, y, r - 3, spokes, (ex, ey) => `M${x} ${y}L${ex} ${ey}`) + `M${x - r * 0.38} 0L${x} ${y}L${x + r * 0.38} 0`,
  main: disc(x, y, 3) + aroundWheel(x, y, r + 0.6, spokes * 2, (ex, ey) => disc(ex, ey, 1.9)),
});
const eaves = (x, y, half, rise) => `M${x - half} ${y - 2}Q${x - half * 0.6} ${y - 2} ${x - half * 0.5} ${y - rise}H${x + half * 0.5}Q${x + half * 0.6} ${y - 2} ${x + half} ${y - 2}L${x + half * 0.9} ${y}H${x - half * 0.9}z`;

const london = {
  row: { width: 190, height: 18, path: "h10l8 -8 8 8h12v-7h20v-5h4v5h10v9h14l7 -7 7 7v-4h22v-6h16v9h8l9 -9 9 9h14v-5h12v4z" },
  landmarks: [
    { width: 36, main: "M3 0L16 -110L18 -116L19.5 -108L33 0z", seam: "M18 -98L14 0M18.6 -84L24 0" },
    {
      width: 128,
      main: "M0 0v-24h9V0zM119 0v-24h9V0zM0 -15h128v5H0zM27 0v-8h26V0zM75 0v-8h26V0zM49 -46h30v3H49zM49 -40h30v2H49z"
        + [31, 79].map((x) => `M${x + 1} 0v-50h-1v-3h18v3h-1V0zM${x + 2} -53l7 -22 7 22zM${x} -53l2 -11 2 11zM${x + 14} -53l2 -11 2 11z`).join(""),
      line: "M9 -21Q23 -23 31 -46M119 -21Q105 -23 97 -46M15 -23v8M21 -28v13M26 -35v20M113 -23v8M107 -28v13M102 -35v20",
      gap: "M37 -15v-8a3 3 0 0 1 6 0v8zM85 -15v-8a3 3 0 0 1 6 0v8zM37.5 -34h5v7h-5zM85.5 -34h5v7h-5z",
    },
    {
      width: 34,
      accent: "M0 -3v-19a3 3 0 0 1 3 -3h28a3 3 0 0 1 3 3v19z",
      gap: grid(3, -21.5, 4, 2, [5.6, 5], [7.2, 9]),
      main: disc(8, -3, 3.2) + disc(26, -3, 3.2),
    },
    {
      width: 118,
      main: `M4 0v-56H2v-19h20v19h-2v32h78v-28h18V0zM4 -75v-5h16v5zM3 -80L12 -106L21 -80zM11.4 -104v-9h1.2v9zM52 -24l6 -28 6 28z${times(7, (i) => `M${25 + i * 10.5} -24l1.8 -8 1.8 8z`)}M98 -52l1.8 -9 1.8 9zM112.4 -52l1.8 -9 1.8 9z`,
      gap: disc(12, -65.5, 6.4),
      seam: `M8 -4v-48M12 -4v-48M16 -4v-48${times(7, (i) => `M${27 + i * 10.5} -4v-14`)}M103 -6v-40M107 -6v-40M111 -6v-40`,
      line: "M12 -70v4.5l3.2 1.6M107 -52v-17",
      accent: "M107 -69h9v5h-9z",
    },
    { width: 80, ...wheel(40, -43, 38, 10) },
    {
      width: 92,
      main: "M6 0v-26h80V0zM32 -26v-16h28v16zM30 -42h32v-2H30zM31 -44a15 17 0 0 1 30 0zM43 -60v-7h6v7zM43.5 -67l2.5 -9 2.5 9zM8 -26v-13h10v13zM8.5 -39l4.5 -13 4.5 13zM74 -26v-13h10v13zM74.5 -39l4.5 -13 4.5 13z",
      seam: `${times(6, (i) => `M${35 + i * 4.4} -28v-12`)}${times(9, (i) => `M${14 + i * 8} -4v-17`)}M46 -46v-13M39 -46q1 -8 5 -12M53 -46q-1 -8 -5 -12`,
    },
    {
      width: 28,
      main: "M3 0C-2 -26 2 -60 14 -80C26 -60 30 -26 25 0z",
      seam: "M1.5 -12Q16 -28 20 -68M1 -32Q12 -46 16 -76M6 0Q24 -18 25.5 -46M26.5 -12Q12 -28 8 -68M27 -32Q16 -46 12 -76M22 0Q4 -18 2.5 -46",
    },
  ],
};

const newYork = {
  row: { width: 214, height: 26, path: "h12v-14h14v-10h12v20h10v-22h16v30h12v-18h10v-14h12v24h14v-10h12v-16h8v-6h8v26h16v-12h14v18h12v-20h16v10h16v14z" },
  landmarks: [
    {
      width: 34,
      main: `M4 0v-9h26V0zM8 -9v-20h18v20zM6.5 -29v-3h21v3zM12 -32C11 -45 12 -53 14 -58h8C24.5 -52 25 -44 23.5 -32z${disc(18, -62, 3.6)}M13 -54L8.4 -77h2.8L17 -58zM6.8 -77h6l-1.4 -4h-3.2zM21 -56l6 2-3 11-5 -2z`,
      line: "M15.2 -64.5l-4 -3.5M16.5 -65.8l-2 -5M18.3 -66.3v-5.5M20 -65.8l2 -5M21.3 -64.5l4 -3.5",
      accent: "M9.8 -93c-4.5 5 -3.5 11 0 12c3.5 -1 4.5 -7 0 -12z",
    },
    { width: 34, main: "M2 0v-10L7 -96h20l5 86V0zM16.3 -96v-22h1.4v22z", seam: "M2 -10L17 -96L32 -10M9.5 -8L7.5 -90M24.5 -8L26.5 -90" },
    {
      width: 164,
      main: `M0 -19h164v4H0z${[40, 106].map((x) => `M${x} 0v-62h-1v-4h20v4h-1V0z`).join("")}`,
      gap: [40, 106].map((x) => `M${x + 3} -19v-26q2.6 -7 5.2 0v26zM${x + 9.8} -19v-26q2.6 -7 5.2 0v26z`).join(""),
      line: `M0 -22Q30 -26 40 -64M58 -64Q82 -6 106 -64M124 -64Q134 -26 164 -22${[[10, 24], [18, 28], [26, 35], [33, 45], [64, 50], [70, 41], [76, 36.5], [82, 35], [88, 36.5], [94, 41], [100, 50], [131, 45], [138, 35], [146, 28], [154, 24]].map(([x, top]) => `M${x} ${-top}V-19`).join("")}`,
    },
    {
      width: 44,
      main: "M0 0v-30h6v-14h4v-44h4v-6h3v-6h3v-8h4v8h3v6h3v6h4v44h4v14h6V0zM21.3 -108v-10h1.4v10z",
      seam: "M14.5 -4v-82M18.2 -4v-92M22 -4v-98M25.8 -4v-92M29.5 -4v-82M5 -4v-22M39 -4v-22",
    },
    {
      width: 42,
      accent: "M2 -4v-6q0 -2.5 3 -3l6 -1 5 -6h13l6 6 4 1q2 .5 2 3v6z",
      gap: "M14.5 -14l3.5 -4h4v4zM24 -18h4l4 4h-8z",
      main: `${disc(11, -4, 3.6)}${disc(32, -4, 3.6)}M18.5 -20v-3h7v3z${times(6, (i) => box(5 + i * 5, -10 + (i % 2) * 2, 2.5, 2))}`,
    },
    {
      width: 34,
      main: "M0 0v-44h5v-30h24v30h5V0zM5 -74c0 -9 3 -11 5 -15c2.5 -5 5 -9 6.5 -28h1c1.5 19 4 23 6.5 28c2 4 5 6 5 15z",
      seam: "M8 -75a9 11 0 0 1 18 0M10.5 -83a6.5 8 0 0 1 13 0M13 -91a4 6 0 0 1 8 0M12 -4v-66M17 -4v-66M22 -4v-66",
    },
    {
      width: 34,
      main: "M0 0v-40h34V0zM8 -48v-14h18v14zM6.5 -62L17 -70L27.5 -62z",
      line: "M10 -40v-8M24 -40v-8M10 -40l14 -8M24 -40l-14 -8",
      seam: "M8 -52h18M8 -58h18",
      gap: grid(5, -34, 4, 4, [3.5, 4.5], [7, 8]),
    },
  ],
};

const tokyo = {
  distance: { width: 360, shift: -44, path: "M0 0C80 -10 134 -56 164 -96h32C226 -56 280 -10 360 0z", snow: "M164 -96h32q8 11 18 22l-9 -4-8 11-9 -10-9 13-9 -12-9 9-7 -10-14 3q14 -12 24 -22z" },
  row: { width: 200, height: 20, path: "h10v-12h12v6h10v-18h10v-4h6v4h6v20h12v-8h14v-10h10v12h12v8h10v-16h14v-6h10v16h12v-10h14v12h12v-8h12v10h14v4z" },
  landmarks: [
    {
      width: 26,
      main: "M4 0L10.5 -90h5L22 0zM5.5 -70h15l-2.5 8h-10zM7.5 -84h11l-2 5h-7zM12.2 -90v-28h1.6v28z",
      seam: "M7 -10L18 -26M19 -10L8 -26M9 -32L17 -48M17 -32L9 -48",
    },
    {
      width: 52,
      main: "M0 0v-44h10v-28h3v-8h8v8h3v28h4v-28h3v-8h8v8h3v28h10V0z",
      seam: "M13.5 -4v-66M17 -4v-72M20.5 -4v-66M31.5 -4v-66M35 -4v-72M38.5 -4v-66M5 -4v-36M47 -4v-36",
    },
    {
      width: 50,
      main: `${times(5, (i) => eaves(25, -9 - i * 12, 24 - i * 2.6, 6) + box(25 - 12 + i * 1.3, -9 - i * 12, 24 - i * 2.6, 9))}M24.3 -61v-18h1.4v18z${disc(25, -69, 1.8)}`,
      seam: times(5, (i) => `M${15 + i * 1.3} ${-4.5 - i * 12}H${35 - i * 1.3}`),
    },
    {
      width: 50,
      accent: "M0 -43q25 6 50 0l-1 6q-24 4 -48 0zM5 -31h40v4H5zM9 0l2.5 -38h4.5L14 0zM36 0L34 -38h4.5L41 0zM23.5 -37h3v7h-3z",
    },
    {
      width: 60,
      accent: "M3 0C16 -18 24 -50 27.5 -88h5C36 -50 44 -18 57 0h-9C43 -9 37 -13 30 -13S17 -9 12 0zM29.2 -88v-28h1.6v28z",
      light: "M19.5 -46h21v6h-21zM25 -72h10v4H25z",
      seam: "M14 -13L37 -26M46 -13L23 -26M21 -28L38 -38M39 -28L22 -38M24.5 -49L34 -58M35.5 -49L26 -58M26 -60L33 -67M34 -60L27 -67",
    },
    {
      width: 30,
      main: "M3 0C0 -30 6 -66 15 -86C24 -66 30 -30 27 0z",
      seam: "M3 -10Q18 -40 16 -80M27 -10Q12 -40 14 -80M2.5 -30Q12 -50 13 -76M27.5 -30Q18 -50 17 -76M9 0Q22 -20 25.5 -46M21 0Q8 -20 4.5 -46",
    },
    {
      width: 126,
      light: "M0 -3v-13h86c14 0 28 5 38 10c2.5 1.5 2 3 -1 3z",
      main: `M0 -3h123l-3 3H0z${times(10, (i) => box(5 + i * 7.4, -13, 4, 3.4))}M88 -13.5q9 0 16 4H90z`,
      accent: "M0 -7.5h118l3 1.6H0z",
    },
  ],
};

const paris = {
  row: { width: 173, height: 20, path: "l3 -9h7v-6h4v6h17v-6h4v6h6l3 9l3 -11h9v-6h4v6h24l3 11l3 -9h12v-7h5v7h12v-7h4v7h5l3 9l3 -10h8v-6h4v6h22l5 10z" },
  landmarks: [
    {
      width: 58,
      main: "M3 0v-34H1v-4h56v4h-2V0H38v-17a9 9 0 0 0 -18 0V0zM5 -38v-9h48v9zM3.5 -47v-2.5h51v2.5z",
      seam: "M8 -29h8M42 -29h8M8 -8h8v-14H8zM42 -8v-14h8v14zM8 -42.5h42",
    },
    {
      width: 88,
      main: "M0 0l10 -9h68l10 9zM16 -9v-20h56v20zM33 -29v-11h22v11zM33 -40C33 -57 39 -62 44 -70C49 -62 55 -57 55 -40zM42.8 -69v-8h2.4v8zM17 -29v-6h12v6zM17 -35c0 -9 3.5 -12 6 -17c2.5 5 6 8 6 17zM59 -29v-6h12v6zM59 -35c0 -9 3.5 -12 6 -17c2.5 5 6 8 6 17z",
      gap: "M30 -9v-8a3 3 0 0 1 6 0v8zM41 -9v-8a3 3 0 0 1 6 0v8zM52 -9v-8a3 3 0 0 1 6 0v8z",
      seam: "M37 -30v-8M41.6 -30v-8M46.4 -30v-8M51 -30v-8M44 -43v-22M38.5 -43q1 -10 4 -16M49.5 -43q-1 -10 -4 -16",
    },
    {
      width: 68,
      main: "M0 0C15 -12 25 -44 30 -88h8C43 -44 53 -12 68 0H56C52 -14 42 -19 34 -19S16 -14 12 0zM11 -26h46v4H11zM21 -50h26v4H21zM30.5 -93h7v5h-7zM33.2 -93v-24h1.6v24z",
      gap: "M26 -26L30.5 -46h7L42 -26z",
      seam: "M10 -10L24 -21M58 -10L44 -21M20 -28L27 -38M48 -28L41 -38M29 -53L38 -64M39 -53L30 -64M30 -66L37 -78M38 -66L31 -78",
    },
    { width: 64, light: "M0 0L32 -31L64 0z", line: "M0 0L32 -31L64 0M32 -31L16 0M32 -31L48 0M32 -31V0M10.7 -10.3H53.3M21.3 -20.7H42.7M0 0H64" },
    {
      width: 54,
      main: "M0 0v-58h18V0zM36 0v-58h18V0zM18 0v-37h18V0zM25.8 -36L27 -76L28.2 -36z",
      gap: `${disc(27, -26, 5)}M4 -40v-12q2 -4 4 0v12zM10 -40v-12q2 -4 4 0v12zM40 -40v-12q2 -4 4 0v12zM46 -40v-12q2 -4 4 0v12zM6 0v-9q3 -5 6 0v9zM24 0v-9q3 -5 6 0v9zM42 0v-9q3 -5 6 0v9z`,
      seam: "M0 -18h54M0 -36h54",
    },
    {
      width: 52,
      link: "M15 0L19 -32h14L37 0zM18 -32q8 -13 16 0z",
      linkLine: `M26 -37L8 -57M26 -37L44 -57M26 -37L8 -17M26 -37L44 -17${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => `M${26 + x * 6.5} ${-37 + y * 7.2}l${x * 3.5} ${-y * 3} ${x * 11.5} ${y * 12.8} ${-x * 3.5} ${y * 3}M${26 + x * 13.8} ${-37 + y * 8.5}l${-x * 3.5} ${y * 3.4}M${26 + x * 17.5} ${-37 + y * 12.6}l${-x * 3.5} ${y * 3.4}`).join("")}`,
      gap: "M23.5 0v-7a2.5 2.5 0 0 1 5 0v7zM23.5 -24h5v6h-5z",
    },
  ],
};

const shophouse = (x) => ({
  face: `M${x + 1} 0v-24h22V0z`,
  roof: `M${x - 0.5} -24l3.5 -7h18l3.5 7z`,
  gap: `${times(3, (i) => `M${x + 4 + i * 6} -11v-7a2 2 0 0 1 4 0v7z`)}M${x + 4} 0v-7h5v7zM${x + 15} 0v-7h5v7z`,
});
const shophouses = [0, 24, 48, 72].map(shophouse);
const supertree = (x, height) => ({
  trunk: `M${x - 2} 0C${x - 2} ${-height * 0.6} ${x - 4} ${-height * 0.76} ${x - height * 0.27} ${-height}H${x + height * 0.27}C${x + 4} ${-height * 0.76} ${x + 2} ${-height * 0.6} ${x + 2} 0z`,
  branches: times(7, (i) => `M${x} ${-height * 0.62}L${+(x + (i - 3) * height * 0.13).toFixed(1)} ${+(-height - 5 + Math.abs(i - 3) * 1.4).toFixed(1)}`),
});
const supertrees = [supertree(22, 66), supertree(50, 48), supertree(72, 56)];
const singapore = {
  row: { width: 206, height: 18, path: "h10v-10h12v-14h10v16h12v-8h10v-16h12v20h10v-6h12v-12h10v-8h8v24h14v-10h10v12h14v-14h12v-10h10v18h12v-8h14v16h14v10z" },
  landmarks: [
    { width: 74, ...wheel(37, -41, 36, 9) },
    { width: 92, link: supertrees.map((t) => t.trunk).join(""), linkLine: supertrees.map((t) => t.branches).join("") },
    {
      width: 124,
      main: `${[8, 47, 86].map((x) => `M${x} 0L${x + 5} -62h20L${x + 30} 0H${x + 21}L${x + 15} -34L${x + 9} 0z`).join("")}M0 -72C34 -77 92 -77 124 -71C122 -65 118 -62 112 -62H14C7 -62 2 -66 0 -72z${times(9, (i) => disc(22 + i * 10, -75.6, 1.6))}`,
      seam: [8, 47, 86].map((x) => `M${x + 9} -56h13M${x + 8.5} -48h14M${x + 8} -40h15`).join(""),
    },
    {
      width: 70,
      light: "M27 0C12 -4 2 -14 0 -28C14 -26 26 -16 31 -3zM43 0C58 -4 68 -14 70 -28C56 -26 44 -16 39 -3zM30 0C18 -10 13 -24 15 -36C26 -30 33 -18 34 -2zM40 0C52 -10 57 -24 55 -36C44 -30 37 -18 36 -2zM35 0C26 -14 26 -30 35 -42C44 -30 44 -14 35 0z",
      line: "M27 0C12 -4 2 -14 0 -28C14 -26 26 -16 31 -3zM43 0C58 -4 68 -14 70 -28C56 -26 44 -16 39 -3zM30 0C18 -10 13 -24 15 -36C26 -30 33 -18 34 -2zM40 0C52 -10 57 -24 55 -36C44 -30 37 -18 36 -2zM35 0C26 -14 26 -30 35 -42C44 -30 44 -14 35 0z",
      main: "M22 0v-3h26v3z",
    },
    {
      width: 50,
      main: "M4 0q3 -7 8 -4q4 -6 9 -1q5 -5 9 1l3 4zM11 -4C6 -14 7 -24 12 -30C8 -33 8 -38 11 -41C10 -46 15 -51 20 -50C24 -53 30 -51 32 -47C35 -46 36 -43 35 -41L37 -38L35 -36.5C35 -33 33 -31 30 -31C31 -26 33 -22 32 -15C32 -10 30 -7 28 -4z",
      gap: disc(29, -43.5, 1.2),
      seam: "M12 -25q5 3 9 0t9 0M10.5 -18q5 3 10 0t11 0M10.5 -11q5 3 10 0t11 0M22 -46q-4 4 -2 9t-3 8",
      linkLine: "M37 -36q9 1 11 30M36.5 -35q7 3 7.5 29",
    },
    {
      width: 96,
      accent: shophouses[0].face,
      light: shophouses[1].face,
      link: shophouses[2].face,
      main: shophouses.map((s) => s.roof).join("") + shophouses[3].face,
      gap: [0, 2, 3].map((i) => shophouses[i].gap).join(""),
      accentLine: shophouses[1].gap,
    },
  ],
};

const shanghai = {
  row: { width: 220, height: 18, path: "h12v-12h14v-10h10v14h12v-20h12v-6h8v18h14v8h12v-14h14v-12h10v22h12v-8h12v-14h12v18h14v-6h12v-10h10v22h16v6h14v4z" },
  landmarks: [
    {
      width: 76,
      main: "M0 0v-28h76V0zM24 -28v-7h28v7zM27 -35a11 11 0 0 1 22 0zM36.8 -45v-7h2.4v7zM2 -28v-3h12v3zM62 -28v-3h12v3z",
      seam: `${times(6, (i) => `M${28 + i * 4} -6v-18`)}${times(4, (i) => `M${5 + i * 5} -5v-6M${5 + i * 5} -15v-7M${56 + i * 5} -5v-6M${56 + i * 5} -15v-7`)}`,
    },
    {
      width: 44,
      main: "M0 0v-32h44V0zM13 -32v-27h18v27zM15 -59v-6h14v6zM17.5 -65h9l-4.5 -9z",
      gap: disc(22, -48, 6),
      line: "M22 -52v4l3 1.5",
      seam: `${times(7, (i) => `M${5 + i * 5.7} -5v-8M${5 + i * 5.7} -17v-9`)}M13 -37h18`,
    },
    {
      width: 38,
      main: "M0 0v-36h38V0zM6 -36v-7h26v7z",
      link: "M7 -43L18.3 -70h1.4L31 -43z",
      seam: times(6, (i) => `M${6 + i * 5.2} -5v-10M${6 + i * 5.2} -19v-12`),
    },
    {
      width: 48,
      line: "M8 0L20 -36M40 0L28 -36",
      main: "M17.5 0v-90h2.6V0zM22.7 0v-90h2.6V0zM27.9 0v-90h2.6V0zM22.9 -90v-28h2.2v28z",
      accent: disc(24, -34, 12.5) + disc(24, -74, 8.5) + disc(24, -91, 3.4) + disc(24, -48.5, 2.2) + disc(24, -55, 2.2) + disc(24, -61.5, 2.2) + disc(8.5, -2.5, 2.5) + disc(39.5, -2.5, 2.5),
      seam: "M12.2 -31h23.6M12.5 -36h23M16 -73h16",
    },
    {
      width: 28,
      main: "M0 0v-30h2v-20h2v-16h2v-11h2v-7h2v-5h3v-7h2v7h3v5h2v7h2v11h2v16h2v20h2V0zM13.3 -96v-10h1.4v10z",
      seam: "M2 -30h24M4 -50h20M6 -66h16M8 -77h12M9 -4v-68M14 -4v-80M19 -4v-68",
    },
    { width: 30, main: "M2 0L6.5 -106h17L28 0z", gap: "M10 -101h10l1 12H9z", seam: "M15 -84V0" },
    { width: 32, main: "M3 0C4 -40 6 -80 9 -115q8 -5 14 3C25 -78 28 -40 29 0z", seam: "M5 -30Q17 -60 13 -115M10 0Q26 -50 19 -115M4 -10Q12 -50 10 -112M20 0Q30 -40 23 -108" },
    {
      width: 66,
      main: `${eaves(33, -16, 32, 9)}${eaves(33, -31, 23, 10)}M14 0v-16h38V0zM20 -25v-6h26v6zM31.8 -41v-6h2.4v6z${disc(33, -47, 2)}`,
      gap: times(4, (i) => box(18 + i * 8.4, -11, 5, 8)),
    },
  ],
};

const hongKong = {
  distance: { width: 560, path: "M0 0C40 -26 78 -30 120 -52C150 -68 172 -62 206 -74C240 -86 262 -66 300 -60C350 -52 372 -66 410 -50C460 -30 510 -22 560 0z" },
  row: { width: 214, height: 28, path: "h8v-18h10v-14h9v24h8v-30h10v14h9v-22h8v34h8v-12h10v-20h9v28h10v-10h9v-24h10v36h8v-22h10v10h9v-18h10v28h9v-14h10v-8h9v26h10v-16h11v20h10v8z" },
  landmarks: [
    {
      width: 66,
      link: "M1 -8h64l-7 8H8z",
      light: "M7 -15h52v7H7zM12 -23h42v6H12z",
      main: `M10 -17h46v2H10zM15 -25h36v2H15zM29 -32h8v7h-8z${times(8, (i) => box(11 + i * 5.6, -13, 3.2, 3))}${times(6, (i) => box(16 + i * 5.8, -21.5, 3.4, 3))}`,
    },
    { width: 30, main: "M0 0l2 -104h2v-10h22v10h2l2 104z", seam: "M8 -4v-104M15 -4v-106M22 -4v-104M2 -34h26M2 -70h26" },
    {
      width: 34,
      main: "M0 0v-46l8.5 -9v-13l8.5 -9v-13l17 -12V0zM21 -94h1.3v-22H21zM28 -98h1.3v-20H28z",
      seam: "M0 0L17 -23L34 0M0 -46L17 -23L34 -46M8.5 -55L34 -46M17 -77L34 -62L17 -46M17 -90V0M34 -76L17 -62",
    },
    {
      width: 40,
      main: "M0 0v-58h6v-7h28v7h6V0zM12 -65v-6h3v6zM25 -65v-6h3v6z",
      seam: `${[10, 26, 42].map((y) => `M3 ${-y}l8.5 -7 8.5 7 8.5 -7 8.5 7M2 ${-y - 8.5}h36`).join("")}M13 -4v-50M27 -4v-50`,
    },
    {
      width: 44,
      main: "M0 0v-74h32V0zM5 -74v-7h9v7zM32 -66h10v1.6H32zM32 -31h10v1.6H32z",
      gap: "M30 -64h13v33H30z" + grid(4, -68, 3, 6, [5, 5], [8, 11]),
      accentLine: "M31.5 -62.5h10v30h-10zM34 -57a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 1 -5 0zM34 -50.5h5M34 -46.5h5M36.5 -43v7M34 -38.5l2.5 2.5 2.5 -2.5",
      linkLine: "M3 -70h22v9H3zM6 -64l2.7 -3 2.7 3 2.7 -3 2.7 3 2.7 -3 2.7 3",
    },
    {
      width: 28,
      main: "M0 0v-92h2v-6h2v-5h2v-4h16v4h2v5h2v6h2V0zM6 -107v-6h2v6zM10.5 -107v-6h2v6zM15.5 -107v-6h2v6zM20 -107v-6h2v6z",
      seam: "M7 -4v-96M14 -4v-98M21 -4v-96M0 -30h28M0 -62h28",
    },
    {
      width: 26,
      link: "M1 -4v-25a2 2 0 0 1 2 -2h20a2 2 0 0 1 2 2v25z",
      gap: grid(4, -28, 3, 2, [5, 6.5], [6.6, 12]),
      main: "M4 -4h18l-2 4H6z",
      line: "M13 -31l4 -8M10 -39h14",
    },
    {
      width: 66,
      main: "M3 -13q28 9 52 -1l8 -5-5 14q-24 8 -48 0zM29.2 -12v-44h1.6v44zM14 -12h1.4v-32H14zM54 -14h1.3v-22H54z",
      accent: "M31 -15L31 -54Q50 -44 52 -16zM10 -14L15 -42Q27 -32 28 -14zM55.5 -17V-34Q63 -28 64 -19z",
      seam: "M31 -24l20 0M31 -33l17 -1M31 -43l11 -1M11.5 -22l15 -1M13 -31l11 -2",
    },
  ],
};

const beijing = {
  distance: {
    width: 640,
    path: "M0 0C60 -12 96 -44 150 -44C200 -44 226 -66 280 -64C330 -62 360 -34 414 -38C470 -42 500 -58 540 -46C580 -34 610 -10 640 0zM140 -42v-15h20v15zM270 -62v-15h20v15zM404 -36v-15h20v15zM526 -46v-15h20v15z",
    battlements: "M30 -9C80 -26 106 -45 150 -45C200 -45 226 -67 280 -65C330 -63 360 -35 414 -39C470 -43 500 -59 540 -47C566 -39 590 -24 608 -12M140 -58h20M270 -78h20M404 -52h20M526 -62h20",
  },
  row: { width: 180, height: 9, path: "l4 -6h26l4 6h6l5 -8h32l5 8h8l4 -6h24l4 6h8l5 -9h28l5 9h12z" },
  landmarks: [
    { width: 28, main: "M3 0C6 -34 6 -62 1 -112h26C22 -62 22 -34 25 0z", seam: "M8.5 0Q9.5 -50 7 -108M14 0V-108M19.5 0Q18.5 -50 21 -108" },
    {
      width: 50,
      light: "M4 0v-6h42V0zM8 -6v-6h34v6zM12 -12C4 -28 14 -40 25 -40S46 -28 38 -12zM20 -40L23.5 -62h3L30 -40z",
      line: "M4 0v-6h42V0M8 -6v-6h34v6M12 -12C4 -28 14 -40 25 -40S46 -28 38 -12M20 -40L23.5 -62h3L30 -40M21 -46h8M22 -52h6M22.8 -57h4.4",
      accent: `M19 -62h12v2.5H19z${disc(25, -65, 2.4)}M22 -20h6v8h-6z`,
    },
    {
      width: 88,
      light: "M2 0v-5h84V0zM10 -5v-5h68v5zM18 -10v-5h52v5z",
      main: `M26 -15v-13h36v13zM30 -34v-6h28v6zM35 -46v-6h18v6z`,
      accentLine: "M31 -15v-11M37.5 -15v-11M44 -15v-11M50.5 -15v-11M57 -15v-11",
      link: "M17 -27q15 -2 19 -9h16q4 7 19 9l-1 2H18zM23 -39q12 -2 15 -8h12q3 6 15 8l-1 2H24zM29 -51q11 -4 15 -19q4 15 15 19l-1 2H30z",
      accent: disc(44, -72, 2.8),
      seam: "M2 -5h84M10 -10h68",
    },
    {
      width: 150,
      light: "M2 0v-6h146V0zM14 -6v-5h122v5z",
      main: `M24 -11v-17h102v17zM38 -36v-8h74v8z`,
      accentLine: times(11, (i) => `M${29 + i * 9.2} -11v-15`),
      accent: "M8 -28q14 -1 19 -9h96q5 8 19 9l-2 3H10zM24 -43q15 -2 20 -15h62q5 13 20 15l-2 3H26zM42 -62l5 -1v5h-5zM108 -62l-5 -1v5h5z",
      seam: "M2 -6h146M66 -51h18M66 -47h18",
    },
    {
      width: 66,
      main: "M4 0L13 -64L47 -74L65 -62L62 -38L51 -35L54 0H38L37.5 -11L21 -7L20 0z",
      gap: "M23 -18L27 -50L44 -55L47 -46L45 -34L38 -32L37.5 -22z",
      seam: "M13 -64L27 -50M47 -74L44 -55L65 -62M8 -28L25 -34M10 -44L23 -18M6 -12L23 -18M51 -35L38 -22M52 -20L38 -11M45 -34L62 -38M20 -69L44 -55",
    },
    {
      width: 98,
      main: "M3 0C-3 -14 2 -26 12 -30Q49 -15 86 -30C96 -26 101 -14 95 0z",
      seam: "M4 -20L30 0M8 -28L48 0M12 -2L30 -24M1 -8L20 -28M34 0L62 -23M22 -25L66 0M44 -22L84 0M52 0L76 -27M68 0L90 -27M56 -22L97 -8M78 0L97 -18M24 0L46 -22",
    },
  ],
};

const palm = (x, height) => ({
  line: `M${x} 0q-2 ${-height / 2} 1 ${-height}`,
  main: [[-13, 3], [-11, -5], [-4, -10], [6, -10], [12, -4], [13, 4]].map(([dx, dy]) => `M${x + 1} ${-height}q${dx * 0.4} ${dy - 7} ${dx} ${dy}q${-dx * 0.5} -1.5 ${-dx} ${-dy}z`).join(""),
});
const palms = [palm(16, 34), palm(38, 25)];
const dubai = {
  distance: { width: 520, path: "M0 0v-22h12v-14h10v26h14v-30h10v-8h8v34h16v-18h12v-22h10v30h26v-12h12v-18h10v26h40v-10h12v-26h10v-8h8v36h50v-16h12v-20h10v28h22v-24h12v-10h10v30h28v-14h10v-22h12v30h22v-20h14v-12h10v24h14V0z" },
  row: { width: 260, height: 7, path: "c34 -2 52 -13 92 -11c40 2 60 14 96 12c26 -1 46 -3 72 -1z" },
  landmarks: [
    { width: 54, main: palms.map((p) => p.main).join(""), line: palms.map((p) => p.line).join("") },
    {
      width: 48,
      light: "M8 0V-82C34 -68 44 -32 44 0z",
      accentLine: "M8 -66Q22 -58 30 -44M8 -48Q26 -42 38 -26M8 -30Q28 -24 42 -10M8 -12Q28 -8 43.5 -4",
      line: "M8 0V-82C34 -68 44 -32 44 0",
      main: "M5.5 0v-100h2.6V0zM30 -58h12v2.4H31z",
    },
    {
      width: 56,
      main: "M0 0v-14h5v-12h4v-14h4v-14h4v-16h4v-14h3v-12h2.5v-22h3v24h2.5v10h3v14h4v16h4v12h4v14h4v12h5V0z",
      seam: "M10 -4v-20M14.5 -4v-34M19 -4v-48M23.5 -4v-72M28 -4v-86M32.5 -4v-72M37 -4v-52M41.5 -4v-36M46 -4v-22",
    },
    {
      width: 54,
      main: "M0 0v-60L20 -86V0zM30 0v-46L50 -70V0zM18.8 -84v-14h1.2v14zM48.8 -68H50v-14h-1.2z",
      gap: "M4 -57L16 -73v16zM34 -43L46 -58v15z",
      seam: "M10 -4v-50M40 -4v-36",
    },
    { width: 46, link: "M0 0v-66h46V0H38v-57H8V0z", seam: "M4 -3v-59h38v59" },
    {
      width: 58,
      main: "M0 0q8 -8 18 -9h24q10 1 16 9z",
      light: "M30 -50C46 -50 54 -38 52 -25C51 -14 42 -8 30 -8S8 -14 7 -24C6 -36 16 -50 30 -50zM34 -40C24 -40 17 -32 18 -25C19 -20 25 -18 32 -18C39 -18 43 -21 43 -27C43 -34 41 -40 34 -40z",
      line: "M30 -50C46 -50 54 -38 52 -25C51 -14 42 -8 30 -8S8 -14 7 -24C6 -36 16 -50 30 -50zM34 -40C24 -40 17 -32 18 -25C19 -20 25 -18 32 -18C39 -18 43 -21 43 -27C43 -34 41 -40 34 -40zM14 -36q4 -6 11 -9M12 -20q5 7 15 8M46 -40q4 6 3 14M36 -46l6 2",
    },
    { width: 26, main: "M3 0C10 -26 -2 -52 4 -80h18C28 -52 17 -26 23 0z", seam: "M8 0C15 -26 4 -52 10 -80M14 0C20 -26 10 -52 16 -80M3 -20h18M2 -40h20M2 -60h21" },
    {
      width: 48,
      main: "M9 0L10.5 -15C7 -19 7 -24 11 -26C14 -28 17 -34 21 -34C25 -34 27 -28 31 -26C35 -25 36 -28 37 -34C37.5 -39 41 -40 44 -38.5L48 -36.5L46.5 -34L42 -34C42 -26 40 -19 34 -17L34.5 0H32L30.5 -15L28 -15.5L28.5 0H26L24.5 -15H17L14.5 -10L15 0H12.5L12 -10L11.5 0z",
    },
  ],
};

const shell = (x, base, w, h) => `M${x} ${base}C${x + w * 0.02} ${base - h * 0.5} ${x + w * 0.4} ${base - h * 0.92} ${x + w} ${base - h}C${x + w * 0.8} ${base - h * 0.62} ${x + w * 0.8} ${base - h * 0.28} ${x + w * 0.94} ${base}z`;
const shells = [shell(12, -9, 26, 24), shell(28, -9, 32, 38), shell(50, -9, 36, 50)].join("") + "M136 -9C134 -24 124 -33 108 -37C112 -26 111 -17 106 -9zM112 -9C110 -30 98 -44 78 -52C84 -36 85 -22 82 -9z";
const sydney = {
  row: { width: 218, height: 19, path: "h10v-10h10v-14h12v18h10v-12h12v-16h10v24h12v-8h10v-18h12v-6h8v26h12v-12h12v16h12v-20h10v-6h10v18h12v-8h12v14h14v6h18v8z" },
  landmarks: [
    {
      width: 20,
      light: "M5 0L7 -34h6L15 0z",
      line: "M5 0L7 -34M13 -34L15 0",
      accent: "M6 -14h8.2l.5 7H5.5zM7 -30h6l.4 7H6.6zM6.5 -42q3.5 -6 7 0z",
      main: "M5 -36h10v2H5zM7.5 -42h5v6h-5z",
    },
    {
      width: 238,
      main: "M0 -22h238v5H0zM22 0v-38h14V0zM202 0v-38h14V0zM21 -38h16v-3H21zM201 -38v-3h16v3zM40 -22Q119 -122 198 -22h-9Q119 -98 49 -22z",
      seam: "M53 -30l3 -8M61 -39l4 -10M70 -47l3 -10M80 -53l2 -10M92 -58l1 -10M105 -60v-11M119 -61v-11M133 -60v-11M146 -58l-1 -10M158 -53l-2 -10M168 -47l-3 -10M177 -39l-4 -10M185 -30l-3 -8",
      line: times(13, (i) => {
        const t = (i + 1) / 14;
        return `M${+(49 + 140 * t).toFixed(1)} ${+(-22 - 152 * t * (1 - t)).toFixed(1)}V-20`;
      }) + "M112 -72v-10M126 -72v-10",
      accent: "M112 -82h9v5h-9zM126 -82h9v5h-9z",
    },
    {
      width: 40,
      main: "M4 -7h32l-5 7H9zM19.3 -7v-38h1.4v38z",
      accent: "M22 -9V-44Q33 -26 34 -9z",
      light: "M18 -9V-38Q9 -22 6 -9z",
      line: "M18 -9V-38Q9 -22 6 -9z",
    },
    { width: 146, light: shells, line: shells, main: "M0 0l4 -9h138l4 9z", seam: "M4 -5h138" },
    {
      width: 24,
      main: "M10.3 0v-78h3.4V0zM5 -78h14l3 -7H2zM3 -85h18v-5H3zM7 -90h10v-4H7zM11.3 -94v-22h1.4v22z",
      line: "M4 -78L10.5 -18M20 -78L13.5 -18",
    },
    { width: 28, main: "M3 0C1 -40 7 -76 19 -98C27 -72 28 -36 25 0z", seam: "M9 0C8 -40 12 -72 19 -96M17 0C17 -40 18 -70 20 -92" },
    {
      width: 66,
      link: "M0 -9h66l-6 9H6zM10 -17h46v2H10z",
      light: "M8 -15h50v6H8zM16 -23h34v6H16z",
      main: `M18 -25h30v2H18zM30 -31h7v6h-7z${times(8, (i) => box(11 + i * 5.6, -13.5, 3.4, 3))}${times(5, (i) => box(19 + i * 5.8, -21.5, 3.6, 3))}`,
    },
  ],
};

const towerTiers = times(8, (i) => `M14.5 ${-26 - i * 8}L12 ${-34 - i * 8}H32L29.5 ${-26 - i * 8}z`);
const taipei = {
  distance: {
    width: 640,
    path: "M0 0C40 -14 70 -46 118 -50C150 -52 168 -30 200 -34C236 -40 262 -78 318 -80C372 -82 392 -46 430 -42C470 -38 498 -62 540 -58C584 -54 612 -16 640 0z",
  },
  row: { width: 206, height: 20, path: "h12v-8h4v-4h7v4h9v14h14v-12h16v-6h5v6h13v10h10v-16h18v5h12v13h14v-9h5v-5h8v5h11v7h12v-13h18v11h12v-2h6z" },
  landmarks: [
    {
      width: 58,
      main: "M7 0v-25h44v25zM5 -25h48v-3H5zM1 -45Q9 -43 14 -53H44Q49 -43 57 -45L51 -39H7zM13 -53Q16 -56 14 -58Q29 -52 44 -58Q42 -56 45 -53z",
      accent: "M11 -39v11h36v-11z",
      gap: `M23.5 0v-10a5.5 5.5 0 0 1 11 0v10z${disc(20, -33.5, 2)}${disc(38, -33.5, 2)}M26.4 -36h5.2v5h-5.2z`,
      seam: "M8 -8h14M36 -8h14M8 -16h14M36 -16h14M14 -47h30",
    },
    {
      width: 56,
      accent: "M5 0v-26h46v26z",
      main: "M1 -26L15 -41H41L55 -26zM20 -41v-7h16v7zM17 -48L28 -58L39 -48zM27.4 -64h1.2v7h-1.2z",
      light: "M5 -14h46v2H5zM5 -24h46v2H5z",
      gap: [9, 17, 33, 41].map((x) => `M${x} -3v-5a3 3 0 0 1 6 0v5zM${x + 1} -16v-4h4v4z`).join("") + "M24.5 0v-7a3.5 3.5 0 0 1 7 0v7z",
      seam: "M15 -41L12 -26M23 -41L22 -26M33 -41L34 -26M41 -41L44 -26",
    },
    {
      width: 84,
      line: wheel(42, -60, 33, 12).line,
      accent: aroundWheel(42, -60, 33.6, 12, (x, y) => disc(x, y, 2.3)),
      main: `${disc(42, -60, 3.4)}M2 0v-20h80v20zM10 -20v-5h22v5z`,
      gap: grid(7, -15, 10, 2, [4.4, 3.6], [7.3, 6.4]),
    },
    {
      width: 44,
      link: `M6 0L13.5 -26H30.5L38 0z${towerTiers}M15 -90h14v-6H15zM17.5 -96h9v-6h-9z`,
      main: "M20 -102h4v-5h-4zM21.3 -107h1.4v-13h-1.4z",
      seam: `${times(9, (i) => `M12 ${-26 - i * 8}h20`)}M18.5 -4L19.5 -24M25.5 -4L24.5 -24`,
      light: `${disc(22, -28.5, 2.4)}M12 -34h20v-1H12zM12 -58h20v-1H12zM12 -90h20v-1H12z`,
    },
    {
      width: 28,
      main: "M3 0v-66h22v66zM5 -66v-6h18v6zM5 -72L14 -88L23 -72zM13.4 -96h1.2v9h-1.2z",
      gap: grid(6, -60, 4, 8, [2.6, 3.6], [4.5, 7]),
    },
    {
      width: 118,
      light: "M14 -5v-38h90v38z",
      main: "M4 0v-6h110V0zM22 -57v-6h74v6z",
      accentLine: times(11, (i) => `M${18 + i * 8.2} -6v-36`),
      line: "M14 -14h90M14 -23h90M14 -32h90",
      accent: "M4 -46Q12 -45 17 -57H101Q106 -45 114 -46L109 -41H9zM12 -65Q21 -64 27 -80H91Q97 -64 106 -65L101 -60H17z",
      seam: "M20 -50h78M29 -73h60",
    },
    {
      width: 104,
      main: "M0 0Q14 -13 30 -9Q48 -22 70 -12Q88 -15 104 0zM18 -8h3.4v-52H18zM80 -10h3.4v-64H80zM12 -61h15.4v2.6H12zM74 -75h15.4v2.6H74z",
      line: "M0 -52L14 -60Q48 -52 76 -74L104 -82M14 -60h12M76 -74h12M36 -61v6M58 -66v6",
      accent: "M30.5 -55h11v7.4a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2zM52.5 -60h11v7.4a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2z",
      gap: "M32.5 -53h7v3.6h-7zM54.5 -58h7v3.6h-7z",
    },
    {
      width: 40,
      main: `${disc(8, -5, 5)}${disc(32, -5, 5)}M29.6 -5L25 -25h-4v-2h5.6L31.8 -5zM6 -18h14v-3.4H6z`,
      accent: "M3 -9Q4 -17 10 -17.6H20Q21 -10 25 -9.6L23.6 -22Q28 -20 29.6 -9L27 -5H14Q12 -11 3 -9z",
      gap: disc(8, -5, 2) + disc(32, -5, 2),
      light: disc(26.6, -20.6, 1.8),
    },
  ],
};

export const CITIES = {
  "skyline-london": london,
  "skyline-new-york": newYork,
  "skyline-tokyo": tokyo,
  "skyline-paris": paris,
  "skyline-singapore": singapore,
  "skyline-shanghai": shanghai,
  "skyline-hong-kong": hongKong,
  "skyline-beijing": beijing,
  "skyline-dubai": dubai,
  "skyline-sydney": sydney,
  "skyline-taipei": taipei,
};
