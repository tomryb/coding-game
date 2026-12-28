import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { beforeEach, describe, expect, it } from "vitest";
import i18n from "@/i18n/config";
import SettingsPage from "./page";

describe("SettingsPage", () => {
  beforeEach(async () => {
    localStorage.clear();
    await i18n.changeLanguage("pl");
  });

  it("changes and persists the interface language", async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <SettingsPage />
      </I18nextProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Angielski" }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Settings" })).toBeVisible();
    });
    expect(localStorage.getItem("mali-language")).toBe("en");
  });
});
