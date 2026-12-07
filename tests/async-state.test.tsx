import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ErrorState } from "../src/components/ui/ErrorState";
import { AsyncState } from "../src/components/ui/AsyncState";
import { Toast } from "../src/components/ui/Toast";
import HomePeriodSummary from "../src/pages/Home/components/HomePeriodSummary/HomePeriodSummary";

describe("estados assíncronos e valores extremos", () => {
  it("renderiza skeleton de resumo sem fabricar moeda durante o carregamento", () => {
    render(<AsyncState isLoading loadingVariant="summary" />);

    expect(screen.getByRole("status")).toBeVisible();
    expect(screen.queryByText(/R\$/)).not.toBeInTheDocument();
  });

  it("oferece retry no erro sem substituir a mensagem local", () => {
    const onRetry = vi.fn();
    render(<ErrorState message="Falha controlada" onRetry={onRetry} />);

    expect(screen.getByRole("alert")).toHaveTextContent("Falha controlada");
    fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("anuncia sucesso e erro com a semÃ¢ntica de live region correta", () => {
    const { rerender } = render(
      <Toast variant="success" description="Registro salvo." />,
    );

    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
    expect(screen.getByText("Registro salvo.")).toBeVisible();

    rerender(<Toast variant="danger" description="Falha ao salvar." />);
    expect(screen.getByRole("alert")).toHaveAttribute("aria-live", "assertive");
    expect(screen.getByText("Falha ao salvar.")).toBeVisible();
  });

  it("preserva saldo negativo e comunica valor indisponível", () => {
    const { rerender } = render(
      <HomePeriodSummary
        balanceReport={{
          available: -1234567890.12,
          periodId: "period-1",
          periodStart: "2026-09-01",
          periodEnd: "2026-09-30",
        }}
        periodReport={{
          period: {
            id: "period-1",
            referenceMonth: "2026-09",
            startedAt: "2026-09-01",
            endedAt: "2026-09-30",
          },
          totals: {
            salary: 0,
            incomes: 0,
            transactions: 1234567890.12,
            asideExpenses: 0,
            available: -1234567890.12,
          },
          byCategory: [],
        }}
      />,
    );

    expect(screen.getByLabelText("Saldo negativo")).toHaveTextContent("-");
    expect(screen.getByLabelText("Saldo negativo")).toHaveTextContent(
      /1\.234\.567\.890,12/,
    );

    rerender(<HomePeriodSummary />);
    expect(screen.getAllByText("Indisponível").length).toBeGreaterThan(0);
  });
});
