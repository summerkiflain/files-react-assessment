import { notifications } from "@mantine/notifications";
import { Folder } from "~/components";
import { type FileData, type FolderData } from "~/types";
import { NOTIFICATION_AUTOCLOSE } from "~/constants.ts";
import { useItems } from '~/context/ItemsContext.tsx';

export const Homepage = () => {
  const { items, loading, addFavorite, deleteItem } = useItems();

  const breadcrumbs = [{ title: "Home", href: "/" }];

  const handleFavorite = (item: FileData | FolderData) => {
    const wasAdded = addFavorite(item);
    if (wasAdded) {
      notifications.show({
        title: 'Added to Favorites',
        message: `${item.name} has been added to your favorites.`,
        color: 'blue',
        autoClose: NOTIFICATION_AUTOCLOSE,
      });
    } else {
      notifications.show({
        title: 'Already added to Favorites',
        message: `${item.name} has been already added to your favorites.`,
        color: 'red',
        autoClose: NOTIFICATION_AUTOCLOSE,
      });
    }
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
      data={items}
      loading={loading}
      options={[
        {
          label: "Mark as Favorite",
          onClick: handleFavorite,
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
