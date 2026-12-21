import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_ASSETS = path.join(ROOT, "assets");
const OUT_ASSETS = path.join(ROOT, "public", "assets");

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function run() {
  const files = await walk(SRC_ASSETS);
  let totalBefore = 0;
  let totalAfter = 0;

  for (const srcPath of files) {
    const rel = path.relative(SRC_ASSETS, srcPath);
    const ext = path.extname(srcPath).toLowerCase();
    const stat = await fs.stat(srcPath);
    totalBefore += stat.size;

    if (ext === ".png" || ext === ".jpg" || ext === ".jpeg") {
      const outRel = rel.replace(/\.(png|jpe?g)$/i, ".webp");
      const outPath = path.join(OUT_ASSETS, outRel);
      await fs.mkdir(path.dirname(outPath), { recursive: true });

      let pipeline = sharp(srcPath);

      if (rel.startsWith("icons" + path.sep)) {
        pipeline = pipeline
          .resize(128, 128, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: 88, alphaQuality: 95, effort: 6 });
      } else if (rel.startsWith("badges" + path.sep)) {
        pipeline = pipeline
          .resize(360, 360, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: 88, alphaQuality: 95, effort: 6 });
      } else if (rel.startsWith("img" + path.sep)) {
        // Keep pixel art backgrounds razor sharp while slashing size
        pipeline = pipeline
          .resize(1920, 1080, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: 84, effort: 6, smartSubsample: false });
      } else {
        // Project screenshots
        pipeline = pipeline
          .resize(1280, 900, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: 80, effort: 6 });
      }

      const info = await pipeline.toFile(outPath);
      totalAfter += info.size;
      const pct = (((stat.size - info.size) / stat.size) * 100).toFixed(0);
      console.log(
        `${rel} -> ${outRel} (${formatBytes(stat.size)} -> ${formatBytes(info.size)}, -${pct}%)`
      );
    } else {
      const outPath = path.join(OUT_ASSETS, rel);
      await fs.mkdir(path.dirname(outPath), { recursive: true });
      await fs.copyFile(srcPath, outPath);
      totalAfter += stat.size;
      console.log(`Copied ${rel} (${formatBytes(stat.size)})`);
    }
  }

  const totalPct = (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1);
  console.log(
    `\nTotal assets: ${formatBytes(totalBefore)} -> ${formatBytes(totalAfter)} (-${totalPct}%)`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
