import type { FC } from '../../../lib/teact/teact';
import { memo, useCallback, useMemo } from '../../../lib/teact/teact';
import { getActions, withGlobal } from '../../../global';

import type { ApiAvailableReaction, ApiReaction } from '../../../api/types';

import { DISABLED_QUICK_REACTION_STRING } from '../../../config';

import useHistoryBack from '../../../hooks/useHistoryBack';
import useLang from '../../../hooks/useLang';

import ReactionStaticEmoji from '../../common/reactions/ReactionStaticEmoji';
import Island from '../../gili/layout/Island';
import Surface from '../../gili/layout/Surface';
import RadioGroup from '../../ui/RadioGroup';

type OwnProps = {
  isActive?: boolean;
  onReset: () => void;
};

type StateProps = {
  availableReactions?: ApiAvailableReaction[];
  selectedReaction?: ApiReaction;
  disableQuickReaction?: boolean;
};

const SettingsQuickReaction: FC<OwnProps & StateProps> = ({
  isActive,
  availableReactions,
  selectedReaction,
  disableQuickReaction,
  onReset,
}) => {
  const { setDefaultReaction, updateLocalSettings } = getActions();
  const lang = useLang();
  useHistoryBack({
    isActive,
    onBack: onReset,
  });

  const options = useMemo(() => (
    [{ label: (<>{ lang('Disable') }</>), value: DISABLED_QUICK_REACTION_STRING },
      ...(availableReactions || [])
        .filter((availableReaction) => !availableReaction.isInactive)
        .map((availableReaction) => ({
          label: (
            <>
              <ReactionStaticEmoji reaction={availableReaction.reaction} availableReactions={availableReactions} />
              {availableReaction.title}
            </>
          ),
          value: availableReaction.reaction.emoticon,
        }))]
  ), [availableReactions, lang]);

  const handleChange = useCallback((reaction: string) => {
    if (reaction !== DISABLED_QUICK_REACTION_STRING) {
      setDefaultReaction({
        reaction: { type: 'emoji', emoticon: reaction },
      });
    }
    updateLocalSettings({
      disableQuickReaction: reaction === DISABLED_QUICK_REACTION_STRING,
    });
  }, [setDefaultReaction]);

  return (
    <Surface scrollable className="settings-content settings-quick-reaction">
      <Island>
        <RadioGroup
          name="quick-reaction-settings"
          options={options}
          selected={disableQuickReaction ? DISABLED_QUICK_REACTION_STRING
            : selectedReaction?.type === 'emoji'
              ? selectedReaction.emoticon : undefined}
          onChange={handleChange}
          withIcon
        />
      </Island>
    </Surface>
  );
};

export default memo(withGlobal<OwnProps>(
  (global): Complete<StateProps> => {
    const { config, reactions } = global;

    return {
      availableReactions: reactions.availableReactions,
      selectedReaction: config?.defaultReaction,
      disableQuickReaction: global.localSettings?.disableQuickReaction,
    };
  },
)(SettingsQuickReaction));
