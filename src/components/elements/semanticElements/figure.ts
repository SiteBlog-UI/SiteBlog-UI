import { CreateElement } from "../../../components/core/createElement";

export class Img extends CreateElement<"img"> {
    constructor(){
        super("img");
    }

    public setImg(src: string, alt: string): any{
        if(src){
           return this.setAttributesTag("src", src);
        }
        if(alt){
           return this.setAttributesTag("alt", alt);
        }
        
    }

    public getImg(){
        return this.getElement();
    }
}

class Figcaption extends CreateElement<"figcaption">{
    constructor(){
        super("figcaption");
    }
}

export class Figure extends CreateElement<"figure"> {
    constructor() {
        super("figure");
    }

    public setFigcaption(content: string | Node){
        const caption = new Figcaption();
        caption.appendContent(content);
        this.appendContent(caption.getElement());
    }

    public getFigure(){
        return this.getElement();
    }
}
