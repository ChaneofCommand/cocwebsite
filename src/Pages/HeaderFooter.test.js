import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import HeaderFooter from "./HeaderFooter";
import { galleryFilters } from "../components/Gallery/filters";

const openMenu = () => {
  render(<MemoryRouter><HeaderFooter /></MemoryRouter>);
  fireEvent.click(screen.getByLabelText("Open menu"));
};
const menu = () => screen.getByLabelText("Menu");

test("menu opens, focuses the close button and locks page scrolling", () => {
  openMenu();
  expect(menu()).toHaveStyle("visibility: visible");
  expect(screen.getByLabelText("Close menu")).toHaveFocus();
  expect(document.body.style.overflow).toBe("hidden");
});

test.each([
  ["the close button", () => fireEvent.click(screen.getByLabelText("Close menu"))],
  ["the backdrop", () => fireEvent.click(screen.getByTestId("menu-backdrop"))],
  ["Escape", () => fireEvent.keyDown(document, { key: "Escape" })],
  ["a menu link", () => fireEvent.click(screen.getByText("ABOUT", { selector: "[aria-label=Menu] a" }))],
])("menu closes with %s", (name, close) => {
  openMenu();
  close();
  expect(menu()).toHaveStyle("visibility: hidden");
  expect(document.body.style.overflow).toBe("");
});

test("SELECTS lists the gallery filters and choosing one opens the filtered gallery", () => {
  window.scrollTo = jest.fn();
  const Location = () => {
    const { pathname, state } = useLocation();
    return <output>{`${pathname} ${state?.selectedKeyword}`}</output>;
  };
  render(
    <MemoryRouter initialEntries={["/about"]}>
      <HeaderFooter />
      <Location />
    </MemoryRouter>
  );
  fireEvent.click(screen.getByLabelText("Open menu"));
  const selects = screen.getByRole("button", { name: "SELECTS" });
  expect(selects).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("button", { name: "Design" })).not.toBeInTheDocument();

  fireEvent.click(selects);
  galleryFilters.forEach(({ label }) =>
    expect(screen.getByRole("button", { name: label })).toBeInTheDocument()
  );

  fireEvent.click(screen.getByRole("button", { name: "Event Planning" }));
  expect(screen.getByRole("status")).toHaveTextContent("/ Special Event Planning");
  expect(menu()).toHaveStyle("visibility: hidden");
});
