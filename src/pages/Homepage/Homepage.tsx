import { useEffect, useState } from "react";
import { notifications } from "@mantine/notifications";
import { Folder } from "~/components";
import { type FileData, type FolderData } from "~/types";
import { NOTIFICATION_AUTOCLOSE } from "~/constants.ts";

export const Homepage = () => {
  const [data, setData] = useState<(FileData | FolderData)[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/items.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch data");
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

  const breadcrumbs = [{ title: "Home", href: "/" }];

  const handleFavorite = (item: FileData | FolderData) => {
    notifications.show({
      title: 'Added to Favorites',
      message: `${item.name} has been added to your favorites.`,
      color: 'blue',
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
