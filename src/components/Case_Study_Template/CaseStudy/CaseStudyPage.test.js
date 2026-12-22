import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CaseStudyPage from "./CaseStudyPage";

// Don't hit Firebase in unit tests: turn each storage path into a fake URL.
jest.mock("./useFirebaseUrls", () => (paths = []) =>
  paths.map((p) => `https://example.test/${p}`)
);
jest.mock("./useFirebaseFolder", () => (folder) =>
  folder ? [`https://example.test/${folder}/1.jpg`, `https://example.test/${folder}/2.jpg`] : []
);
jest.mock("react-player", () => () => <div data-testid="video" />);
// LoadFromTop scrolls on mount; jsdom doesn't implement scrolling.
beforeAll(() => {
  window.scrollTo = jest.fn();
});

const renderPage = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

test("renders title, details, description, press links, videos and photos", () => {
  renderPage(
    <CaseStudyPage
      title="Test Event"
      heroImage="Test/hero.jpg"
      details={[
        { label: "Client", value: "Acme" },
        { label: "Location", value: "NYC" },
      ]}
      pressLinks={[{ label: "News", url: "https://news.test/story" }]}
      videos={["Videos/a.mp4", "Videos/b.mp4"]}
      photos={["Test/1.jpg", "Test/2.jpg", "Test/3.jpg"]}
    >
      A description.
    </CaseStudyPage>
  );

  expect(screen.getByRole("heading", { name: "Test Event" })).toBeInTheDocument();
  expect(screen.getByText("CLIENT:")).toBeInTheDocument();
  expect(screen.getByText("Acme")).toBeInTheDocument();
  expect(screen.getByText("A description.")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /^News/ })).toHaveAttribute(
    "href",
    "https://news.test/story"
  );
  expect(screen.getAllByTestId("video")).toHaveLength(2);
  // 3 gallery photos + the lightbox image
  expect(screen.getAllByRole("img")).toHaveLength(4);
});

test("shows every photo in photoFolder", () => {
  renderPage(<CaseStudyPage title="Folder" photoFolder="Test" />);
  // 2 gallery photos + the lightbox image
  expect(screen.getAllByRole("img")).toHaveLength(3);
});

test("photos takes priority over photoFolder", () => {
  renderPage(<CaseStudyPage title="Both" photoFolder="Test" photos={["Other/9.jpg"]} />);
  const srcs = screen.getAllByRole("img").map((img) => img.getAttribute("src"));
  expect(srcs).toEqual(["https://example.test/Other/9.jpg", "https://example.test/Other/9.jpg"]);
});

test("starts a new paragraph at each <br />", () => {
  renderPage(
    <CaseStudyPage title="Text">
      First.<br /> Second with <em>emphasis</em>.<br />
    </CaseStudyPage>
  );
  const paragraphs = screen.getByText("First.").parentElement.children;
  expect(Array.from(paragraphs).map((p) => p.textContent.trim())).toEqual([
    "First.",
    "Second with emphasis.",
  ]);
});

test("leaves out press links and videos when there are none", () => {
  renderPage(<CaseStudyPage title="Bare" details={[]} />);
  expect(screen.queryByText("PRESS")).not.toBeInTheDocument();
  expect(screen.queryByTestId("video")).not.toBeInTheDocument();
});

// Every case study page should render with its title.
const caseStudyFiles = require("fs")
  .readdirSync(require("path").join(__dirname, "../Case_Studies"))
  .filter((f) => f.endsWith(".js"));

test.each(caseStudyFiles)("%s renders", (file) => {
  const Page = require(`../Case_Studies/${file}`).default;
  renderPage(<Page />);
  expect(screen.getAllByRole("heading", { level: 1 })[0]).not.toBeEmptyDOMElement();
});
