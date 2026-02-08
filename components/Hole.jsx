export default function Hole({ hasMole, onWhack }) {
  return (
    <div className="hole">
      {hasMole ? (
        <button className="mole" onClick={onWhack} aria-label="mole">
          🐹
        </button>
      ) : (
        <div className="empty" />
      )}
    </div>
  );
}
