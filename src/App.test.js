import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./analytics", () => ({ track: jest.fn() }));

test("has exactly one h1, naming the site owner", () => {
  render(<App />);
  const headings = screen.getAllByRole("heading", { level: 1 });
  expect(headings).toHaveLength(1);
  expect(headings[0]).toHaveTextContent("Michael Asaad");
});

test("footer links to about, contact, privacy and terms", () => {
  render(<App />);
  const footer = screen.getByRole("contentinfo");
  const hrefs = [...footer.querySelectorAll("a")].map((a) =>
    a.getAttribute("href")
  );
  expect(hrefs).toEqual(
    expect.arrayContaining(["#about", "#contact", "/legal/#privacy", "/legal/#terms"])
  );
});
