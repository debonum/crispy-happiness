/**
 *
 * src/sidepanel/Sidepanel.js
 *
 */

import { useState } from 'react';
import { useOllamaModels } from './hooks/useOllamaModels';
import { useArena } from './hooks/useArena';
import { useElo } from './hooks/useElo';
import { updateElo } from './utils/elo';

import ModelSelect from './components/ModelSelect';
import PromptBox from './components/PromptBox';
import ResponsePanel from './components/ResponsePanel';
import VoteBar from './components/VoteBar';

export const Sidepanel = () => {
  const models = useOllamaModels();
  const [ratings, saveRatings] = useElo();

  const [modelA, setModelA] = useState('');
  const [modelB, setModelB] = useState('');
  const [prompt, setPrompt] = useState('');
  const [winner, setWinner] = useState(null);

  const arena = useArena();

  function run() {
    arena.run({ modelA, modelB, prompt });
  }

  function vote(side) {
    const a = ratings[modelA] || 1200;
    const b = ratings[modelB] || 1200;

    const updated = updateElo(a, b, side);

    saveRatings({
      ...ratings,
      [modelA]: updated.a,
      [modelB]: updated.b,
    });

    setWinner(side);
  }

  return (
    <div className="w-[1000px] p-4 bg-slate-950 text-white">
      <h1 className="text-xl font-bold mb-3">Ollama Arena</h1>

      <div className="grid grid-cols-2 gap-2">
        <ModelSelect label="Model A" value={modelA} setValue={setModelA} models={models} />

        <ModelSelect label="Model B" value={modelB} setValue={setModelB} models={models} />
      </div>

      <div className="mt-3">
        <PromptBox value={prompt} setValue={setPrompt} />
      </div>

      <button onClick={run} className="mt-3 bg-blue-600 px-4 py-2 rounded">
        Run Arena
      </button>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <ResponsePanel title={modelA} text={arena.a} />
        <ResponsePanel title={modelB} text={arena.b} />
      </div>

      <div className="mt-4">
        <VoteBar onVoteA={() => vote('A')} onVoteB={() => vote('B')} />
      </div>

      <div className="text-sm mt-3 opacity-70">
        {modelA}: {ratings[modelA] || 1200} | {modelB}: {ratings[modelB] || 1200}
      </div>
    </div>
  );
};

export default Sidepanel;
