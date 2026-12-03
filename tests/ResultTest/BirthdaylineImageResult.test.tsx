import { render, screen } from "@testing-library/react";
import ImageResult from "@/app/birthdayline/ImageResult";
import useRequestInfo from "@/hooks/useRequestInfo";

jest.mock("@/hooks/useRequestInfo", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { src: string; alt: string }) => (
    <img src={props.src} alt={props.alt} />
  ),
}));

jest.mock("embla-carousel-react", () => ({
  __esModule: true,
  default: () => [jest.fn(), undefined],
}));

describe("ImageResult Birthdayline", () => {
  beforeEach(() => {
    (useRequestInfo as jest.Mock).mockReturnValue({
      usuario: { name: "ARMY", diseño: "Jin" },
    });
  });

  it("muestra la imagen de Seokjin cuando se selecciona Jin", () => {
    render(<ImageResult />);

    expect(screen.getByRole("img", { name: "Jin Birthday" })).toHaveAttribute(
      "src",
      "/septemberline/Seokjin-Birthday.webp",
    );
  });
});
