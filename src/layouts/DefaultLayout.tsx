import { Link, Outlet, useLocation } from "react-router-dom";
import { Button, Paper, Stack } from "@mantine/core";

import styles from "./DefaultLayout.module.scss";

export const Sidebar = () => {
  const location = useLocation();

  return (
    <Paper
      withBorder
      className={styles.sidebarContainer}
    >
      <Stack>
        <Button
          component={Link}
          to="/"
          variant={location.pathname === "/" ? "filled" : "default"}
        >
          Home
        </Button>
        <Button
          component={Link}
          to="/favorites"
          variant={location.pathname === "/favorites" ? "filled" : "default"}
        >
          Favorites
        </Button>
      </Stack>
    </Paper>
  );
};

export const DefaultLayout = () => {
  return (
    <div className={styles.mainContainer}>
      <Sidebar />

      <div className={styles.mainContent}>
        <Outlet />
      </div>
    </div>
  );
};
