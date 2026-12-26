// Thins a point cloud into the small file that the Lab viewer loads.
//
//   node scripts/pack-point-cloud.mjs <cloud.ply> <output.bin> [points] [water]
//
// Reads a binary little-endian PLY from CloudCompare with x = east, y = north
// and z = up in metres. Keep that file outside the repository. Points classed
// as noise (LAS class 7 and 18) are dropped and the rest are sampled at
// random, which keeps the differences in density that make the terrain legible.
//
// [water] removes the surface of the fjord: a height, below which every point
// is dropped, then flight-line:height for strips flown at another tide. The
// Lab file was made with 400000 points and water -771.9,608:-771.15.
//
// Output (little endian), read by src/lib/pointCloudView.ts:
//   0   4 bytes      "PTS1"
//   4   uint32       number of points
//   8   float32 x 3  extent in metres: east, up, south
//   20  uint16 x 3   per point: position, each axis 0-65535 of its extent
import { readFileSync, writeFileSync } from 'node:fs';

const [input, output, wanted = '400000', water = ''] = process.argv.slice(2);
if (!input || !output) throw new Error('Usage: pack-point-cloud.mjs <cloud.ply> <output.bin> [points] [water]');

const HEADER = 20;
const NOISE = new Set([7, 18]);
const BYTES = { char: 1, uchar: 1, short: 2, ushort: 2, int: 4, uint: 4, float: 4, double: 8 };

const ply = readFileSync(input);
const headerEnd = ply.indexOf('end_header\n') + 'end_header\n'.length;
const header = ply.toString('latin1', 0, headerEnd);
if (!header.includes('format binary_little_endian')) throw new Error('Expected a binary little-endian PLY');
const total = Number(header.match(/element vertex (\d+)/)[1]);

const offsets = {};
let stride = 0;
for (const [, type, name] of header.matchAll(/^property (\w+) (\S+)$/gm)) {
  offsets[name] = stride;
  stride += BYTES[type];
}
const read = (index, name) => ply.readFloatLE(headerEnd + index * stride + offsets[name]);

const waterLevels = water.split(',').filter(Boolean).map((entry) => {
  const [height, strip] = entry.split(':').reverse();
  return { height: Number(height), strip: strip && Number(strip) };
});
const isNoise = (i) =>
  'scalar_Classification' in offsets && NOISE.has(read(i, 'scalar_Classification'));
const isWater = (i) =>
  waterLevels.some(
    ({ height, strip }) =>
      read(i, 'z') < height && (!strip || read(i, 'scalar_Point_Source_ID') === strip),
  );

const kept = [];
for (let i = 0; i < total; i += 1) {
  if (!isNoise(i) && !isWater(i)) kept.push(i);
}

// Seeded, so the same input always gives the same file.
let seed = 1;
const random = () => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};
const count = Math.min(Number(wanted), kept.length);
for (let i = 0; i < count; i += 1) {
  const pick = i + Math.floor(random() * (kept.length - i));
  [kept[i], kept[pick]] = [kept[pick], kept[i]];
}

const low = [Infinity, Infinity, Infinity];
const high = [-Infinity, -Infinity, -Infinity];
const points = kept.slice(0, count).map((i) => {
  const point = [read(i, 'x'), read(i, 'z'), -read(i, 'y')];
  point.forEach((value, axis) => {
    low[axis] = Math.min(low[axis], value);
    high[axis] = Math.max(high[axis], value);
  });
  return point;
});

const file = Buffer.alloc(HEADER + count * 6);
file.write('PTS1', 0, 'ascii');
file.writeUInt32LE(count, 4);
low.forEach((value, axis) => file.writeFloatLE(high[axis] - value, 8 + axis * 4));
points.forEach((point, i) =>
  point.forEach((value, axis) => {
    const share = (value - low[axis]) / (high[axis] - low[axis]);
    file.writeUInt16LE(Math.round(share * 65535), HEADER + i * 6 + axis * 2);
  }),
);
writeFileSync(output, file);
console.log(`${count} of ${total} points (${kept.length} after cleaning), ${(file.length / 1e6).toFixed(2)} MB`);
