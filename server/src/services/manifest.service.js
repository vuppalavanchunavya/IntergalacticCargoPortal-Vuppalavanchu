import prisma from '../config/prisma.js';
import { isPrime } from '../utils/isPrime.js';

const MANIFEST_LINE_REGEX =
  /^\[(\d{4}-\d{2}-\d{2})\]\s*\|\|\s*(CRG-\d+)\s*::\s*(-?\d+)\s*>>\s*(.+)$/;

export function parseManifestLine(line) {
  const trimmed = line.trim();
  if (!trimmed) {
    return { error: 'malformed' };
  }

  const match = trimmed.match(MANIFEST_LINE_REGEX);
  if (!match) {
    return { error: 'malformed' };
  }

  const [, dateStr, cargoCode, weightStr, destination] = match;
  const originalWeight = Number.parseInt(weightStr, 10);
  const date = new Date(`${dateStr}T00:00:00.000Z`);

  if (Number.isNaN(originalWeight) || originalWeight < 0 || Number.isNaN(date.getTime())) {
    return { error: 'malformed' };
  }

  return {
    date,
    cargoCode,
    originalWeight,
    destination: destination.trim(),
  };
}

export function calculateProcessedWeight(originalWeight, destination) {
  let processed = originalWeight;

  if (destination.includes('Sector-7')) {
    processed = Math.round(originalWeight * 1.45);
  } else {
    processed = Math.round(processed);
  }

  return processed;
}

export async function processManifestContent(content) {
  const lines = content.split(/\r?\n/);
  const reasons = [];
  let inserted = 0;
  let skipped = 0;

  const existingCargo = await prisma.cargo.findMany({
    select: { cargoCode: true },
  });
  const existingCodes = new Set(existingCargo.map((c) => c.cargoCode));
  const seenInFile = new Set();

  for (const line of lines) {
    const parsed = parseManifestLine(line);

    if (parsed.error) {
      if (line.trim()) {
        skipped += 1;
        reasons.push({ line: line.trim(), reason: 'malformed' });
      }
      continue;
    }

    const { date, cargoCode, originalWeight, destination } = parsed;

    if (seenInFile.has(cargoCode)) {
      skipped += 1;
      reasons.push({ cargoCode, reason: 'duplicate' });
      continue;
    }
    seenInFile.add(cargoCode);

    if (existingCodes.has(cargoCode)) {
      skipped += 1;
      reasons.push({ cargoCode, reason: 'duplicate' });
      continue;
    }

    const processedWeight = calculateProcessedWeight(originalWeight, destination);

    if (isPrime(processedWeight)) {
      skipped += 1;
      reasons.push({ cargoCode, reason: 'prime_weight' });
      continue;
    }

    try {
      await prisma.cargo.create({
        data: {
          cargoCode,
          date,
          originalWeight,
          processedWeight,
          destination,
        },
      });
      existingCodes.add(cargoCode);
      inserted += 1;
    } catch (error) {
      if (error.code === 'P2002') {
        skipped += 1;
        reasons.push({ cargoCode, reason: 'duplicate' });
      } else {
        throw error;
      }
    }
  }

  return { inserted, skipped, reasons };
}

export async function getAllCargo() {
  return prisma.cargo.findMany({
    orderBy: { createdAt: 'asc' },
  });
}
