import { hero } from "./hero.js";
import { header } from "./header.js";
import { projetosSecao } from "./projetos.js";
import { footer } from "./footer.js";

document.querySelector("#app").innerHTML = `
${header("./")}
${hero()}
${projetosSecao()}
${footer()}
`;

// Efeito de iluminação da grade seguindo o mouse
const heroElement = document.querySelector(".hero");

if (heroElement) {
  heroElement.addEventListener("pointermove", (event) => {
    const rect = heroElement.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    heroElement.style.setProperty("--mouse-x", `${x}px`);
    heroElement.style.setProperty("--mouse-y", `${y}px`);
  });
}
