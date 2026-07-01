import { RouterProvider } from "react-router-dom";
import { router } from "@/routes/index.tsx";
import AuthBootstrap from "@/routes/components/AuthBootstrap";
import { AppToaster } from "@/components/ui";
import { SWRConfig } from "swr";
import { fetcher } from "@/api/fetcher";

const App = () => {
  return (
    <SWRConfig
      value={{
        fetcher,
      }}
    >
      <AuthBootstrap>
        <RouterProvider router={router} />
      </AuthBootstrap>
      <AppToaster />
    </SWRConfig>
  );
};

export default App;
