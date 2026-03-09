import "./Cell.css"

export default function Cell({ cell, onReveal, onFlag }) {
  const { revealed, flagged, number, mine } = cell

  // Construcción de clases
  let className = "cell"
  let content = ""

  if (revealed) {
    className += " revealed"

    if (mine) {
      className += " mine"
      content = "💣"
    } else if (number > 0) {
      className += ` num${number}`
      content = number
    }
  } else if (flagged) {
    className += " flag"
    content = "🚩"
  }

  return (
    <div
      onClick={onReveal}
      onContextMenu={onFlag}
      className={className}
    >
      {content}
    </div>
  );
}

