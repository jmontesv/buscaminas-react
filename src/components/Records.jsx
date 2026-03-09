import { useRecords } from "../contexts/RecordsContext"
import { formatTime } from "../utils/formatTime"
import "./Records.css"

export default function Records() {
  const { bestTimes } = useRecords()
  const sizes = Object.keys(bestTimes).sort((a, b) => Number(a) - Number(b))

  return (
    <div className="records">
      <h2>🏆 Mejores Tiempos</h2>
      {sizes.length === 0 ? (
        <p>Aún no hay récords guardados.</p>
      ) : (
        <ul>
          {sizes.map((size) => (
            <li key={size}>
              {size} x {size} → {formatTime(bestTimes[size])}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
