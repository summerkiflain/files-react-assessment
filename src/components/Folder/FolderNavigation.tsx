import { Link } from "react-router-dom";
import { Breadcrumbs, Anchor, Paper, Text } from "@mantine/core";
import styles from "./FolderNavigation.module.scss";

export type BreadcrumbItem = {
  title: string;
  href: string;
};

type FolderNavigationProps = {
  items: BreadcrumbItem[];
};

export const FolderNavigation = ({ items }: FolderNavigationProps) => {
  const breadcrumbs = items.map((item, index) => {
    const isLast = index === items.length - 1;
    return isLast ? (
      <Text key={`${index}-${item.title}`} size="xl">
        {item.title}
      </Text>
    ) : (
      <Anchor component={Link} to={item.href} key={`${index}-${item.title}`} size="xl" underline="never">
        {item.title}
      </Anchor>
    )
  });

  return (
    <Paper
      withBorder
      shadow="xs"
      className={styles.navContainer}
    >
      <Breadcrumbs className={styles.nav}>{breadcrumbs}</Breadcrumbs>
    </Paper>
  );
};
