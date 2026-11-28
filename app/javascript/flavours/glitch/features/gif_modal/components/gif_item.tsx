import { useCallback } from 'react';

import type { GifResult } from 'flavours/glitch/models/gif';

import classes from '../styles.module.scss';

export const GifItem: React.FC<{
  gif: GifResult;
  onSelect: (arg0: GifResult) => void;
  disabled: boolean;
}> = ({ gif, onSelect, disabled }) => {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (e.button === 0 && !(e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        onSelect(gif);
      }
    },
    [gif, onSelect],
  );

  return (
    <button
      className={classes.item}
      onClick={handleClick}
      disabled={disabled}
      type='button'
    >
      <video
        className={classes.thumbnail}
        aria-label={gif.description ?? undefined}
        src={gif.url}
        autoPlay
        playsInline
        loop
        muted
      />
    </button>
  );
};
