import { useState } from 'react';
import './App.css';
import { getRandomWord } from './components/wordBank';
import { cpuConfig, useCpuRacers } from './components/cpuRacers';
import RaceTrack from './components/RaceTrack';
import { RACE_STATUS, TRACK_LENGTH } from './components/constants';

// Builds a fresh { player: 0, cpu1: 0, ... } object from cpuConfig,
// so adding/removing a CPU in cpuRacers.js updates this automatically.
function initialPositions() {
  const pos = { player: 0 };
  cpuConfig.forEach((c) => { pos[c.key] = 0; });
  return pos;
}

function App() {
  // Which screen is showing: 'splash' (title/start) or 'game' (the race).
  const [currentScreen, setCurrentScreen] = useState('splash');

  // Race state
  const [raceStatus, setRaceStatus] = useState(RACE_STATUS.READY);

  const [typedWord, setTypedWord] = useState('');

  const [targetWord, setTargetWord] = useState(() => getRandomWord());

  const [positions, setPositions] = useState(initialPositions);

  const [winner, setWinner] = useState(null);

  useCpuRacers(raceStatus, setPositions, setWinner, setRaceStatus);

  // Splash 
  const handleEnter = () => {
    setCurrentScreen('game');
  };

  // Start/Resume: begins or continues the race.
  const handleStart = () => {
    setRaceStatus(RACE_STATUS.RACING);
  };

  // Pause
  const handlePause = () => {
    setRaceStatus(RACE_STATUS.PAUSED);
  };

  // Reset
  const handleReset = () => {
    setRaceStatus(RACE_STATUS.READY);
    setPositions(initialPositions());
    setWinner(null);
    setTypedWord('');
    setTargetWord(getRandomWord());
  };

  // Fires on every keystroke in the text field.
  // Sanitizes input (letters only), then checks for a correct match.
  const handleWordChange = (e) => {
    if (raceStatus !== RACE_STATUS.RACING) return; // ignore typing when not racing

    const rawValue = e.target.value;
    // Strip non-letters and cap length so the field can't run away.
    const sanitized = rawValue.replace(/[^a-zA-Z]/g, '').slice(0, targetWord.length + 5);

    if (sanitized.toLowerCase() === targetWord.toLowerCase()) {
      // Correct word: advance the player, clear the field, issue the next word.
      setPositions((prev) => {
        const nextPos = Math.min(prev.player + 1, TRACK_LENGTH);
        const updated = { ...prev, player: nextPos };
        if (nextPos === TRACK_LENGTH) {
          setWinner((w) => w || 'player');
          setRaceStatus(RACE_STATUS.FINISHED);
        }
        return updated;
      });
      setTypedWord('');
      setTargetWord((prevWord) => getRandomWord(prevWord));
    } else {
      setTypedWord(sanitized);
    }
  };

  // CSS class for the track's border color, based on current race status.
  const trackClass =
    raceStatus === RACE_STATUS.RACING ? 'status-racing' :
    raceStatus === RACE_STATUS.PAUSED ? 'status-paused' : 'status-ready';

  // Message shown once someone has won the race.
  const winnerText = winner
    ? winner === 'player'
      ? 'You win! 🏆'
      : `${cpuConfig.find((c) => c.key === winner).label} wins the race!`
    : null;

  // --- Splash / cover screen ---
  if (currentScreen === 'splash') {
    return (
      <div className="App">
        <header className="splash-screen">
          <h1>Keyboard Racer</h1>
          <p className="splash-subtitle">Test your typing speed</p>
          <button className="splash-start-btn" onClick={handleEnter}>
            Start
          </button>
        </header>
      </div>
    );
  }

  // --- Game screen ---
  return (
    <div className="App">
      <header className="App-header-bar">
        <h1>Keyboard Racer</h1>
      </header>

      <main className="App-main">
        <RaceTrack positions={positions} trackClass={trackClass} />

        <p className="status-text">Status: {raceStatus}</p>

        {winnerText && <p className="winner-banner">{winnerText}</p>}

        {!winner && (
          <>
            <p className="target-word">
              Type this word: <strong>{targetWord}</strong>
            </p>

            <div className="input-area">
              <label htmlFor="word-input" className="visually-hidden">
                Type the target word
              </label>
              <input
                id="word-input"
                type="text"
                placeholder="Type the word here..."
                className="word-input"
                value={typedWord}
                onChange={handleWordChange}
                disabled={raceStatus !== RACE_STATUS.RACING}
              />
            </div>

            {typedWord.length > 0 && (
              <p className="input-feedback incorrect">Keep typing...</p>
            )}
          </>
        )}

        {/* Start / Pause / Reset controls */}
        <div className="button-area">
          <button
            className="start-btn"
            onClick={handleStart}
            disabled={raceStatus === RACE_STATUS.RACING || raceStatus === RACE_STATUS.FINISHED}
          >
            Start Race
          </button>

          <button
            className="pause-btn"
            onClick={handlePause}
            disabled={raceStatus !== RACE_STATUS.RACING}
          >
            Pause Race
          </button>

          <button className="reset-btn" onClick={handleReset}>
            Reset
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;