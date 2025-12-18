import type { FileData,  FolderData } from "~/types.ts";
import { notifications } from "@mantine/notifications";
import { NOTIFICATION_AUTOCLOSE } from "~/constants.ts";

export const handleShare = (item: FileData | FolderData) => {
  try {
    navigator.clipboard?.writeText(`${window.location.origin}/assets/${item.type}/${item.name}`);
    notifications.show({
      title: 'Link Copied',
      message: `A shareable link for ${item.name} has been copied to your clipboard.`,
      color: 'green',
      autoClose: NOTIFICATION_AUTOCLOSE,
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error('Failed to copy link:', err);
    }
  }
};

export const handleOpen = (item: FileData | FolderData) => {
  // window.open(`${window.location.origin}/assets/${item.type}/${item.name}`, '_blank', 'noopener, noreferrer');
  notifications.show({
    title: 'Link Opened',
    message: encodeURI(`${window.location.origin}/assets/${item.type}/${item.name}`),
    color: 'green',
    autoClose: NOTIFICATION_AUTOCLOSE,
  });
};
