import { useEffect, useState } from "react";
import { notifications } from "@mantine/notifications";
import { Folder } from "~/components";
import { type FileData, type FolderData } from "~/types";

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

  return (
    <Folder
      breadcrumbs={breadcrumbs}
      data={data}
      loading={loading}
      options={[
        {
          label: "Mark as Favorite",
          onClick() {
            notifications.show({
              title: 'Marked as Favorite',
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
            console.log("Deleted");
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
