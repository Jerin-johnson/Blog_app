import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import { UserContextProvider} from "./context";
import Create from "./pages/Create.jsx";
import MyPosts from "./pages/MyPosts.jsx";
import 'react-toastify/dist/ReactToastify.css';
import Edit from "./pages/edit.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <div>404 page</div>,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path:"/create",
        element:<Create/>
      },{
        path:"/myposts",
        element:<MyPosts/>
      },
      {
        path:"/edit/:id",
        element:<Edit/>
      }
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

createRoot(document.getElementById("root")).render(
  <UserContextProvider>
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
  </UserContextProvider>
);
