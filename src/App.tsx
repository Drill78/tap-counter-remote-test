import { useEffect, useState } from 'react';

const STORAGE_KEY = 'tap-counter-count';

function readSavedCount() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  const parsed = saved === null ? 0 : Number.parseInt(saved, 10);

  return Number.isFinite(parsed) ? parsed : 0;
}

export default function App() {
  const [count, setCount] = useState(readSavedCount);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(count));
  }, [count]);

  return (
    <main className="app-shell">
      <section className="counter-panel" aria-label="Tap counter">
        <p className="label">Tap Counter</p>
        <output className="count" aria-live="polite">
          {count}
        </output>
        <div className="actions">
          <button className="tap-button" type="button" onClick={() => setCount((value) => value + 1)}>
            TAP
          </button>
          <button className="reset-button" type="button" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </section>
    </main>
  );
}
