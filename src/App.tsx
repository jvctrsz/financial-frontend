import { RouterProvider } from "react-router-dom";
import { router } from "@/routes/index.tsx";
import AuthBootstrap from "@/routes/components/AuthBootstrap";
import { AppToaster } from "@/components/ui";

const App = () => {
  return (
    <>
      <AuthBootstrap>
        <RouterProvider router={router} />
      </AuthBootstrap>
      <AppToaster />
    </>
  );
};

export default App;
