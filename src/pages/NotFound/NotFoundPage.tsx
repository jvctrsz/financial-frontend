import { HomeIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="flex min-h-full items-center justify-center text-app-text">
      <div className="flex w-full max-w-lg flex-col items-center rounded-2xl border border-app-border bg-surface p-6 text-center shadow-card md:p-8">
        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <MagnifyingGlassIcon className="size-8" />
        </div>

        <h1 className="text-2xl font-extrabold md:text-3xl">
          Página não encontrada
        </h1>
        <p className="mt-3 text-sm text-text-secondary md:text-base">
          A URL acessada não existe ou foi movida para outro endereço.
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-0 bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
        >
          <HomeIcon className="size-4" />
          Voltar ao início
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
