import { ActionIcon, Menu } from "@mantine/core";
import { IconDots } from "@tabler/icons-react";
import { type FileData, type FolderData } from "~/types";

type FolderActionsProps = {
  item: FileData | FolderData;
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
};

export const FolderActions = ({ item, options }: FolderActionsProps) => {
  if (!options) {
    return null;
  }

  return (
    <Menu shadow="md" width={200} position="bottom-end">
      <Menu.Target>
        <ActionIcon variant="transparent">
          <IconDots size={24} />
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        {options.map((option, index) => (
          <Menu.Item key={`${index}-${option.label}`} onClick={() => option.onClick(item)}>
            {option.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
};
