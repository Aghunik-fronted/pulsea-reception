import { useMemo, useState } from "react";
import { clients as initialClients, plans } from "./data";
import { calcEndDate, isMembershipActive, todayISO } from "./utils";
import useLocalStorage from "./hooks/useLocalStorage";
import ClientList from "./components/ClientList";
import ClientCard from "./components/ClientCard";

function App() {
  const [clients, setClients] = useLocalStorage(
    "pulsea:clients",
    initialClients
  );
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const selected = useMemo(
    () => clients.find((c) => c.id === selectedId) ?? null,
    [clients, selectedId]
  );

  function handleMarkVisit(clientId) {
    const today = todayISO();
    setClients((prev) =>
      prev.map((c) => {
        if (c.id !== clientId) return c;
        if (!isMembershipActive(c.membership)) return c;
        if (c.visits.includes(today)) return c;

        const membership = c.membership;
        const isUnlimited = membership.visitsLeft === null;

        return {
          ...c,
          membership: {
            ...membership,
            visitsLeft: isUnlimited
              ? null
              : Math.max(0, (membership.visitsLeft ?? 0) - 1),
          },
          visits: [today, ...c.visits],
        };
      })
    );
  }

  function handleSell(clientId, planId) {
    const plan = plans.find((p) => p.id === planId);
    if (!plan) return;

    setClients((prev) =>
      prev.map((c) => {
        if (c.id !== clientId) return c;
        if (isMembershipActive(c.membership)) return c;
        return {
          ...c,
          membership: {
            planId: plan.id,
            endDate: calcEndDate(plan.days),
            visitsLeft: plan.visits,
          },
        };
      })
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-5 py-4">
        <h1 className="text-lg font-bold">Pulsea · Ресепшен</h1>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по имени или телефону"
          className="w-full max-w-md flex-1 rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-500"
        />
      </header>

      <main className="flex flex-col items-start gap-4 p-4 md:flex-row md:p-5">
        <ClientList
          clients={clients}
          query={query}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />

        <div className="w-full min-w-0 flex-1">
          {selected ? (
            <ClientCard
              client={selected}
              plans={plans}
              onMarkVisit={handleMarkVisit}
              onSell={handleSell}
            />
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
              Выберите клиента из списка
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;