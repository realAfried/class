export default function addToTemplate(elem, selector, text) {
    elem.querySelector(selector).textContent = text;
}
