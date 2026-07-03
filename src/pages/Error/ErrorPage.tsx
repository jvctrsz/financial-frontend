import {
  ArrowPathIcon,
  ExclamationTriangleIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui";

const ErrorPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-app-bg p-4 text-app-text">
      <section className="flex w-full max-w-lg flex-col items-center rounded-2xl border border-app-border bg-surface p-6 text-center shadow-card md:p-8">
        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-danger-soft text-danger">
          <ExclamationTriangleIcon className="size-8" />
        </div>

        <h1 className="text-2xl font-extrabold md:text-3xl">
          Algo deu errado
        </h1>
        <p className="mt-3 text-sm text-text-secondary md:text-base">
          Não foi possível carregar esta tela. Tente novamente ou volte para o
          início.
        </p>

        <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            type="button"
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto"
          >
            <ArrowPathIcon className="size-4" />
            Tentar novamente
          </Button>

          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-app-bg px-5 py-2 text-sm font-semibold text-app-text transition-colors hover:bg-primary-soft sm:w-auto"
          >
            <HomeIcon className="size-4" />
            Voltar ao início
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ErrorPage;
