import type { FC } from 'react';

type Props = { value: number };

const ProgressBar: FC<Props> = ({ value }) => {
  return (
    <div className="progress-frame">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${value}%` }} />
      </div>
      <span className="progress-label">{value}% complete</span>
    </div>
  );
};

export default ProgressBar;
