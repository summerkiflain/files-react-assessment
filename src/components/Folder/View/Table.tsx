import { Table, Badge } from "@mantine/core";
import type { FileData, FolderData } from "~/types";
import { FolderActions } from "../FolderActions";

import styles from './Table.module.scss'

type TableViewProps = {
  items: (FileData | FolderData)[];
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
};

export const TableView = ({ items, options }: TableViewProps) => {
  const rows = items.map((item) => (
    <Table.Tr key={item.id}>
      <Table.Td>{item.id}</Table.Td>
      <Table.Td>{item.name}</Table.Td>
      <Table.Td>
        <Badge
          color={item.type === "folder" ? "blue" : "gray"}
          variant="light"
          radius="sm"
          className={styles.horizontalBadge}
        >
          {item.type}
        </Badge>
      </Table.Td>
      <Table.Td>
        {new Date(item.createdAt).toLocaleDateString("en-US")} at{" "}
        {new Date(item.createdAt).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })}
      </Table.Td>
      <Table.Td>
        {new Date(item.updatedAt).toLocaleDateString("en-US")} at{" "}
        {new Date(item.updatedAt).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })}
      </Table.Td>
      <Table.Td>
        <FolderActions item={item} options={options} />
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Table>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>ID</Table.Th>
          <Table.Th>Name</Table.Th>
          <Table.Th>Type</Table.Th>
          <Table.Th>Created At</Table.Th>
          <Table.Th>Updated At</Table.Th>
          <Table.Th>Actions</Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
  );
};
