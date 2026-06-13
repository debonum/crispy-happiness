/**
 *
 * src/sidepanel/hooks/useOllamaHooks.js
 *
 */

import { useEffect, useState } from 'react';
import { Ollama } from 'ollama/browser';

const ollama = new Ollama({
  host: 'http://localhost:11434',
});

export function useOllamaModels() {
  const [models, setModels] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await ollama.list();
      setModels(res.models.map((m) => m.name));
    }

    load();
  }, []);

  return models;
}
