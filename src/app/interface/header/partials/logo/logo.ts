import { Img, Figure } from "../../../../../components/elements/semanticElements/figure";
import { CreateElement } from "../../../../../components/core/createElement";

class Logo {
    private figure: Figure;
    private image: Img;

    public constructor() {
        this.figure = new Figure();
        this.image = new Img();
    }

    public setLogo() {
        const title: string = `¡!marcos uep!¡`;
        const imageUrl = new URL(
            "../img/llegada.jpeg",
            import.meta.url
        );
        const foto = this.image.setImg(imageUrl, "alter ego");
        this.figure.setFigcaption(title);
        this.figure.setUsualAttributes({ id: "logo" });
        const logoes = this.figure.getFigure();
        document.addEventListener("DOMContentLoaded", () => {
            CreateElement.setElement(logoes, "masthead");
        });
        document.addEventListener("DOMContentLoaded", () => {
            CreateElement.setElement(foto.getImg(), "logo");
        });
    }
}

export default Logo;