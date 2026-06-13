/**
 *
 * src/sidepanel/components/PromptBox.js
 *
 */

export default function PromptBox({ value, setValue }) {
  return (
    <textarea
      className="w-full h-28 p-3 bg-slate-900 rounded"
      placeholder="Enter prompt..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
