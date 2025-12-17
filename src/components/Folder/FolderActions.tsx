import { ActionIcon, Paper, Text } from "@mantine/core";
import { IconDots } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { type FileData, type FolderData } from "~/types";

type FolderActionsProps = {
  item: FileData | FolderData;
  options?: { label: string; onClick: (item: FileData | FolderData) => void }[];
};

export const FolderActions = ({ item, options }: FolderActionsProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!options) {
    return null;
  }

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        display: "inline-block",
      }}
    >
      <ActionIcon
        variant="transparent"
        onClick={() => {
          setOpen(!open);
        }}
      >
        <IconDots size={24} />
      </ActionIcon>

      {open ? (
        <Paper
          withBorder
          shadow="md"
          p="xs"
          style={{
            position: "absolute",
            right: 0,
            minWidth: 180,
            top: "100%",
            zIndex: 999999,
            background: "white",
          }}
        >
          {options.map((option, index) => {
            return (
              <Text
                key={index}
                size="sm"
                style={{
                  cursor: "pointer",
                  padding: 4,
                }}
                onClick={() => {
                  option.onClick(item);
                  setOpen(false);
                }}
              >
                {option.label}
              </Text>
            );
          })}
        </Paper>
      ) : null}
    </div>
  );
};
