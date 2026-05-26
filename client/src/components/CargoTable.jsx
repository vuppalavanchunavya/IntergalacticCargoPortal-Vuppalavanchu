import { sortCargo } from '../utils/sortCargo.js';

export default function CargoTable({ cargos, role }) {
  const sorted = sortCargo(cargos);

  function renderWeight(cargo) {
    const kg = cargo?.processedWeight ?? 0;
    if (role === 'ADMIN') {
      return `${kg} KG`;
    }
    const lbs = kg * 2.20462;
    return `${lbs.toFixed(2)} LBS`;
  }

  function isEarth(destination) {
    return typeof destination === 'string' && destination.includes('Earth');
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-[680px] w-full border-separate border-spacing-0 text-left">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
            <th className="px-4 py-3 font-semibold">Cargo Code</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">
              Weight&nbsp;
              <span className="text-xs font-normal text-gray-500">
                ({role === 'ADMIN' ? 'KG' : 'LBS'})
              </span>
            </th>
            <th className="px-4 py-3 font-semibold">Destination</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((cargo) => {
            const date = cargo.date ? new Date(cargo.date) : null;
            const dateText =
              date && !Number.isNaN(date.getTime())
                ? date.toLocaleDateString()
                : '';
            const earthRow = isEarth(cargo.destination);

            return (
              <tr
                key={cargo.cargoCode}
                className={`border-b last:border-b-0 ${
                  earthRow
                    ? 'border-blue-100 bg-blue-50 dark:border-blue-900 dark:bg-blue-950'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100">
                  {cargo.cargoCode}
                </td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                  {dateText}
                </td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                  {renderWeight(cargo)}
                </td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                  {cargo.destination}
                  {earthRow ? (
                    <span className="ml-2 rounded bg-blue-100 px-1.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900 dark:text-blue-200">
                      pinned bottom
                    </span>
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
