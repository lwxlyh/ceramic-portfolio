import sharp from "sharp";
import { readdirSync, statSync } from "fs";
import { join, extname } from "path";

const PUBLIC_DIR = "public";
const MAX_WIDTH = 1600;
const JPEG_QUALITY = 70;
const PNG_QUALITY = 70;

async function walk(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
    } else {
      const ext = extname(entry.name).toLowerCase();
      if ([".jpg", ".jpeg", ".png"].includes(ext)) {
        await compress(full, ext);
      }
    }
  }
}

async function compress(filePath, ext) {
  const originalSize = statSync(filePath).size;
  try {
    let pipeline = sharp(filePath).resize(MAX_WIDTH, MAX_WIDTH, {
      fit: "inside",
      withoutEnlargement: true,
    });

    if (ext === ".png") {
      pipeline = pipeline.png({ quality: PNG_QUALITY, compressionLevel: 9 });
    } else {
      pipeline = pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true });
    }

    const tmpPath = filePath + ".tmp";
    await pipeline.toFile(tmpPath);

    const newSize = statSync(tmpPath).size;
    const reduction = ((1 - newSize / originalSize) * 100).toFixed(0);

    if (newSize < originalSize) {
      const { renameSync, unlinkSync } = await import("fs");
      unlinkSync(filePath);
      renameSync(tmpPath, filePath);
      console.log(
        `✓ ${filePath}: ${(originalSize / 1024 / 1024).toFixed(1)}MB → ${(newSize / 1024 / 1024).toFixed(1)}MB (${reduction}%)`
      );
    } else {
      const { unlinkSync } = await import("fs");
      unlinkSync(tmpPath);
      console.log(`- ${filePath}: 已是最优大小 (${(originalSize / 1024 / 1024).toFixed(1)}MB)`);
    }
  } catch (err) {
    console.error(`✗ ${filePath}: ${err.message}`);
  }
}

console.log("开始压缩图片 (max width: 2000px, JPEG quality: 80)...\n");
const start = Date.now();
await walk(PUBLIC_DIR);
const elapsed = ((Date.now() - start) / 1000).toFixed(1);
console.log(`\n完成! 耗时 ${elapsed}s`);
