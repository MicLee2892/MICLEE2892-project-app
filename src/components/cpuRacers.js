import { useEffect } from 'react';
import { RACE_STATUS, TRACK_LENGTH } from './constants';

// AI control: adjust speed (ms per step, lower = faster) or add/remove racers here.
export const cpuConfig = [
  { key: 'cpu1', label: 'CPU 1', speed: 2200 }, // slow
  { key: 'cpu2', label: 'CPU 2', speed: 1800 }, // medium
  { key: 'cpu3', label: 'CPU 3', speed: 1500 }, // fast
];

export function useCpuRacers(raceStatus, setPositions, setWinner, setRaceStatus) {
  useEffect(() => {
    if (raceStatus !== RACE_STATUS.RACING) return;

    const intervals = cpuConfig.map(({ key, speed }) =>
      setInterval(() => {
        setPositions((prev) => {
          if (prev[key] >= TRACK_LENGTH) return prev;
          const nextPos = prev[key] + 1;
          const updated = { ...prev, [key]: nextPos };
          if (nextPos === TRACK_LENGTH) {
            setWinner((w) => w || key);
            setRaceStatus(RACE_STATUS.FINISHED);
          }
          return updated;
        });
      }, speed)
    );

    return () => intervals.forEach(clearInterval);
  }, [raceStatus, setPositions, setWinner, setRaceStatus]);
}