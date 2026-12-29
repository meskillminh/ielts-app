import Icon from './Icon';
import { play } from './speech';

// Accessible pronunciation control. Real <button>, keyboard + screen-reader friendly,
// 44x44 tap target.
const SpeakButton = ({ text, size = 20, className = '' }) => {
  const speak = (e) => {
    e.stopPropagation();
    play(text);
  };

  return (
    <button
      type="button"
      className={`speak-btn ${className}`.trim()}
      onClick={speak}
      aria-label={`Pronounce ${text}`}
      title="Listen to pronunciation"
    >
      <Icon name="speaker" size={size} />
    </button>
  );
};

export default SpeakButton;
