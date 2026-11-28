import { statusLabels } from "../utils";

const styles = {
  active: "bg-green-100 text-green-700",
  expired: "bg-red-100 text-red-700",
  "no-visits": "bg-amber-100 text-amber-700",
  none: "bg-gray-100 text-gray-600",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

export default StatusBadge;