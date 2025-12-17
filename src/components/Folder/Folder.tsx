import { Paper, Stack, Tabs, Pagination, Center, Loader } from "@mantine/core";
import { useState, type FC } from "react";
import { type FileData, type FolderData } from "~/types";
import { type BreadcrumbItem } from "./FolderNavigation";
import { FolderNavigation } from "./FolderNavigation";

type ViewComponentProps = {
  items: (FileData | FolderData)[];
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
};

const ITEMS_PER_PAGE = 20;

export const Folder = (props: {
  breadcrumbs: BreadcrumbItem[];
  data: (FileData | FolderData)[];
  loading: boolean;
  gridView: FC<ViewComponentProps>;
  tableView: FC<ViewComponentProps>;
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
}) => {
  const [activeTab, setActiveTab] = useState("grid");
  const [activePage, setPage] = useState(1);

  const totalPages = Math.ceil(props.data.length / ITEMS_PER_PAGE);
  const paginatedData = props.data.slice(
    (activePage - 1) * ITEMS_PER_PAGE,
    activePage * ITEMS_PER_PAGE
  );

  const ViewComponent = activeTab === "grid" ? props.gridView : props.tableView;

  return (
    <Paper p="md" m={20}>
      <FolderNavigation items={props.breadcrumbs} />

      <Tabs value={activeTab} onChange={(val) => setActiveTab(val ?? "grid")} style={{ marginTop: 20, marginBottom: 20 }}>
        <Tabs.List>
          <Tabs.Tab value="grid">Grid View</Tabs.Tab>
          <Tabs.Tab value="table">Table View</Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <Stack>
        {props.loading ? (
          <Center style={{ height: '20vh' }}>
            <Loader size={24} />
          </Center>
        ) : (
          <>
            <ViewComponent items={paginatedData} options={props.options} />
            {totalPages > 1 && (
              <Pagination
                total={totalPages}
                value={activePage}
                onChange={setPage}
                style={{ alignSelf: "center", marginTop: 20 }}
              />
            )}
          </>
        )}
      </Stack>
    </Paper>
  );
};
