import { Card, Text, SimpleGrid, Group, Badge, Stack } from "@mantine/core";
import { type FileData, type FolderData } from "~/types";
import { FolderActions } from "../FolderActions";

import styles from './Grid.module.scss'

type GridViewProps = {
  items: (FileData | FolderData)[];
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
};

export const GridView = ({ items, options }: GridViewProps) => {
  return (
    <SimpleGrid
      cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
      spacing="lg"
      verticalSpacing="lg"
    >
      {items?.map((item) => (
        <Card
          key={item.id}
          shadow="sm"
          radius="md"
          padding={0}
          withBorder
        >
          <Group gap={0} wrap="nowrap" align="stretch" flex={1}>
            <Badge
              color={item.type === "folder" ? "blue" : "gray"}
              variant="light"
              radius={0}
              p={5}
              className={styles.verticalBadge}
            >
              {item.type}
            </Badge>

            <Stack p="lg" gap="xs" flex={1}>
              <Group justify="space-between">
                <Text fw={600}>
                  {item.name}
                </Text>
                <FolderActions item={item} options={options} />
              </Group>

              <Group gap={0}>
                <Text size="sm" c="dimmed">
                  Created: {new Date(item.createdAt).toLocaleDateString("en-US")} at{" "}
                  {new Date(item.createdAt).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </Text>
                <Text size="sm" c="dimmed">
                  Updated: {new Date(item.updatedAt).toLocaleDateString("en-US")} at{" "}
                  {new Date(item.updatedAt).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </Text>
              </Group>
            </Stack>
          </Group>
        </Card>
      ))}
    </SimpleGrid>
  );
};
