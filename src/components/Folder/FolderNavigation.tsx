import { Breadcrumbs, Anchor } from "@mantine/core";
import styles from "./FolderNavigation.module.scss";

type FolderNavigationProps = {
  title: string;
};

export const FolderNavigation = ({ title }: FolderNavigationProps) => {
  return (
    <Breadcrumbs>
      <Anchor underline="never" size="xl" className={styles.nav}>
        {title}
      </Anchor>
    </Breadcrumbs>
  );
};
