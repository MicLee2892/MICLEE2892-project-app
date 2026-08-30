import { cpuConfig } from './cpuRacers';
import { TRACK_LENGTH } from './constants';

// Presentational only: renders 4 lanes from the positions passed in.
function RaceTrack({ positions, trackClass }) {
  return (
    <div className={`track-container ${trackClass}`}>
      {/* Player lane */}
      <div className="lane">
        <span className="lane-label">You</span>
        <div className="lane-path">
          <div
            className="racer-dot player-dot"
            style={{ left: `${(positions.player / TRACK_LENGTH) * 100}%` }}
          />
          <span className="finish-flag">🏁</span>
        </div>
      </div>

      {/* CPU lanes */}
      {cpuConfig.map(({ key, label }) => (
        <div className="lane" key={key}>
          <span className="lane-label">{label}</span>
          <div className="lane-path">
            <div
              className={`racer-dot ${key}-dot`}
              style={{ left: `${(positions[key] / TRACK_LENGTH) * 100}%` }}
            />
            <span className="finish-flag">🏁</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RaceTrack;