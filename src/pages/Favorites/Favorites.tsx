import { useEffect, useState } from "react";
import { Folder } from "~/components";
import { GridView, TableView } from "~/components/Folder/View";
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
      gridView={GridView}
      tableView={TableView}
      options={[
        {
          label: "Remove from Favorites",
          onClick(item: FileData | FolderData) {
            // TODO: Implement a proper notification system
            console.log(`${item.name} removed from Favorites`);
          },
        },
        {
          label: "Open item location",
          onClick() {
            // TODO: Implement a proper notification system
            console.log("Opened");
          },
        },
        {
          label: "Share",
          onClick() {
            // TODO: Implement a proper notification system
            console.log("Shared");
          },
        },
        {
          label: "Delete",
          onClick() {
            // TODO: Implement a proper notification system
            console.log("Deleted");
          },
        },
      ]}
    />
  );
};
