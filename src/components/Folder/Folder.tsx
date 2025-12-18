import { Paper, Stack, Tabs, Pagination, Center, Loader } from "@mantine/core";
import { useState, type FC } from "react";
import type { FileData, FolderData } from "~/types";
import { type BreadcrumbItem } from "./FolderNavigation";
import { FolderNavigation } from "./FolderNavigation";
import { GridView, TableView } from "~/components/Folder/View";
import { ITEMS_PER_PAGE } from "~/constants.ts";

import styles from './Folder.module.scss'

type ViewComponentProps = {
  items: (FileData | FolderData)[];
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
};


export const Folder = (props: {
  breadcrumbs: BreadcrumbItem[];
  data: (FileData | FolderData)[];
  loading: boolean;
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
}) => {
  const [activeTab, setActiveTab] = useState("grid");
  const [activePage, setPage] = useState(1);

  const totalPages = Math.ceil(props.data.length / ITEMS_PER_PAGE);
  const paginatedData = props.data.slice(
    (activePage - 1) * ITEMS_PER_PAGE,
    activePage * ITEMS_PER_PAGE
  );

  const ViewComponent: FC<ViewComponentProps> = activeTab === "grid" ? GridView : TableView;

  return (
    <Paper p="md" m={20}>
      <FolderNavigation items={props.breadcrumbs} />

      <Tabs value={activeTab} onChange={(val) => setActiveTab(val ?? "grid")} mt={20} mb={20}>
        <Tabs.List>
          <Tabs.Tab value="grid">Grid View</Tabs.Tab>
          <Tabs.Tab value="table">Table View</Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <Stack className={styles.overflowXScroll}>
        {props.loading ? (
          <Center h={'20vh'}>
            <Loader size={24} />
          </Center>
        ) : (
          <>
            <ViewComponent items={paginatedData} options={props.options} />
            {totalPages >= 1 && (
              <Pagination
                total={totalPages}
                value={activePage}
                onChange={setPage}
                mt={20}
                className={styles.pagination}
              />
            )}
          </>
        )}
      </Stack>
    </Paper>
  );
};
