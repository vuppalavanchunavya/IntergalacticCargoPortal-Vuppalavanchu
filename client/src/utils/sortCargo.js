export function sortCargo(cargos) {
  const safe = Array.isArray(cargos) ? cargos : [];
  const earth = [];
  const nonEarth = [];

  for (const cargo of safe) {
    const destination = cargo?.destination;
    if (typeof destination === 'string' && destination.includes('Earth')) {
      earth.push(cargo);
    } else {
      nonEarth.push(cargo);
    }
  }

  nonEarth.sort((a, b) => (b.processedWeight ?? 0) - (a.processedWeight ?? 0));
  earth.sort((a, b) => (b.processedWeight ?? 0) - (a.processedWeight ?? 0));

  return [...nonEarth, ...earth];
}

