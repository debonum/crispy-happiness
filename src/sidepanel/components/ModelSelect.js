/**
 *
 * src/sidepanel/components/ModelSelect.js
 *
 */

export default function ModelSelect({ label, value, setValue, models }) {
  return (
    <div>
      <div className="text-sm mb-1">{label}</div>
      <select
        className="w-full p-2 bg-slate-800 rounded"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        {models.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  );
}
