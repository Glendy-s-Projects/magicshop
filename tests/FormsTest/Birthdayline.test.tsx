import { fireEvent, render, screen } from "@testing-library/react";
import Formulario from "@/app/birthdayline/Formulario";
import useRequestInfo from "@/hooks/useRequestInfo";

jest.mock("@/utils/Fonts", () => ({
  __esModule: true,
  michroma: { className: "michroma" },
}));

jest.mock("@/hooks/useRequestInfo", () => ({
  __esModule: true,
  default: jest.fn(),
}));

let submittedName = "";
const mockHandleNameH = jest.fn((event: { target: { value: string } }) => {
  submittedName = event.target.value;
});
const mockHandleSubmit = jest.fn((e?: { preventDefault?: () => void }) => {
  e?.preventDefault?.();
});
const mockUsuarioGenerado = jest.fn();

describe("Formulario Birthdayline", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    submittedName = "";
    (useRequestInfo as jest.Mock).mockReturnValue({
      usuario: { name: "", diseño: "" },
      handleNameH: mockHandleNameH,
      handleSubmit: mockHandleSubmit,
      usuarioGenerado: mockUsuarioGenerado,
      maxFromLimitH: 16,
      isMaxFromLimitReachedH: false,
      charCountFrom: 0,
    });
  });

  it("renderiza el texto de bienvenida y el formulario", () => {
    render(<Formulario />);
    expect(
      screen.getByText(
        /Enter your name to wish the Birthday-Line 2026 a Happy Birthday!/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByTestId("form")).toBeInTheDocument();
  });

  it("muestra las opciones de Namjoon, Jungkook, Jimin, Jin y Taehyung", () => {
    render(<Formulario />);
    expect(screen.getByText("Namjoon")).toBeInTheDocument();
    expect(screen.getByText("Jungkook")).toBeInTheDocument();
    expect(screen.getByText("Jimin")).toBeInTheDocument();
    expect(screen.getByText("Jin")).toBeInTheDocument();
    expect(screen.getByText("Taehyung")).toBeInTheDocument();
  });

  it("envía el cambio del campo de nombre a su manejador", () => {
    render(<Formulario />);
    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "ARMY" } });

    expect(mockHandleNameH).toHaveBeenCalled();
    expect(submittedName).toBe("ARMY");
  });

  it("deshabilita las opciones y el botón Generate cuando no hay nombre", () => {
    render(<Formulario />);

    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(5);
    radios.forEach((radio) => {
      expect(radio).toBeDisabled();
    });

    expect(screen.getByRole("button", { name: "Generate" })).toBeDisabled();
  });

  it("habilita las opciones al ingresar nombre y llama a usuarioGenerado al seleccionar una", () => {
    (useRequestInfo as jest.Mock).mockReturnValue({
      usuario: { name: "ARMY", diseño: "" },
      handleNameH: mockHandleNameH,
      handleSubmit: mockHandleSubmit,
      usuarioGenerado: mockUsuarioGenerado,
      maxFromLimitH: 16,
      isMaxFromLimitReachedH: false,
      charCountFrom: 4,
    });

    render(<Formulario />);

    const jinRadio = screen.getByDisplayValue("Jin");
    expect(jinRadio).toBeEnabled();

    fireEvent.click(jinRadio);

    expect(mockUsuarioGenerado).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Generate" })).toBeDisabled();
  });

  it("habilita Generate y envía el formulario cuando hay nombre y diseño", () => {
    (useRequestInfo as jest.Mock).mockReturnValue({
      usuario: { name: "ARMY", diseño: "Jin" },
      handleNameH: mockHandleNameH,
      handleSubmit: mockHandleSubmit,
      usuarioGenerado: mockUsuarioGenerado,
      maxFromLimitH: 16,
      isMaxFromLimitReachedH: false,
      charCountFrom: 4,
    });

    render(<Formulario />);

    expect(screen.getByDisplayValue("Jin")).toBeChecked();
    const generateButton = screen.getByRole("button", { name: "Generate" });
    expect(generateButton).toBeEnabled();

    fireEvent.submit(screen.getByTestId("form"));

    expect(mockHandleSubmit).toHaveBeenCalledTimes(1);
  });
});
