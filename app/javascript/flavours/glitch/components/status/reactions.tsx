import { useCallback } from 'react';

import { FormattedMessage } from 'react-intl';

import classNames from 'classnames';

import { statusInteraction } from '@/flavours/glitch/actions/interactions_typed';
import type { ApiStatusReactionJSON } from '@/flavours/glitch/api_types/reaction';
import { Emoji } from '@/flavours/glitch/components/emoji';
import {
  AnimateEmojiProvider,
  CustomEmojiProvider,
} from '@/flavours/glitch/components/emoji/context';
import { useStatusContext } from '@/flavours/glitch/components/status/hooks';
import { isUnicodeEmoji } from '@/flavours/glitch/features/emoji/utils';
import { useOverflowButton } from '@/flavours/glitch/hooks/useOverflow';
import { useToggle } from '@/flavours/glitch/hooks/useToggle';
//import { visibleReactions } from '@/flavours/glitch/initial_state';
import { useAppDispatch } from '@/flavours/glitch/store';

import { Button, ToggleButton } from '../button';

import classes from './styles.module.scss';

export const StatusReactionBar: React.FC<{
  reactions: ApiStatusReactionJSON[];
  statusId: string;
}> = ({ reactions, statusId }) => {
  const [showOverflow, { onTrue: onShowOverflow }] = useToggle();
  const { hiddenCount, wrapperRef, listRef, hiddenIndex, maxWidth } =
    useOverflowButton();

  if (reactions.length === 0) {
    return null;
  }

  return (
    <div className={classes.reactionsWrapper} ref={wrapperRef}>
      <div
        className={classNames(
          classes.reactions,
          showOverflow && classes.reactionsShowAll,
        )}
        ref={listRef}
        style={{ maxWidth }}
      >
        {reactions.map((reaction, index) => (
          <StatusReaction
            key={reaction.id}
            reaction={reaction}
            statusId={statusId}
            inert={hiddenIndex > 0 && index >= hiddenIndex}
          />
        ))}
      </div>
      {hiddenCount > 0 && !showOverflow && (
        <Button size='sm' onClick={onShowOverflow}>
          <FormattedMessage
            id='featured_tags.more_items'
            defaultMessage='+{count}'
            values={{ count: hiddenCount }}
          />
        </Button>
      )}
    </div>
  );
};

const StatusReaction: React.FC<{
  reaction: ApiStatusReactionJSON;
  statusId: string;
  inert?: boolean;
}> = ({ reaction, statusId, inert }) => {
  const { contextType } = useStatusContext();

  const dispatch = useAppDispatch();
  const onReact = useCallback(() => {
    dispatch(
      statusInteraction({
        statusId: statusId,
        intent: 'react',
        contextType,
        emoji: {
          name: reaction.name,
          url: reaction.url,
          remove: !!reaction.me,
        },
      }),
    );
  }, [contextType, dispatch, reaction, statusId]);

  const code = isUnicodeEmoji(reaction.name)
    ? reaction.name
    : `:${reaction.name}:`;

  let custom;
  if (reaction.url) {
    custom = {
      [reaction.name]: {
        shortcode: reaction.name,
        static_url: reaction.static_url ?? reaction.url,
        url: reaction.url,
      },
    };
  }

  return (
    <ToggleButton
      className={classNames(
        classes.reaction,
        reaction.me && classes.reactionActive,
      )}
      active={reaction.me}
      onClick={onReact}
      size='sm'
      as='button'
      inert={inert}
    >
      <AnimateEmojiProvider>
        <CustomEmojiProvider emojis={custom}>
          <Emoji code={code} />
        </CustomEmojiProvider>
      </AnimateEmojiProvider>{' '}
      {reaction.count}
    </ToggleButton>
  );
};
