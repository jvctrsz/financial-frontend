import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";
import { useCards } from "@/hooks/useCards";
import { useCategories } from "@/hooks/useCategories";

const HomeOnboarding = () => {
  const { data: categories = [] } = useCategories();
  const { data: cards = [] } = useCards();

  const steps = [
    {
      title: "Cadastre seu salário",
      description: "O salário abre o seu primeiro período financeiro.",
      to: "/salarios",
      action: "Cadastrar salário",
      done: false,
    },
    {
      title: "Crie categorias e subcategorias",
      description: "Todo lançamento é registrado em uma subcategoria.",
      to: "/categorias",
      action: "Abrir categorias",
      done: categories.some((category) => category.children.length > 0),
    },
    {
      title: "Cadastre um cartão (opcional)",
      description: "Só é necessário para compras no crédito.",
      to: "/cartoes",
      action: "Abrir cartões",
      done: cards.length > 0,
    },
  ];

  return (
    <section aria-labelledby="onboarding-title" className="flex flex-col gap-4">
      <div>
        <h2 id="onboarding-title" className="text-lg font-semibold text-ink">
          Primeiros passos
        </h2>
        <p className="text-sm text-text-secondary">
          Complete estes passos para começar a acompanhar seu mês.
        </p>
      </div>
      <ol className="m-0 flex list-none flex-col border-t border-border p-0">
        {steps.map((step, index) => (
          <li
            key={step.to}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              {step.done ? (
                <CheckCircleIcon
                  className="size-8 shrink-0 text-success"
                  aria-label="Concluído"
                />
              ) : (
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                  {index + 1}
                </span>
              )}
              <div className="flex min-w-0 flex-col gap-1">
                <strong className="text-sm font-semibold text-ink">
                  {step.title}
                </strong>
                <span className="text-xs text-text-secondary">
                  {step.description}
                </span>
              </div>
            </div>
            <Link
              to={step.to}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-olive-ink transition-colors hover:bg-olive-soft"
            >
              {step.action}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HomeOnboarding;
