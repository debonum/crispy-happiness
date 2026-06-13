/**
 *
 * src/sidepanel/components/VoteBar.js
 *
 */

export default function VoteBar({ onVoteA, onVoteB }) {
  return (
    <div className="flex gap-2">
      <button onClick={onVoteA} className="bg-green-700 px-3 py-2 rounded">
        Left Wins
      </button>

      <button onClick={onVoteB} className="bg-green-700 px-3 py-2 rounded">
        Right Wins
      </button>
    </div>
  );
}
