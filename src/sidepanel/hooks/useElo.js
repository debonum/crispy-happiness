/**
 *
 * src/sidepanel/hooks/useElo.js
 *
 */

import { useEffect, useState } from 'react';

export function useElo() {
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    chrome.storage.local.get(['arenaRatings'], (res) => {
      setRatings(res.arenaRatings || {});
    });
  }, []);

  function save(next) {
    setRatings(next);
    chrome.storage.local.set({ arenaRatings: next });
  }

  return [ratings, save];
}
