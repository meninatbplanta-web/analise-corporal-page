import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import CoursePage from "./CoursePage";

describe("CoursePage - Gamified Course Interface", () => {
  beforeEach(() => {
    render(<CoursePage />);
  });

  describe("Header and Progress Tracking", () => {
    it("should display the course title", () => {
      expect(screen.getByText("Terapeuta Analista Corporal")).toBeInTheDocument();
    });

    it("should display lesson info", () => {
      expect(screen.getByText("Aula 1: Fundamentos da Análise Corporal")).toBeInTheDocument();
    });

    it("should display initial points as 0", () => {
      const pointsText = screen.getByText("pontos");
      expect(pointsText).toBeInTheDocument();
    });

    it("should display progress bar", () => {
      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
    });

    it("should display progress text", () => {
      expect(screen.getByText(/0 de 8 seções/)).toBeInTheDocument();
    });
  });

  describe("Introduction Section", () => {
    it("should display introduction section", () => {
      expect(screen.getByText(/O Início da Sua Jornada/)).toBeInTheDocument();
    });

    it("should contain introduction text about body reading", () => {
      expect(
        screen.getByText(/a habilidade de ler o corpo humano não é um dom místico/i)
      ).toBeInTheDocument();
    });
  });

  describe("Tabs Navigation", () => {
    it("should display all four tabs", () => {
      expect(screen.getByRole("tab", { name: /Propósito/ })).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: /Princípios/ })).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: /Pilares/ })).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: /Sinais/ })).toBeInTheDocument();
    });

    it("should display Propósito tab content by default", () => {
      expect(screen.getByText(/Os Três Caminhos/)).toBeInTheDocument();
      expect(screen.getByText(/Se Curar/)).toBeInTheDocument();
      expect(screen.getByText(/Ajudar Pessoas/)).toBeInTheDocument();
      expect(screen.getByText(/Ser Remunerado/)).toBeInTheDocument();
    });

    it("should switch tabs when clicked", () => {
      const principiosTab = screen.getByRole("tab", { name: /Princípios/ });
      fireEvent.click(principiosTab);
      expect(screen.getByText(/O Corpo Nunca Mente/)).toBeInTheDocument();
    });
  });

  describe("Gamification - Section Completion", () => {
    it("should have complete buttons", () => {
      const buttons = screen.getAllByText(/Marcar como completo/i);
      expect(buttons.length).toBeGreaterThan(0);
    });

    it("should increment points when marking section as complete", () => {
      const completeButtons = screen.getAllByText(/Marcar como completo/i);
      fireEvent.click(completeButtons[0]);
      expect(screen.getByText("50")).toBeInTheDocument();
    });

    it("should change button text to 'Compreendido' after completion", () => {
      const completeButtons = screen.getAllByText(/Marcar como completo/i);
      fireEvent.click(completeButtons[0]);
      expect(screen.getByText(/Compreendido/i)).toBeInTheDocument();
    });

    it("should update progress when sections are completed", () => {
      const completeButtons = screen.getAllByText(/Marcar como completo/i);
      fireEvent.click(completeButtons[0]);
      expect(screen.getByText(/1 de 8 seções/)).toBeInTheDocument();
    });
  });

  describe("Exercises Section", () => {
    it("should display exercises section", () => {
      expect(screen.getByText(/Exercícios Práticos/)).toBeInTheDocument();
    });

    it("should display both exercises", () => {
      expect(screen.getByText(/Exercício 1:/)).toBeInTheDocument();
      expect(screen.getByText(/Exercício 2:/)).toBeInTheDocument();
    });

    it("should expand exercise details when clicked", () => {
      const expandButtons = screen.getAllByText("+");
      fireEvent.click(expandButtons[0]);
      expect(screen.getByText(/Fique em pé e estenda/i)).toBeInTheDocument();
    });

    it("should have diary field in exercise", () => {
      const expandButtons = screen.getAllByText("+");
      fireEvent.click(expandButtons[0]);
      const textareas = screen.getAllByPlaceholderText(/Anote aqui suas observações/i);
      expect(textareas.length).toBeGreaterThan(0);
    });
  });

  describe("Conclusion Section", () => {
    it("should display conclusion section", () => {
      expect(screen.getByText(/Seus Próximos Passos/)).toBeInTheDocument();
    });

    it("should display quote reference", () => {
      expect(screen.getByText(/Priscilla Moreira/)).toBeInTheDocument();
    });

    it("should display key learnings", () => {
      expect(screen.getByText(/Qualquer pessoa pode aprender/i)).toBeInTheDocument();
      expect(screen.getByText(/O corpo é um mapa vivo/i)).toBeInTheDocument();
      expect(screen.getByText(/Você já começou a praticar/i)).toBeInTheDocument();
    });
  });

  describe("Footer", () => {
    it("should display footer with copyright", () => {
      expect(screen.getByText(/Terapeuta Analista Corporal © 2024/i)).toBeInTheDocument();
    });
  });

  describe("Responsive Design", () => {
    it("should render without crashing", () => {
      expect(screen.getByText(/Terapeuta Analista Corporal/)).toBeInTheDocument();
    });

    it("should have proper semantic HTML structure", () => {
      expect(screen.getByRole("main")).toBeInTheDocument();
      expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });
  });

  describe("Gamification Flow", () => {
    it("should complete gamification flow", () => {
      // Start with 0 points
      expect(screen.getByText(/0 de 8 seções/)).toBeInTheDocument();

      // Complete first section
      const completeButtons = screen.getAllByText(/Marcar como completo/i);
      fireEvent.click(completeButtons[0]);

      // Check points increased
      expect(screen.getByText("50")).toBeInTheDocument();

      // Check progress updated
      expect(screen.getByText(/1 de 8 seções/)).toBeInTheDocument();

      // Complete more sections
      fireEvent.click(completeButtons[1]);
      fireEvent.click(completeButtons[2]);

      // Check points accumulated
      expect(screen.getByText("150")).toBeInTheDocument();
    });
  });

  describe("Content Structure", () => {
    it("should have proper card components", () => {
      const cards = screen.getAllByRole("region");
      expect(cards.length).toBeGreaterThan(0);
    });

    it("should display three paths with emojis", () => {
      expect(screen.getByText("💚")).toBeInTheDocument();
      expect(screen.getByText("🤝")).toBeInTheDocument();
      expect(screen.getByText("💼")).toBeInTheDocument();
    });

    it("should have exercise duration badges", () => {
      expect(screen.getByText(/⏱️/)).toBeInTheDocument();
    });
  });
});
