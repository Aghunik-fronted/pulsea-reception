import { useState } from "react";

function SellMembership({ plans, onSell }) {
  const [planId, setPlanId] = useState(plans[0]?.id ?? 1);

  return (
    <section className="border-t border-gray-200 pt-4">
      <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-gray-500">
        Продажа абонемента
      </h3>

      <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {plans.map((p) => {
          const active = planId === p.id;
          return (
            <label
              key={p.id}
              className={`flex cursor-pointer flex-col gap-1 rounded-lg border p-3 transition ${
                active
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="plan"
                value={p.id}
                checked={active}
                onChange={() => setPlanId(p.id)}
                className="sr-only"
              />
              <span className="text-sm font-semibold text-gray-900">
                {p.title}
              </span>
              <span className="text-xs text-gray-500">
                {p.visits === null ? "Безлимит" : `${p.visits} занятий`} ·{" "}
                {p.days} дней
              </span>
              <span className="mt-1 text-base font-bold text-gray-900">
                {p.price.toLocaleString("ru-RU")} ₽
              </span>
            </label>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onSell(planId)}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Продать
      </button>
    </section>
  );
}

export default SellMembership;