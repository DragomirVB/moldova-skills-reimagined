import { StrictMode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import App from "../App";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("does not use the scroll result as cleanup on mount, navigation, or unmount", () => {
  // Some browser environments return a Promise from scrolling.
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(
    (() => Promise.resolve()) as typeof window.scrollTo,
  );
  const view = render(
    <StrictMode>
      <MemoryRouter initialEntries={["/missing-page"]}>
        <App />
      </MemoryRouter>
    </StrictMode>,
  );

  expect(screen.getByRole("heading", { name: "Pagina nu a fost găsită" })).toBeInTheDocument();
  expect(scroll).toHaveBeenCalledWith(0, 0);
  scroll.mockClear();

  fireEvent.click(screen.getByRole("link", { name: "Despre noi" }));
  expect(screen.getByRole("heading", { name: /^Despre noi$/ })).toBeInTheDocument();
  expect(scroll).toHaveBeenCalledWith(0, 0);
  expect(() => view.unmount()).not.toThrow();
});