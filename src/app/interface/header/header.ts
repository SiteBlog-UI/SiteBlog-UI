import { Header } from "../../../components/elements/semanticElements/header";
import  Logo  from "./partials/logo/logo";

const header = new Header();
const render = document.getElementById("ofRender");
const logo = new Logo();

// header.setHeader({id: "masthead"});
export function isHeader() {
    header.setUsualAttributes({id: "masthead"});
    const view = render?.appendChild(header.getHeader());
    logo.setLogo();
    return view;
}