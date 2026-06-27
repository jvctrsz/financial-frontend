import { RouterProvider } from "react-router-dom";
import { router } from "@/routes/index.tsx";
import AuthBootstrap from "@/routes/components/AuthBootstrap";

const App = () => {
  return (
    <AuthBootstrap>
      <RouterProvider router={router} />;
    </AuthBootstrap>
  );
};

export default App;
