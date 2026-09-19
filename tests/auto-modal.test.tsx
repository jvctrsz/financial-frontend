import { useRef } from "react";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { AutoModal, type AutoModalRef } from "../src/components/ui/AutoModal/AutoModal";

const ModalHarness = () => {
  const modalRef = useRef<AutoModalRef>(null);

  return (
    <>
      <button type="button" onClick={() => modalRef.current?.show()}>
        Abrir modal
      </button>
      <AutoModal ref={modalRef}>
        <div>
          <h2>Conteúdo do modal</h2>
          <button type="button">Primeira ação</button>
          <button type="button">Segunda ação</button>
        </div>
      </AutoModal>
    </>
  );
};

describe("AutoModal", () => {
  it("fecha com Escape e devolve o foco ao acionador", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    const trigger = screen.getByRole("button", { name: "Abrir modal" });

    await user.click(trigger);
    expect(screen.getByRole("dialog")).toBeVisible();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("fecha ao clicar no backdrop", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    await user.click(screen.getByRole("button", { name: "Abrir modal" }));

    const backdrop = document.querySelector("[data-testid='modal-backdrop']");
    expect(backdrop).toBeTruthy();
    await user.click(backdrop as HTMLElement);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("mantém o foco navegável dentro do modal", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    await user.click(screen.getByRole("button", { name: "Abrir modal" }));

    const firstAction = screen.getByRole("button", { name: "Primeira ação" });
    const secondAction = screen.getByRole("button", { name: "Segunda ação" });

    firstAction.focus();
    await user.tab();
    expect(secondAction).toHaveFocus();
    await user.tab({ shift: true });
    expect(firstAction).toHaveFocus();
  });
});
