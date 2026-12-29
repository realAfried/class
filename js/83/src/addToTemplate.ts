export default function addToTemplate(elem: ParentNode, selector: string, text: string) {
    elem.querySelector(selector)!.textContent = text;
}
