export type CloudMask = { width: number; height: number; coverage: Float32Array };

// Read the supplied cumulus artwork once. White is exterior sky, black is cloud.
export function sampleCloudImage(image: HTMLImageElement): CloudMask | null {
  const canvas = document.createElement("canvas");
  canvas.width = 160;
  canvas.height = Math.round(160 * 708 / 1928);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.drawImage(image, 28, 23, 1928, 708, 0, 0, canvas.width, canvas.height);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const coverage = new Float32Array(canvas.width * canvas.height);
  for (let index = 0; index < coverage.length; index += 1) {
    const offset = index * 4;
    coverage[index] = (1 - (pixels[offset] + pixels[offset + 1] + pixels[offset + 2]) / 765)
      * pixels[offset + 3] / 255;
  }
  return { width: canvas.width, height: canvas.height, coverage };
}

const CLOUDS = [
  { phase: 0.08, top: 0.1, scale: 1, speed: 5.5 },
  { phase: 0.35, top: 0.32, scale: 0.8, speed: 4 },
  { phase: 0.61, top: 0.13, scale: 1.15, speed: 6.5 },
  { phase: 0.88, top: 0.4, scale: 0.9, speed: 4.8 },
];

export function cloudPlacements(columns: number, rows: number, seconds: number, aspect: number, cellAspect = 0.6) {
  return CLOUDS.map((cloud, index) => {
    const width = Math.max(36, Math.min(80, columns * 0.12)) * cloud.scale * 0.7;
    // Account for rectangular text cells so the rounded artwork isn't stretched.
    const height = Math.max(4, Math.round(width * cellAspect / aspect));
    const period = columns + width + 4;
    const initialLeft = cloud.phase * columns - width / 2;
    const left = ((initialLeft + width + seconds * cloud.speed) % period + period) % period - width;
    return { left, top: Math.round(rows * cloud.top), width, height, period, speed: cloud.speed, flip: index % 2 === 1 };
  });
}

const CHAR_SPACE = 32;
const CHAR_NEWLINE = 10;
const CHAR_ZERO = 48;
const CHAR_ONE = 49;

const decoder = new TextDecoder("ascii");
let cloudBuffer = new Uint8Array(0);

// Move the complete rounded silhouette, rather than morphing a diffuse noise
// field. All drawing remains clipped to open sky, above roofs and window panes.
export function renderAsciiClouds(
  columns: number,
  rows: number,
  sky: Uint8Array,
  seconds: number,
  mask: CloudMask | null,
  cellAspect = 0.6,
) {
  if (columns < 1 || rows < 1) return "";
  const stride = columns + 1;
  const total = stride * rows - 1;
  if (cloudBuffer.length < total) cloudBuffer = new Uint8Array(total);
  cloudBuffer.fill(CHAR_SPACE, 0, total);
  for (let row = 0; row < rows - 1; row += 1) {
    cloudBuffer[row * stride + columns] = CHAR_NEWLINE;
  }

  if (mask) {
    const maskWidth = mask.width;
    const maskHeight = mask.height;
    const maskCoverage = mask.coverage;
    for (const cloud of cloudPlacements(columns, rows, seconds, maskWidth / maskHeight, cellAspect)) {
      const endRow = Math.min(rows, cloud.top + cloud.height);
      const startCol = Math.max(0, Math.floor(cloud.left));
      const endCol = Math.min(columns, Math.ceil(cloud.left + cloud.width));
      const upperBand = cloud.height * 0.6;
      for (let row = cloud.top; row < endRow; row += 1) {
        const sourceY = Math.min(maskHeight - 1, Math.floor((row - cloud.top + 0.5) / cloud.height * maskHeight));
        const skyRowOffset = row * columns;
        const bufRowOffset = row * stride;
        const maskRowOffset = sourceY * maskWidth;
        const aboveRowOffset = (sourceY - 1) * maskWidth;
        const inUpperBand = row - cloud.top < upperBand;
        for (let column = startCol; column < endCol; column += 1) {
          if (!sky[skyRowOffset + column]) continue;
          const localX = (column - cloud.left + 0.5) / cloud.width;
          if (localX < 0 || localX >= 1) continue;
          const sourceX = Math.min(maskWidth - 1, Math.floor((cloud.flip ? 1 - localX : localX) * maskWidth));
          const ink = maskCoverage[maskRowOffset + sourceX];
          if (ink < 0.15) continue;
          const above = sourceY > 0 ? maskCoverage[aboveRowOffset + sourceX] : 0;
          // Clear rounded contour, with a quieter fill than the buildings.
          cloudBuffer[bufRowOffset + column] = ink < 0.5 ? CHAR_ONE : above < 0.5 ? CHAR_ZERO : inUpperBand ? CHAR_ONE : CHAR_ZERO;
        }
      }
    }
  }
  return decoder.decode(cloudBuffer.subarray(0, total));
}
