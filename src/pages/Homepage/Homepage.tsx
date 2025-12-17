import { useEffect, useState } from "react";
import { Folder } from "~/components";
import { GridView, TableView } from "~/components/Folder/View/";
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
      gridView={GridView}
      tableView={TableView}
      options={[
        {
          label: "Mark as Favorite",
          onClick() {
            // TODO: Implement a proper notification system
            console.log("Marked as Favorite");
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
