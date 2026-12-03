import { render, screen } from "@testing-library/react";
import BirthdayLine from "@/app/birthdayline/page";
import useRequestInfo from "@/hooks/useRequestInfo";

jest.mock("@/hooks/useRequestInfo", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("@/app/birthdayline/Formulario", () => ({
  __esModule: true,
  default: () => <div data-testid="birthdayline-formulario">Formulario</div>,
}));

jest.mock("@/app/birthdayline/Resultado", () => ({
  __esModule: true,
  default: () => <div data-testid="birthdayline-resultado">Resultado</div>,
}));

describe("Página Birthdayline", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("muestra el formulario mientras está cargando", () => {
    (useRequestInfo as jest.Mock).mockReturnValue({
      cargando: true,
      resultado: false,
    });

    render(<BirthdayLine />);

    expect(screen.getByTestId("birthdayline-formulario")).toBeInTheDocument();
    expect(
      screen.queryByTestId("birthdayline-resultado"),
    ).not.toBeInTheDocument();
  });

  it("muestra el resultado cuando terminó de cargar y hay resultado", () => {
    (useRequestInfo as jest.Mock).mockReturnValue({
      cargando: false,
      resultado: true,
    });

    render(<BirthdayLine />);

    expect(screen.getByTestId("birthdayline-resultado")).toBeInTheDocument();
    expect(
      screen.queryByTestId("birthdayline-formulario"),
    ).not.toBeInTheDocument();
  });

  it("no muestra formulario ni resultado cuando no carga y no hay resultado", () => {
    (useRequestInfo as jest.Mock).mockReturnValue({
      cargando: false,
      resultado: false,
    });

    render(<BirthdayLine />);

    expect(
      screen.queryByTestId("birthdayline-formulario"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId("birthdayline-resultado"),
    ).not.toBeInTheDocument();
  });
});