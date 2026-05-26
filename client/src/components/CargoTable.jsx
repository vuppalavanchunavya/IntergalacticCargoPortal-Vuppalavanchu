import { sortCargo } from '../utils/sortCargo.js';

export default function CargoTable({ cargos, role }) {
  const sorted = sortCargo(cargos);

  function renderWeightKgOrLbs(cargo) {
    const kg = cargo?.processedWeight ?? 0;
    if (role === 'ADMIN') {
      return `${kg} KG`;
    }
    const lbs = kg * 2.20462;
    return `${lbs.toFixed(2)} LBS`;
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-[680px] w-full border-separate border-spacing-0 text-left">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
            <th className="px-4 py-3 font-semibold">Cargo Code</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Weight</th>
            <th className="px-4 py-3 font-semibold">Destination</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((cargo) => {
            const date = cargo.date ? new Date(cargo.date) : null;
            const dateText = date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString() : '';
            return (
              <tr
                key={cargo.cargoCode}
                className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
              >
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100">
                  {cargo.cargoCode}
                </td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-200">{dateText}</td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                  {renderWeightKgOrLbs(cargo)}
                </td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-200">{cargo.destination}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

