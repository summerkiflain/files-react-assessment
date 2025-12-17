import { useEffect, useState } from "react";
import { notifications } from "@mantine/notifications";
import { Folder } from "~/components";
import { type FileData, type FolderData } from "~/types";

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

  return (
    <Folder
      breadcrumbs={breadcrumbs}
      data={data}
      loading={loading}
      options={[
        {
          label: "Remove from Favorites",
          onClick(item: FileData | FolderData) {
            setData(prev => prev.filter(i => i.id !== item.id));
            notifications.show({
              title: 'Removed from Favorites',
              message: `${item.name} has been removed from your favorites.`,
              color: 'blue',
              autoClose: 3000,
            });
          },
        },
        {
          label: "Open item location",
          onClick() {
            notifications.show({
              title: 'Opened',
              message: '',
              color: 'blue',
              autoClose: 3000,
            });
          },
        },
        {
          label: "Share",
          onClick() {
            notifications.show({
              title: 'Shared',
              message: '',
              color: 'blue',
              autoClose: 3000,
            });
          },
        },
        {
          label: "Delete",
          onClick() {
            notifications.show({
              title: 'Deleted',
              message: '',
              color: 'blue',
              autoClose: 3000,
            });
          },
        },
      ]}
    />
  );
};
