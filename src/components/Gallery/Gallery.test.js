import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { getDownloadURL } from "firebase/storage";
import Gallery from "./index";

// Don't hit Firebase in unit tests: turn each storage path into a fake URL.
jest.mock("firebase/storage", () => ({
  getStorage: jest.fn(),
  listAll: jest.fn(),
  ref: (storage, path) => path,
  getDownloadURL: jest.fn(),
}));
jest.mock("../Firebase/firebase", () => ({ storage: {} }));
jest.mock("../SEO", () => () => null);
jest.mock("../StructuredData", () => () => null);

beforeEach(() => {
  window.scrollTo = jest.fn();
  getDownloadURL.mockImplementation((path) =>
    Promise.resolve(`https://example.test/${path}`)
  );
});

const renderGallery = (selectedKeyword) =>
  render(
    <MemoryRouter initialEntries={[{ pathname: "/", state: { selectedKeyword } }]}>
      <Gallery />
    </MemoryRouter>
  );

// The thumbnail whose background is the given image file.
const thumbnail = (file) =>
  screen
    .getAllByRole("link")
    .find((link) => link.firstChild.style.backgroundImage.includes(file));

const expectKith = () => {
  expect(thumbnail("KITH1.jpg")).toHaveAttribute("href", "/kith");
  expect(thumbnail("KITH1.jpg")).toHaveTextContent("MERRY KITHMAS");
};

test("thumbnails keep their own title and link when filtered", async () => {
  renderGallery("Retail");
  await waitFor(() => expect(screen.getAllByRole("link").length).toBeGreaterThan(0));

  expectKith();
  // Crime Con isn't tagged Retail
  expect(thumbnail("MB0290")).toBeUndefined();
});

test("a thumbnail that fails to load doesn't shift the others", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  getDownloadURL.mockImplementation((path) =>
    path.includes("1692812693709")
      ? Promise.reject(new Error("missing"))
      : Promise.resolve(`https://example.test/${path}`)
  );
  renderGallery("All");
  await waitFor(() => expect(screen.getAllByRole("link").length).toBeGreaterThan(0));

  expectKith();
  expect(thumbnail("1692812693709")).toBeUndefined();
  console.error.mockRestore();
});
