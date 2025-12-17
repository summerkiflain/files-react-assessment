import { Paper, Stack, Tabs } from "@mantine/core";
import { useState, type FC } from "react";
import { type FileData, type FolderData } from "~/types";
import { FolderNavigation } from "./FolderNavigation";

type ViewComponentProps = {
  items: (FileData | FolderData)[];
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
};

export const Folder = (props: {
  navTitle: string;
  data: (FileData | FolderData)[];
  gridView: FC<ViewComponentProps>;
  tableView: FC<ViewComponentProps>;
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
}) => {
  const [activeTab, setActiveTab] = useState("grid");

  const ViewComponent = activeTab === "grid" ? props.gridView : props.tableView;

  return (
    <Paper p="md" style={{ margin: 20 }}>
      <FolderNavigation title={props.navTitle} />

      <Tabs value={activeTab} onChange={(val) => setActiveTab(val ?? "grid")} style={{ marginTop: 20, marginBottom: 20 }}>
        <Tabs.List>
          <Tabs.Tab value="grid">Grid View</Tabs.Tab>
          <Tabs.Tab value="table">Table View</Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <Stack>
        <ViewComponent items={props.data} options={props.options} />
      </Stack>
    </Paper>
  );
};
