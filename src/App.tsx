import { createTheme, MantineProvider } from "@mantine/core";
import { Notifications } from '@mantine/notifications';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { DefaultLayout } from "./layouts";
import { Favorites, Homepage } from "./pages";
import { ItemsProvider } from "./context/ItemsContext";

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

const theme = createTheme({});

const router = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    children: [
      { index: true, element: <Homepage /> },
      { path: "favorites", element: <Favorites /> },
    ],
  },
]);

export const App = () => {
  return (
    <MantineProvider theme={theme}>
      <ItemsProvider>
        <Notifications position="top-right" />
        <RouterProvider router={router} />
      </ItemsProvider>
    </MantineProvider>
  );
};
