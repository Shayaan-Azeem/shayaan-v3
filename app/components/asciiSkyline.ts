// Animated character texture adapted from Rajan's March 2026 ASCII background:
// https://web.archive.org/web/20260315173319/https://www.rajan.sh/
const PERMUTATION = [
  151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225,
  140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148,
  247, 120, 234, 75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35, 11, 32,
  57, 177, 33, 88, 237, 149, 56, 87, 174, 20, 125, 136, 171, 168, 68, 175,
  74, 165, 71, 134, 139, 48, 27, 166, 77, 146, 158, 231, 83, 111, 229, 122,
  60, 211, 133, 230, 220, 105, 92, 41, 55, 46, 245, 40, 244, 102, 143, 54,
  65, 25, 63, 161, 1, 216, 80, 73, 209, 76, 132, 187, 208, 89, 18, 169,
  200, 196, 135, 130, 116, 188, 159, 86, 164, 100, 109, 198, 173, 186, 3, 64,
  52, 217, 226, 250, 124, 123, 5, 202, 38, 147, 118, 126, 255, 82, 85, 212,
  207, 206, 59, 227, 47, 16, 58, 17, 182, 189, 28, 42, 223, 183, 170, 213,
  119, 248, 152, 2, 44, 154, 163, 70, 221, 153, 101, 155, 167, 43, 172, 9,
  129, 22, 39, 253, 19, 98, 108, 110, 79, 113, 224, 232, 178, 185, 112, 104,
  218, 246, 97, 228, 251, 34, 242, 193, 238, 210, 144, 12, 191, 179, 162, 241,
  81, 51, 145, 235, 249, 14, 239, 107, 49, 192, 214, 31, 181, 199, 106, 157,
  184, 84, 204, 176, 115, 121, 50, 45, 127, 4, 150, 254, 138, 236, 205, 93,
  222, 114, 67, 29, 24, 72, 243, 141, 128, 195, 78, 66, 215, 61, 156, 180,
];
const HASH = new Uint8Array([...PERMUTATION, ...PERMUTATION]);
const mix = (a: number, b: number, amount: number) => a + amount * (b - a);
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

function gradient(hash: number, x: number, y: number, z: number) {
  const h = hash & 15;
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return (h & 1 ? -u : u) + (h & 2 ? -v : v);
}

function noise(x: number, y: number, z: number) {
  const fx = Math.floor(x);
  const fy = Math.floor(y);
  const fz = Math.floor(z);
  const X = fx & 255;
  const Y = fy & 255;
  const Z = fz & 255;
  x -= fx;
  y -= fy;
  z -= fz;
  const u = fade(x);
  const v = fade(y);
  const w = fade(z);
  const A = HASH[X] + Y;
  const B = HASH[X + 1] + Y;
  const AA = HASH[A] + Z;
  const AB = HASH[A + 1] + Z;
  const BA = HASH[B] + Z;
  const BB = HASH[B + 1] + Z;
  return mix(
    mix(
      mix(gradient(HASH[AA], x, y, z), gradient(HASH[BA], x - 1, y, z), u),
      mix(gradient(HASH[AB], x, y - 1, z), gradient(HASH[BB], x - 1, y - 1, z), u),
      v,
    ),
    mix(
      mix(gradient(HASH[AA + 1], x, y, z - 1), gradient(HASH[BA + 1], x - 1, y, z - 1), u),
      mix(gradient(HASH[AB + 1], x, y - 1, z - 1), gradient(HASH[BB + 1], x - 1, y - 1, z - 1), u),
      v,
    ),
    w,
  );
}

// Sky ends at the first roof in each column, including the white windows below
// it. Compute once on resize so moving clouds cannot leak through the facades.
export function createCloudSkyMask(columns: number, rows: number, coverage: Float32Array) {
  const sky = new Uint8Array(columns * rows);
  for (let column = 0; column < columns; column += 1) {
    for (let row = 0; row < rows; row += 1) {
      const index = row * columns + column;
      if (coverage[index] >= 0.08) break;
      sky[index] = 1;
    }
  }
  return sky;
}

const CHAR_SPACE = 32;
const CHAR_NEWLINE = 10;
const CHAR_ZERO = 48;
const CHAR_ONE = 49;

const cellKindCache = new WeakMap<Float32Array, { columns: number; rows: number; kinds: Uint8Array }>();
const decoder = new TextDecoder("ascii");
let frameBuffer = new Uint8Array(0);

function getCellKinds(coverage: Float32Array, columns: number, rows: number) {
  const cached = cellKindCache.get(coverage);
  if (cached && cached.columns === columns && cached.rows === rows) return cached.kinds;
  // 0 = empty, 1 = thin outline ('1'), 2 = dense outline ('0'), 3 = animated fill
  const kinds = new Uint8Array(columns * rows);
  for (let row = 0; row < rows; row += 1) {
    const rowOffset = row * columns;
    for (let column = 0; column < columns; column += 1) {
      const index = rowOffset + column;
      const ink = coverage[index];
      if (ink < 0.08) continue;
      const outline = (column > 0 && coverage[index - 1] < 0.08)
        || (column < columns - 1 && coverage[index + 1] < 0.08)
        || (row > 0 && coverage[index - columns] < 0.08);
      kinds[index] = outline ? (ink < 0.25 ? 1 : 2) : 3;
    }
  }
  cellKindCache.set(coverage, { columns, rows, kinds });
  return kinds;
}

export function renderAsciiSkyline(
  columns: number,
  rows: number,
  coverage: Float32Array,
  time: number,
) {
  if (columns < 1 || rows < 1) return "";
  const total = (columns + 1) * rows - 1;
  if (frameBuffer.length < total) frameBuffer = new Uint8Array(total);
  const kinds = getCellKinds(coverage, columns, rows);
  const timeX = time * 0.4;
  const timeZ1 = time * 0.5;
  const timeZ2 = time * 0.8;

  let write = 0;
  for (let row = 0; row < rows; row += 1) {
    const rowOffset = row * columns;
    const rowY1 = row * 0.09;
    const rowY2 = row * 0.18;
    for (let column = 0; column < columns; column += 1) {
      const index = rowOffset + column;
      const kind = kinds[index];
      if (kind === 0) {
        frameBuffer[write++] = CHAR_SPACE;
      } else if (kind === 1) {
        frameBuffer[write++] = CHAR_ONE;
      } else if (kind === 2) {
        frameBuffer[write++] = CHAR_ZERO;
      } else {
        // Only the ink shimmers; the skyline does not warp or lose its landmarks.
        const density = 0.48
          + 0.22 * noise(column * 0.045 + timeX, rowY1, timeZ1)
          + 0.12 * noise(column * 0.16, rowY2, timeZ2);
        // Zero has more ink than one, retaining the source's facade shading
        // while the slow noise shifts the binary texture inside each building.
        frameBuffer[write++] = density + (1 - coverage[index]) * 0.3 < 0.52 ? CHAR_ZERO : CHAR_ONE;
      }
    }
    if (row < rows - 1) frameBuffer[write++] = CHAR_NEWLINE;
  }
  return decoder.decode(frameBuffer.subarray(0, total));
}
