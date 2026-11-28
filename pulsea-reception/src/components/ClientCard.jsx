import { formatDate, getStatus, isMembershipActive } from "../utils";
import StatusBadge from "./StatusBadge";
import SellMembership from "./SellMembership";

function ClientCard({ client, plans, onMarkVisit, onSell }) {
  const status = getStatus(client.membership);
  const active = isMembershipActive(client.membership);
  const plan = client.membership
    ? plans.find((p) => p.id === client.membership.planId)
    : undefined;

  const sortedVisits = [...client.visits].sort((a, b) => b.localeCompare(a));

  return (
    <section className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{client.name}</h2>
          <p className="mt-1 text-sm text-gray-500">{client.phone}</p>
        </div>
        <StatusBadge status={status} />
      </header>

      <div>
        <h3 className="mb-2.5 text-sm font-medium uppercase tracking-wide text-gray-500">
          Абонемент
        </h3>
        {client.membership && plan ? (
          <dl className="grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[160px_1fr]">
            <dt className="text-gray-500">Тариф</dt>
            <dd className="font-semibold text-gray-900">{plan.title}</dd>
            <dt className="text-gray-500">Действует до</dt>
            <dd className="font-semibold text-gray-900">
              {formatDate(client.membership.endDate)}
            </dd>
            <dt className="text-gray-500">Остаток занятий</dt>
            <dd className="font-semibold text-gray-900">
              {client.membership.visitsLeft === null
                ? "Безлимит"
                : client.membership.visitsLeft}
            </dd>
          </dl>
        ) : (
          <p className="text-sm text-gray-500">Абонемента нет</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!active}
          onClick={() => onMarkVisit(client.id)}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Отметить посещение
        </button>
        {!active && (
          <span className="text-sm text-gray-500">
            Нет активного абонемента
          </span>
        )}
      </div>

      {!active && (
        <SellMembership
          plans={plans}
          onSell={(planId) => onSell(client.id, planId)}
        />
      )}

      <div>
        <h3 className="mb-2.5 text-sm font-medium uppercase tracking-wide text-gray-500">
          История посещений
        </h3>
        {sortedVisits.length === 0 ? (
          <p className="text-sm text-gray-500">Посещений пока нет</p>
        ) : (
          <ul className="flex flex-col gap-1.5 text-sm">
            {sortedVisits.map((d) => (
              <li
                key={d}
                className="rounded-lg bg-gray-50 px-3 py-1.5 text-gray-800"
              >
                {formatDate(d)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default ClientCard;