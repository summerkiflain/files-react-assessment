import { Breadcrumbs, Anchor, Paper } from "@mantine/core";
import styles from "./FolderNavigation.module.scss";

type FolderNavigationProps = {
  title: string;
};

export const FolderNavigation = ({ title }: FolderNavigationProps) => {
  return (
    <Paper
      withBorder
      shadow="xs"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <Breadcrumbs>
        <Anchor underline="never" size="xl" className={styles.nav}>
          {title}
        </Anchor>
      </Breadcrumbs>
    </Paper>
  );
};
