export function sortCargo(cargos) {
  const safe = Array.isArray(cargos) ? cargos : [];
  return [...safe].sort((a, b) => (b.processedWeight ?? 0) - (a.processedWeight ?? 0));
}

