import { useEffect, useState } from "react";
import { notifications } from "@mantine/notifications";
import { Folder } from "~/components";
import { type FileData, type FolderData } from "~/types";
import { NOTIFICATION_AUTOCLOSE } from "~/constants.ts";

export const Favorites = () => {
  const [data, setData] = useState<(FileData | FolderData)[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/favorites.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch favorites");
        }
        return res.json();
      })
      .then((result) => {
        setData(result.items);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Favorites", href: "/favorites" },
  ];

  const handleRemoveFavorite = (item: FileData | FolderData) => {
    setData(prev => prev.filter(i => i.id !== item.id));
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
    navigator.clipboard.writeText(`${window.location.origin}/assets/${item.type}/${item.name}`);
    notifications.show({
      title: 'Link Copied',
      message: `A shareable link for ${item.name} has been copied to your clipboard.`,
      color: 'green',
      autoClose: NOTIFICATION_AUTOCLOSE,
    });
  };

  const handleDelete = (item: FileData | FolderData) => {
    setData(prev => prev.filter(i => i.id !== item.id));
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
      data={data}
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
