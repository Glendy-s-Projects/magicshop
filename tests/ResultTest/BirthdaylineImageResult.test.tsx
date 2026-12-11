import { fireEvent, render, screen } from "@testing-library/react";
import ImageResult from "@/app/birthdayline/ImageResult";
import useRequestInfo from "@/hooks/useRequestInfo";
import useEmblaCarousel from "embla-carousel-react";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img {...props} alt={props.alt} />
  ),
}));

jest.mock("@/hooks/useRequestInfo", () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockScrollPrev = jest.fn();
const mockScrollNext = jest.fn();
const mockEmblaRef = jest.fn();

jest.mock("embla-carousel-react", () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe("ImageResult Birthdayline", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useEmblaCarousel as unknown as jest.Mock).mockReturnValue([
      mockEmblaRef,
      { scrollPrev: mockScrollPrev, scrollNext: mockScrollNext },
    ]);
  });

  it.each([
    ["Namjoon", "/birthdayline/Namjoon-Birthday.webp", "Namjoon Birthday"],
    ["Jungkook", "/birthdayline/Jungkook-Birthday.webp", "Jungkook Birthday"],
    ["Jimin", "/birthdayline/Jimin-Birthday.webp", "Jimin Birthday"],
    ["Jin", "/birthdayline/Seokjin-Birthday.webp", "Jin Birthday"],
    ["Taehyung", "/birthdayline/Taehyung-Birthday.webp", "Taehyung Birthday"],
  ])(
    "renderiza la imagen correspondiente para %s con el nombre del usuario",
    (diseño, expectedSrc, expectedAlt) => {
      (useRequestInfo as jest.Mock).mockReturnValue({
        usuario: { name: "ARMY", diseño },
      });

      render(<ImageResult />);

      const image = screen.getByRole("img", { name: expectedAlt });
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", expectedSrc);
      expect(screen.getByText("With Love - ARMY")).toBeInTheDocument();
    },
  );

  it("renderiza el carrusel cuando el diseño es Ambos y navega entre imágenes", () => {
    (useRequestInfo as jest.Mock).mockReturnValue({
      usuario: { name: "ARMY", diseño: "Ambos" },
    });

    render(<ImageResult />);

    const namjoonImg = screen.getByRole("img", { name: "Namjoon Birthday" });
    const jungkookImg = screen.getByRole("img", { name: "Jungkook Birthday" });
    expect(namjoonImg).toHaveAttribute(
      "src",
      "/birthdayline/Namjoon-Birthday.webp",
    );
    expect(jungkookImg).toHaveAttribute(
      "src",
      "/birthdayline/Jungkook-Birthday.webp",
    );
    expect(screen.getAllByText("With Love - ARMY")).toHaveLength(2);

    const [prevButton, nextButton] = screen.getAllByRole("button");
    fireEvent.click(prevButton);
    fireEvent.click(nextButton);

    expect(mockScrollPrev).toHaveBeenCalledTimes(1);
    expect(mockScrollNext).toHaveBeenCalledTimes(1);
  });
});
