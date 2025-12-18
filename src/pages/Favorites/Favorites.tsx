import { notifications } from "@mantine/notifications";
import { Folder } from "~/components";
import type { FileData, FolderData } from "~/types";
import { NOTIFICATION_AUTOCLOSE } from "~/constants.ts";
import { useItems } from '~/context/ItemsContext.tsx';
import { handleShare, handleOpen } from "~/helpers.ts";

export const Favorites = () => {
  const { favorites, loading, removeFavorite, deleteItem  } = useItems();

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
