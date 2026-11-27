import type { ApiChatFolder } from '../../api/types';
import type { RequiredGlobalState } from '../types';

import { ALL_FOLDER_ID, HC_CHANNELS_FOLDER_ID, HC_CHATS_FOLDER_ID, HC_PRIVATE_FOLDER_ID } from '../../config';

/**
 * @todo make this functions optional
 */

export function hardcodeChatFolders(global: RequiredGlobalState) {
  const byId: Record<number, ApiChatFolder> = {};

  const pinned = global.chats.orderedPinnedIds.active || [];

  const chatsIds: string[] = [];
  const channelsIds: string[] = [];
  const privateIds: string[] = [];

  Object.values(global.chats.byId).forEach((chat) => {
    switch (chat.type) {
      case 'chatTypePrivate':
      case 'chatTypeSecret':
        privateIds.push(chat.id);
        break;
      case 'chatTypeChannel':
        channelsIds.push(chat.id);
        break;
      case 'chatTypeSuperGroup':
      case 'chatTypeBasicGroup':
      case 'chatTypeCommunity':
        chatsIds.push(chat.id);
        break;
      default:
        // eslint-disable-next-line no-console
        console.warn('Unknown chat type', chat);
        break;
    }
  });

  byId[HC_PRIVATE_FOLDER_ID] = {
    id: HC_PRIVATE_FOLDER_ID,
    title: { text: 'Private' },
    includedChatIds: privateIds,
    pinnedChatIds: pinned.filter((id) => privateIds.includes(id)),
    excludedChatIds: [],
    hardcoded: true,
    emoticon: '👤',
  };

  byId[HC_CHANNELS_FOLDER_ID] = {
    id: HC_CHANNELS_FOLDER_ID,
    title: { text: 'Channels' },
    includedChatIds: channelsIds,
    pinnedChatIds: pinned.filter((id) => channelsIds.includes(id)),
    excludedChatIds: [],
    hardcoded: true,
    emoticon: '📢',
  };

  byId[HC_CHATS_FOLDER_ID] = {
    id: HC_CHATS_FOLDER_ID,
    title: { text: 'Chats' },
    includedChatIds: chatsIds,
    pinnedChatIds: pinned.filter((id) => chatsIds.includes(id)),
    excludedChatIds: [],
    hardcoded: true,
    emoticon: '👥',
  };

  return byId;
}

export function hardcodeChatFoldersOrder(global: RequiredGlobalState) {
  return [
    ALL_FOLDER_ID,
    HC_CHANNELS_FOLDER_ID,
    HC_CHATS_FOLDER_ID,
    HC_PRIVATE_FOLDER_ID,
  ];
}
