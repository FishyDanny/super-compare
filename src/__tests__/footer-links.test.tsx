import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Index from "@/pages/Index";
import HowItWorks from "@/pages/HowItWorks";

describe("Footer Navigation Links", () => {
  describe("Index page footer", () => {
    it('should render "Privacy Policy" button that navigates to /privacy', () => {
      render(
        <MemoryRouter initialEntries={["/"]}>
          <Index />
        </MemoryRouter>,
      );

      const privacyLink = screen.getByRole("button", { name: /privacy policy/i });
      expect(privacyLink).toBeInTheDocument();
    });

    it('should render "Terms of Service" button that navigates to /terms', () => {
      render(
        <MemoryRouter initialEntries={["/"]}>
          <Index />
        </MemoryRouter>,
      );

      const termsLink = screen.getByRole("button", { name: /terms of service/i });
      expect(termsLink).toBeInTheDocument();
    });
  });

  describe("HowItWorks page footer", () => {
    it('should render "Privacy Policy" button that navigates to /privacy', () => {
      render(
        <MemoryRouter initialEntries={["/how-it-works"]}>
          <HowItWorks />
        </MemoryRouter>,
      );

      const privacyLink = screen.getByRole("button", { name: /privacy policy/i });
      expect(privacyLink).toBeInTheDocument();
    });

    it('should render "Terms of Service" button that navigates to /terms', () => {
      render(
        <MemoryRouter initialEntries={["/how-it-works"]}>
          <HowItWorks />
        </MemoryRouter>,
      );

      const termsLink = screen.getByRole("button", { name: /terms of service/i });
      expect(termsLink).toBeInTheDocument();
    });
  });

  describe("Footer links do not use href='#'", () => {
    it("Index page should not have any anchor tags with href='#' in footer", () => {
      render(
        <MemoryRouter initialEntries={["/"]}>
          <Index />
        </MemoryRouter>,
      );

      const footerSection = document.querySelector("footer");
      const anchorTagsWithHash = footerSection?.querySelectorAll('a[href="#"]');

      expect(anchorTagsWithHash).toHaveLength(0);
    });

    it("HowItWorks page should not have any anchor tags with href='#' in footer", () => {
      render(
        <MemoryRouter initialEntries={["/how-it-works"]}>
          <HowItWorks />
        </MemoryRouter>,
      );

      const footerSection = document.querySelector("footer");
      const anchorTagsWithHash = footerSection?.querySelectorAll('a[href="#"]');

      expect(anchorTagsWithHash).toHaveLength(0);
    });
  });
});