import { getStatus, matchesSearch } from "../utils";
import StatusBadge from "./StatusBadge";

function ClientList({ clients, query, selectedId, onSelect }) {
  const filtered = clients.filter((c) => matchesSearch(c, query));

  return (
    <aside className="flex w-full shrink-0 flex-col rounded-xl border border-gray-200 bg-white p-3 md:w-80">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900">Клиенты</h2>
        <span className="text-xs text-gray-500">{filtered.length}</span>
      </div>

      {filtered.length === 0 ? (
        <p className="py-4 text-center text-sm text-gray-500">
          Ничего не найдено
        </p>
      ) : (
        <ul className="max-h-80 space-y-1 overflow-y-auto md:max-h-[calc(100vh-140px)]">
          {filtered.map((c) => {
            const status = getStatus(c.membership);
            const active = selectedId === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => onSelect(c.id)}
                  className={`flex w-full flex-col gap-1 rounded-lg px-3 py-2.5 text-left transition ${
                    active
                      ? "border border-blue-200 bg-blue-50"
                      : "border border-transparent hover:bg-gray-50"
                  }`}
                >
                  <span className="text-sm font-semibold text-gray-900">
                    {c.name}
                  </span>
                  <span className="text-xs text-gray-500">{c.phone}</span>
                  <StatusBadge status={status} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}

export default ClientList;