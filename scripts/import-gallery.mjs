#!/usr/bin/env node
/**
 * Optimise un dossier de photos déjà renommées vers public/images/gallery/
 * et ajoute automatiquement les entrées bilingues FR/EN dans lib/villa-data.ts.
 *
 * Usage :
 *   node scripts/import-gallery.mjs <dossier-source> [options]
 *
 * Options :
 *   --max <px>         Dimension max du plus grand côté (défaut: 1600)
 *   --quality <1-100>  Qualité JPEG (défaut: 82)
 *   --category <cat>   Forcer: exterieurs | interieurs | domaine
 *   --no-ai            Ne pas appeler Gemini (génère depuis le nom du fichier)
 *   --model <name>     Modèle Gemini (défaut: gemini-2.5-flash ou $GEMINI_MODEL)
 *   --concurrency <n>  Nombre d'appels Gemini en parallèle (défaut: 3)
 *   --overwrite        Ré-optimiser les fichiers déjà présents dans public/images/gallery/
 *   --dry-run          Simuler sans écrire les images ni modifier lib/villa-data.ts
 *   --help, -h         Afficher cette aide
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images', 'gallery');
const VILLA_DATA_PATH = path.join(ROOT_DIR, 'lib', 'villa-data.ts');

const SUPPORTED_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.heic',
  '.heif',
  '.tif',
  '.tiff',
]);

const VALID_CATEGORIES = new Set(['exterieurs', 'interieurs', 'domaine']);

const EXTERIOR_KEYWORDS = [
  'piscine',
  'pool',
  'terrasse',
  'terrace',
  'rancho',
  'jardin',
  'garden',
  'entree',
  'entry',
  'palapa',
  'facade',
  'exterieur',
  'exterior',
  'veranda',
  'porche',
  'porch',
  'balcon',
  'balcony',
  'transat',
  'bbq',
  'barbecue',
  'patio',
  'crepuscule',
];

const ESTATE_KEYWORDS = [
  'aerienne',
  'aerial',
  'drone',
  'zenith',
  'domaine',
  'estate',
  'foret',
  'forest',
  'jungle',
  'cote',
  'coast',
  'pacifique',
  'pacific',
  'plage',
  'beach',
  'surf',
  'sentier',
  'trail',
  'faune',
  'wildlife',
  'singe',
  'monkey',
  'toucan',
  'oiseau',
  'bird',
  'perroquet',
  'parrot',
  'baleine',
  'whale',
  'pizote',
  'coati',
  'solaire',
  'solar',
  'colline',
  'hill',
  'matapalo',
  'osa',
  'corcovado',
];

function printHelp() {
  console.log(`Usage :
  node scripts/import-gallery.mjs <dossier-source> [options]

Options :
  --max <px>         Dimension max du plus grand côté (défaut: 1600)
  --quality <1-100>  Qualité JPEG (défaut: 82)
  --category <cat>   Forcer: exterieurs | interieurs | domaine
  --no-ai            Ne pas appeler Gemini (génère depuis le nom du fichier)
  --model <name>     Modèle Gemini (défaut: gemini-2.5-flash ou $GEMINI_MODEL)
  --concurrency <n>  Appels Gemini en parallèle (défaut: 3)
  --overwrite        Ré-optimiser les images déjà présentes
  --dry-run          Afficher le résultat sans modifier aucun fichier
  --help, -h         Afficher cette aide

Notes :
  - Si vos photos sont rangées dans des sous-dossiers nommés exterieurs/,
    interieurs/ ou domaine/, la catégorie est automatiquement déduite.
  - Si GEMINI_API_KEY est défini (env ou .env.local), Gemini génère
    automatiquement les textes FR/EN (title, subtitle, alt) à partir de
    chaque photo optimisée. Sinon, des entrées de base sont générées depuis
    les noms de fichiers.`);
}

function parseArgs(argv) {
  const options = {
    sourceDir: null,
    maxDim: 1600,
    quality: 82,
    category: null,
    noAi: false,
    model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    concurrency: 3,
    overwrite: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--no-ai') {
      options.noAi = true;
    } else if (arg === '--overwrite') {
      options.overwrite = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--max') {
      const value = Number.parseInt(argv[++i], 10);
      if (!Number.isFinite(value) || value < 200 || value > 4096) {
        throw new Error('--max doit être un entier entre 200 et 4096.');
      }
      options.maxDim = value;
    } else if (arg === '--quality') {
      const value = Number.parseInt(argv[++i], 10);
      if (!Number.isFinite(value) || value < 30 || value > 100) {
        throw new Error('--quality doit être un entier entre 30 et 100.');
      }
      options.quality = value;
    } else if (arg === '--category') {
      const value = slugify(argv[++i] || '');
      if (!VALID_CATEGORIES.has(value)) {
        throw new Error('--category doit être : exterieurs, interieurs ou domaine.');
      }
      options.category = value;
    } else if (arg === '--model') {
      const value = argv[++i];
      if (!value) throw new Error('--model requiert un nom de modèle.');
      options.model = value;
    } else if (arg === '--concurrency') {
      const value = Number.parseInt(argv[++i], 10);
      if (!Number.isFinite(value) || value < 1 || value > 10) {
        throw new Error('--concurrency doit être un entier entre 1 et 10.');
      }
      options.concurrency = value;
    } else if (arg.startsWith('--')) {
      throw new Error(`Option inconnue : ${arg}`);
    } else if (!options.sourceDir) {
      options.sourceDir = arg;
    } else {
      throw new Error(`Argument inattendu : ${arg}`);
    }
  }

  return options;
}

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function humanizeSlug(slug) {
  const words = slug.split('-').filter(Boolean);
  if (words.length === 0) return 'Finca Ventanas';
  return words
    .map((word, index) => (index === 0 ? word[0].toUpperCase() + word.slice(1) : word))
    .join(' ');
}

function inferCategoryFromPath(relativePath, slug) {
  const segments = relativePath.split(path.sep).slice(0, -1).map(slugify);
  for (const segment of segments) {
    if (VALID_CATEGORIES.has(segment)) {
      return { category: segment, explicit: true };
    }
  }

  const tokens = new Set(slug.split('-'));
  if (ESTATE_KEYWORDS.some((kw) => tokens.has(kw) || slug.includes(kw))) {
    return { category: 'domaine', explicit: false };
  }
  if (EXTERIOR_KEYWORDS.some((kw) => tokens.has(kw) || slug.includes(kw))) {
    return { category: 'exterieurs', explicit: false };
  }
  return { category: 'interieurs', explicit: false };
}

function fallbackMetadata(slug, category) {
  const readable = humanizeSlug(slug);
  return {
    category,
    fr: {
      alt: `${readable} à Finca Ventanas, Cabo Matapalo`,
      title: readable,
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: `${readable} at Finca Ventanas, Cabo Matapalo`,
      title: readable,
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
    source: 'heuristic',
  };
}

async function loadEnvValue(key) {
  if (process.env[key]) return process.env[key].trim();

  for (const filename of ['.env.local', '.env']) {
    const filePath = path.join(ROOT_DIR, filename);
    try {
      const content = await fs.readFile(filePath, 'utf8');
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const eqIdx = line.indexOf('=');
        if (eqIdx === -1) continue;
        const name = line.slice(0, eqIdx).trim();
        if (name !== key) continue;
        let value = line.slice(eqIdx + 1).trim();
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        return value.trim();
      }
    } catch {
      // Ignore missing env files.
    }
  }

  return '';
}

async function listImagesRecursively(rootDir, currentDir = rootDir) {
  const entries = await fs.readdir(currentDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listImagesRecursively(rootDir, fullPath)));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXTENSIONS.has(ext)) {
        files.push({
          fullPath,
          relativePath: path.relative(rootDir, fullPath),
          ext,
        });
      }
    }
  }

  return files.sort((a, b) =>
    a.relativePath.localeCompare(b.relativePath, 'fr', { numeric: true })
  );
}

async function loadSharp() {
  try {
    const mod = await import('sharp');
    return mod.default || mod;
  } catch {
    return null;
  }
}

async function getSipsDimensions(filePath) {
  const { stdout } = await execFileAsync('/usr/bin/sips', [
    '-g',
    'pixelWidth',
    '-g',
    'pixelHeight',
    filePath,
  ]);
  const widthMatch = stdout.match(/pixelWidth:\s*(\d+)/);
  const heightMatch = stdout.match(/pixelHeight:\s*(\d+)/);
  const width = widthMatch ? Number.parseInt(widthMatch[1], 10) : 0;
  const height = heightMatch ? Number.parseInt(heightMatch[1], 10) : 0;
  if (!width || !height) {
    throw new Error(`Impossible de lire les dimensions de ${filePath}`);
  }
  return { width, height };
}

async function optimizeWithSips(inputPath, outputPath, maxDim, quality) {
  const original = await getSipsDimensions(inputPath);
  const args = [];
  if (Math.max(original.width, original.height) > maxDim) {
    args.push('-Z', String(maxDim));
  }
  args.push('-s', 'format', 'jpeg', '-s', 'formatOptions', String(quality), inputPath, '--out', outputPath);
  await execFileAsync('/usr/bin/sips', args);
  const { width, height } = await getSipsDimensions(outputPath);
  const stats = await fs.stat(outputPath);
  return { width, height, size: stats.size, engine: 'sips' };
}

async function optimizeImage(sharpFn, inputPath, outputPath, maxDim, quality) {
  if (sharpFn) {
    try {
      const info = await sharpFn(inputPath)
        .rotate()
        .resize({
          width: maxDim,
          height: maxDim,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .jpeg({
          quality,
          mozjpeg: true,
          progressive: true,
        })
        .toFile(outputPath);
      return {
        width: info.width,
        height: info.height,
        size: info.size,
        engine: 'sharp',
      };
    } catch {
      // Fallback vers sips (utile sur macOS pour les fichiers HEIC/HEIF).
    }
  }
  return optimizeWithSips(inputPath, outputPath, maxDim, quality);
}

async function readImageDimensions(sharpFn, filePath) {
  if (sharpFn) {
    try {
      const meta = await sharpFn(filePath).metadata();
      if (meta.width && meta.height) {
        return { width: meta.width, height: meta.height };
      }
    } catch {
      // Fallback vers sips.
    }
  }
  return getSipsDimensions(filePath);
}

function escapeSingleQuotes(value) {
  return String(value)
    .replace(/\r?\n|\r/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'");
}

function formatEntry(entry) {
  return [
    '  {',
    `    src: '${escapeSingleQuotes(entry.src)}',`,
    `    category: '${entry.category}',`,
    `    orientation: '${entry.orientation}',`,
    '    fr: {',
    `      alt: '${escapeSingleQuotes(entry.fr.alt)}',`,
    `      title: '${escapeSingleQuotes(entry.fr.title)}',`,
    `      subtitle: '${escapeSingleQuotes(entry.fr.subtitle)}',`,
    '    },',
    '    en: {',
    `      alt: '${escapeSingleQuotes(entry.en.alt)}',`,
    `      title: '${escapeSingleQuotes(entry.en.title)}',`,
    `      subtitle: '${escapeSingleQuotes(entry.en.subtitle)}',`,
    '    },',
    '  },',
  ].join('\n');
}

function findGalleryArrayBounds(content) {
  const declaration = 'const BILINGUAL_GALLERY_PHOTOS: BilingualGalleryPhoto[] = [';
  const startIdx = content.indexOf(declaration);
  if (startIdx === -1) {
    throw new Error('Impossible de trouver BILINGUAL_GALLERY_PHOTOS dans lib/villa-data.ts');
  }
  const arrayStart = startIdx + declaration.length;
  const closeIdx = content.indexOf('\n];', arrayStart);
  if (closeIdx === -1) {
    throw new Error('Impossible de trouver la fermeture ]; de BILINGUAL_GALLERY_PHOTOS');
  }
  return { arrayStart, closeIdx };
}

function getExistingSources(content) {
  const { arrayStart, closeIdx } = findGalleryArrayBounds(content);
  const block = content.slice(arrayStart, closeIdx);
  const existing = new Set();
  const re = /src:\s*['"]([^'"]+)['"]/g;
  let match;
  while ((match = re.exec(block)) !== null) {
    existing.add(match[1]);
  }
  return existing;
}

async function generateMetadataWithGemini({ ai, model, imageBuffer, slug, categoryHint, categoryLocked }) {
  const prompt = [
    'Tu es le rédacteur éditorial de Finca Ventanas, une villa architecturale en teck et lin',
    'perchée à 335 m d’altitude à Cabo Matapalo (péninsule d’Osa, Costa Rica), face à l’océan Pacifique.',
    '',
    'Analyse cette photo et produis les métadonnées bilingues (FR et EN) pour la galerie du site.',
    `Nom du fichier (indice de contexte) : ${slug}`,
    categoryLocked
      ? `Catégorie imposée : ${categoryHint}`
      : `Catégorie probable : ${categoryHint} (choisis parmi: exterieurs, interieurs, domaine)`,
    '',
    'Règles de style (ton sobre, précis, naturel, sans superlatifs publicitaires) :',
    '- title : 3 à 6 mots, évocateur et concis.',
    '- subtitle : 6 à 12 mots, décrit les matières, la lumière ou la vue.',
    '- alt : 10 à 18 mots, description factuelle utile pour le SEO et l’accessibilité.',
    '- Utilise des apostrophes typographiques (’) en français et en anglais.',
    '- N’invente pas d’éléments absents de la photo.',
  ].join('\n');

  const responseSchema = {
    type: 'object',
    properties: {
      category: {
        type: 'string',
        enum: ['exterieurs', 'interieurs', 'domaine'],
      },
      fr: {
        type: 'object',
        properties: {
          alt: { type: 'string' },
          title: { type: 'string' },
          subtitle: { type: 'string' },
        },
        required: ['alt', 'title', 'subtitle'],
      },
      en: {
        type: 'object',
        properties: {
          alt: { type: 'string' },
          title: { type: 'string' },
          subtitle: { type: 'string' },
        },
        required: ['alt', 'title', 'subtitle'],
      },
    },
    required: ['category', 'fr', 'en'],
  };

  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                inlineData: {
                  mimeType: 'image/jpeg',
                  data: imageBuffer.toString('base64'),
                },
              },
              { text: prompt },
            ],
          },
        ],
        config: {
          responseMimeType: 'application/json',
          responseJsonSchema: responseSchema,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      const finalCategory = categoryLocked
        ? categoryHint
        : VALID_CATEGORIES.has(parsed.category)
          ? parsed.category
          : categoryHint;

      if (
        !parsed?.fr?.alt ||
        !parsed?.fr?.title ||
        !parsed?.fr?.subtitle ||
        !parsed?.en?.alt ||
        !parsed?.en?.title ||
        !parsed?.en?.subtitle
      ) {
        throw new Error('Réponse JSON Gemini incomplète.');
      }

      return {
        category: finalCategory,
        fr: parsed.fr,
        en: parsed.en,
        source: 'gemini',
      };
    } catch (error) {
      lastError = error;
      if (attempt < 2) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  throw lastError;
}

async function runWithConcurrency(items, concurrency, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const current = nextIndex;
      nextIndex += 1;
      results[current] = await worker(items[current], current);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, runWorker));
  return results;
}

function formatKb(bytes) {
  return `${Math.round(bytes / 1024)} Ko`;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help || !options.sourceDir) {
    printHelp();
    process.exit(options.help ? 0 : 1);
  }

  const sourceDir = path.resolve(process.cwd(), options.sourceDir);
  const stat = await fs.stat(sourceDir).catch(() => null);
  if (!stat || !stat.isDirectory()) {
    throw new Error(`Dossier introuvable : ${sourceDir}`);
  }

  const images = await listImagesRecursively(sourceDir);
  if (images.length === 0) {
    console.log('Aucune image supportée trouvée dans', sourceDir);
    return;
  }

  const sharpFn = await loadSharp();
  const villaDataContent = await fs.readFile(VILLA_DATA_PATH, 'utf8');
  const existingSources = getExistingSources(villaDataContent);

  if (!options.dryRun) {
    await fs.mkdir(OUTPUT_DIR, { recursive: true });
  }

  const seenSlugs = new Set();
  const tasks = [];
  for (const image of images) {
    const rawBase = path.basename(image.relativePath, path.extname(image.relativePath));
    const slug = slugify(rawBase);
    if (!slug) {
      console.warn(`! Ignoré (nom invalide après nettoyage) : ${image.relativePath}`);
      continue;
    }
    if (seenSlugs.has(slug)) {
      console.warn(`! Doublon ignoré dans le lot (${slug}.jpg) : ${image.relativePath}`);
      continue;
    }
    seenSlugs.add(slug);

    const inferred = inferCategoryFromPath(image.relativePath, slug);
    const category = options.category ?? inferred.category;
    const categoryLocked = Boolean(options.category || inferred.explicit);
    const fileName = `${slug}.jpg`;
    const outputPath = path.join(OUTPUT_DIR, fileName);
    const src = `/images/gallery/${fileName}`;

    tasks.push({
      ...image,
      slug,
      fileName,
      outputPath,
      src,
      category,
      categoryLocked,
    });
  }

  console.log(
    `Traitement de ${tasks.length} image(s) (moteur: ${sharpFn ? 'sharp (+ fallback sips)' : 'sips'}, max: ${options.maxDim}px, qualité: ${options.quality}${options.dryRun ? ', DRY-RUN' : ''})...`
  );

  // Étape 1 : optimisation
  const optimizedTasks = [];
  let totalInputBytes = 0;
  let totalOutputBytes = 0;
  let optimizedCount = 0;

  for (const task of tasks) {
    const inputStat = await fs.stat(task.fullPath);

    const existsOnDisk = await fs
      .access(task.outputPath)
      .then(() => true)
      .catch(() => false);

    if (options.dryRun) {
      const dims = await readImageDimensions(sharpFn, task.fullPath);
      const orientation = dims.width >= dims.height ? 'landscape' : 'portrait';
      optimizedTasks.push({
        ...task,
        orientation,
        width: dims.width,
        height: dims.height,
        alreadyExists: existsOnDisk,
      });
      continue;
    }

    if (existsOnDisk && !options.overwrite) {
      const dims = await readImageDimensions(sharpFn, task.outputPath);
      const outStat = await fs.stat(task.outputPath);
      const orientation = dims.width >= dims.height ? 'landscape' : 'portrait';
      console.log(`= [existant] ${task.fileName} (${dims.width}×${dims.height}, ${formatKb(outStat.size)})`);
      optimizedTasks.push({
        ...task,
        orientation,
        width: dims.width,
        height: dims.height,
      });
      continue;
    }

    const result = await optimizeImage(
      sharpFn,
      task.fullPath,
      task.outputPath,
      options.maxDim,
      options.quality
    );
    totalInputBytes += inputStat.size;
    totalOutputBytes += result.size;
    optimizedCount += 1;
    const orientation = result.width >= result.height ? 'landscape' : 'portrait';
    console.log(
      `✓ ${task.relativePath} -> ${task.fileName} (${result.width}×${result.height}, ${formatKb(inputStat.size)} -> ${formatKb(result.size)}, ${result.engine})`
    );
    optimizedTasks.push({
      ...task,
      orientation,
      width: result.width,
      height: result.height,
    });
  }

  // Étape 2 : filtrer les entrées à ajouter dans villa-data.ts
  const pendingEntries = optimizedTasks.filter((task) => !existingSources.has(task.src));
  const skippedEntriesCount = optimizedTasks.length - pendingEntries.length;

  if (pendingEntries.length === 0) {
    console.log(
      `\nAucune nouvelle entrée à ajouter dans lib/villa-data.ts (${skippedEntriesCount} déjà présente(s)).`
    );
    return;
  }

  // Étape 3 : génération des métadonnées FR/EN
  const apiKey = options.noAi ? '' : await loadEnvValue('GEMINI_API_KEY');
  const canUseAi = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
  let ai = null;

  if (canUseAi && !options.dryRun) {
    const { GoogleGenAI } = await import('@google/genai');
    ai = new GoogleGenAI({ apiKey });
    console.log(`\nGénération des légendes bilingues via Gemini (${options.model})...`);
  } else if (!options.dryRun) {
    console.log(
      options.noAi
        ? '\nOption --no-ai active : génération des entrées depuis les noms de fichiers.'
        : '\nGEMINI_API_KEY absent : génération des entrées depuis les noms de fichiers (définissez GEMINI_API_KEY pour des légendes IA).'
    );
  }

  let geminiCount = 0;
  let heuristicCount = 0;

  const newEntries = await runWithConcurrency(
    pendingEntries,
    ai ? options.concurrency : 1,
    async (task) => {
      if (!ai) {
        heuristicCount += 1;
        return {
          ...task,
          ...fallbackMetadata(task.slug, task.category),
        };
      }

      try {
        const imageBuffer = await fs.readFile(task.outputPath);
        const generated = await generateMetadataWithGemini({
          ai,
          model: options.model,
          imageBuffer,
          slug: task.slug,
          categoryHint: task.category,
          categoryLocked: task.categoryLocked,
        });
        geminiCount += 1;
        console.log(`✦ [AI] ${task.fileName} [${generated.category}] — ${generated.fr.title}`);
        return {
          ...task,
          ...generated,
        };
      } catch (error) {
        heuristicCount += 1;
        console.warn(
          `! Fallback nom de fichier pour ${task.fileName} (${error?.message || error})`
        );
        return {
          ...task,
          ...fallbackMetadata(task.slug, task.category),
        };
      }
    }
  );

  // Étape 4 : insertion dans lib/villa-data.ts
  const formattedBlock = newEntries.map(formatEntry).join('\n');

  if (options.dryRun) {
    console.log('\n--- Aperçu des entrées qui seraient ajoutées (DRY-RUN) ---');
    console.log(formattedBlock);
    console.log(
      `\nRésumé DRY-RUN : ${newEntries.length} nouvelle(s) entrée(s), ${skippedEntriesCount} déjà dans villa-data.ts.`
    );
    return;
  }

  const { closeIdx } = findGalleryArrayBounds(villaDataContent);
  const before = villaDataContent.slice(0, closeIdx);
  const after = villaDataContent.slice(closeIdx);
  const updated = `${before}\n${formattedBlock}${after}`;

  await fs.writeFile(VILLA_DATA_PATH, updated, 'utf8');

  console.log('\n=== Terminé ===');
  console.log(`Images optimisées        : ${optimizedCount}`);
  if (optimizedCount > 0) {
    console.log(`Poids total avant/après  : ${formatKb(totalInputBytes)} -> ${formatKb(totalOutputBytes)}`);
  }
  console.log(`Entrées ajoutées         : ${newEntries.length} (${geminiCount} Gemini, ${heuristicCount} depuis nom de fichier)`);
  console.log(`Entrées déjà présentes   : ${skippedEntriesCount}`);
  if (heuristicCount > 0) {
    console.log(
      `À relire dans villa-data.ts : ${heuristicCount} entrée(s) générée(s) depuis les noms de fichiers.`
    );
  }
  console.log('Vérification conseillée  : npm run build');
}

main().catch((error) => {
  console.error('Erreur :', error?.message || error);
  process.exit(1);
});
