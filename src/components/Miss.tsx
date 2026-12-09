type MissProps = {
  reason: 'timeout' | 'pass';
  topAnswer: string;
  isLast: boolean;
  onContinue: () => void;
};

function Miss({ reason, topAnswer, isLast, onContinue }: MissProps) {
  return (
    <div className="stage stage-float miss">
      <div className="float-text">
        <h2 className="result-tier-name">Nothing landed</h2>
        <p className="miss-dash">—</p>
        <p className="reveal-gain">+0 pts</p>
        <p className="tier-comment">
          {reason === 'timeout'
            ? 'The clock beat you to it.'
            : 'You let that one swim by.'}
        </p>
        <p className="top-answer">
          Most said: <strong>{topAnswer}</strong>
        </p>
      </div>
      <button className="begin-button" onClick={onContinue}>
        {isLast ? 'Surface ▲' : 'Descend ▼'}
      </button>
    </div>
  );
}

export default Miss;