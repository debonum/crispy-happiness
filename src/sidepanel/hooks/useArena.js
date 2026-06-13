/**
 *
 * src/sidepanel/hooks/useArena.js
 *
 */

import { Ollama } from 'ollama/browser';
import { useState } from 'react';

const ollama = new Ollama({
  host: 'http://localhost:11434',
});

export function useArena() {
  const [loading, setLoading] = useState(false);
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [stats, setStats] = useState({});

  async function stream(model, prompt, setOutput) {
    const start = performance.now();
    let text = '';
    let tokens = 0;

    const stream = await ollama.chat({
      model,
      stream: true,
      messages: [{ role: 'user', content: prompt }],
    });

    for await (const chunk of stream) {
      const content = chunk.message?.content || '';
      text += content;
      tokens += content.split(/\s+/).length;
      setOutput(text);
    }

    const time = (performance.now() - start) / 1000;

    return {
      text,
      latency: time,
      tps: time ? Math.round(tokens / time) : 0,
    };
  }

  async function run({ modelA, modelB, prompt }) {
    setLoading(true);
    setA('');
    setB('');

    const [resA, resB] = await Promise.all([
      stream(modelA, prompt, setA),
      stream(modelB, prompt, setB),
    ]);

    setStats({
      a: resA,
      b: resB,
    });

    setLoading(false);
  }

  return {
    loading,
    a,
    b,
    stats,
    run,
    setA,
    setB,
  };
}
