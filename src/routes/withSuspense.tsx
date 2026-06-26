import { Suspense, type ReactNode } from "react";
import PageFallback from "@/components/ui/PageFallback";

export const withSuspense = (element: ReactNode) => (
  <Suspense fallback={<PageFallback />}>{element}</Suspense>
);
