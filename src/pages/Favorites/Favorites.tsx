import { notifications } from "@mantine/notifications";
import { Folder } from "~/components";
import { type FileData, type FolderData } from "~/types";
import { NOTIFICATION_AUTOCLOSE } from "~/constants.ts";
import { useItems } from '~/context/ItemsContext.tsx';

export const Favorites = () => {
  const { favorites, removeFavorite, deleteItem, loading } = useItems();

  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Favorites", href: "/favorites" },
  ];

  const handleRemoveFavorite = (item: FileData | FolderData) => {
    removeFavorite(item.id);
    notifications.show({
      title: 'Removed from Favorites',
      message: `${item.name} has been removed from your favorites.`,
      color: 'blue',
      autoClose: NOTIFICATION_AUTOCLOSE,
    });
  };

  const handleOpen = (item: FileData | FolderData) => {
    // window.open(`${window.location.origin}/assets/${item.type}/${item.name}`, '_blank', 'noopener, noreferrer');
    notifications.show({
      title: 'Link Opened',
      message: encodeURI(`${window.location.origin}/assets/${item.type}/${item.name}`),
      color: 'green',
      autoClose: NOTIFICATION_AUTOCLOSE,
    });
  };

  const handleShare = (item: FileData | FolderData) => {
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

  const handleDelete = (item: FileData | FolderData) => {
    deleteItem(item.id);
    notifications.show({
      title: 'Item Deleted',
      message: `${item.name} has been deleted.`,
      color: 'red',
      autoClose: NOTIFICATION_AUTOCLOSE,
    });
  };

  return (
    <Folder
      breadcrumbs={breadcrumbs}
      data={favorites}
      loading={loading}
      options={[
        {
          label: "Remove from Favorites",
          onClick: handleRemoveFavorite,
        },
        {
          label: "Open item location",
          onClick: handleOpen,
        },
        {
          label: "Share",
          onClick: handleShare,
        },
        {
          label: "Delete",
          onClick: handleDelete,
        },
      ]}
    />
  );
};
