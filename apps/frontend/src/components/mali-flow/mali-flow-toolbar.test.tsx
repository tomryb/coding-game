import { fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { beforeAll, describe, expect, it, vi } from "vitest";
import i18n from "@/i18n/config";
import { MaliFlowToolbar } from "./mali-flow-toolbar";

describe("MaliFlowToolbar", () => {
  beforeAll(async () => {
    await i18n.changeLanguage("pl");
  });
  it("zgłasza dodanie bloku ruchu", () => {
    const onAddBlock = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <MaliFlowToolbar onAddBlock={onAddBlock} />
      </I18nextProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "+ Idź do przodu" }));

    expect(onAddBlock).toHaveBeenCalledWith("movement", "Idź do przodu", "move-forward", undefined);
  });
});
