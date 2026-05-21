import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PrivacyPolicy from "@/pages/PrivacyPolicy";

describe("PrivacyPolicy", () => {
  it('should render the page with "Privacy Policy" heading', () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /privacy policy/i }),
    ).toBeInTheDocument();
  });

  it("should render the Navbar component", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it('should display the "Information Collection" section', () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/information collection/i),
    ).toBeInTheDocument();
  });

  it("should display the data storage section mentioning client-side only", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/data storage/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/client-side/i),
    ).toBeInTheDocument();
  });

  it("should display the cookies section heading", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /cookies/i }),
    ).toBeInTheDocument();
  });

  it("should display the third-party services section mentioning Mailchimp", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/third-party services/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/mailchimp/i),
    ).toBeInTheDocument();
  });

  it("should display the user rights section", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/user rights/i),
    ).toBeInTheDocument();
  });

  it("should display a contact section heading for privacy inquiries", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /contact/i }),
    ).toBeInTheDocument();
  });

  it("should render the footer with legal disclaimer heading", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <PrivacyPolicy />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /disclaimer/i }),
    ).toBeInTheDocument();
  });
});
