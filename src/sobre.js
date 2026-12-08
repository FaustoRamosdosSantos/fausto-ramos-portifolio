import { header } from "./header.js";
import { footer } from "./footer.js";

const base = import.meta.env.BASE_URL;

const habilidades = [
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind CSS",
  "Vite",
  "Git e GitHub",
  "Supabase",
  "PostgreSQL",
];

const tags = habilidades
  .map(
    (skill) => `
      <span class="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-card-foreground">${skill}</span>`,
  )
  .join("");

document.querySelector("#app").innerHTML = `
${header("sobre.html")}
<main>
  <section class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
    <p class="font-mono text-sm text-primary">&lt;sobre-mim /&gt;</p>
    <h1 class="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Sobre mim</h1>

    <div class="mt-10 grid gap-10 md:grid-cols-[320px_1fr] md:items-start">

      <img src="${base}foto-fausto-ramos.jpeg" alt="Retrato de Fausto Ramos"
           class="aspect-[4/5] w-full rounded-xl border border-border object-cover object-[50%_50%]" loading="lazy" />

      <div class="space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          Comecei a programar em 2010, na engenharia elétrica da UFES, e passei muitas madrugadas
          escrevendo C, C++, Java e SQL. Com o tempo percebi que me identificava mais com a sala de
          aula do que com a engenharia. Mudei para a licenciatura em matemática, me formei e hoje
          sou professor particular de matemática, física e inglês.
        </p>
        <p>
          Voltei a programar em 2025, depois que alunos me sugeriram olhar para o uso de IA no
          desenvolvimento de aplicativos. Comecei por aí, mas logo quis entender a base. Hoje
          trabalho com HTML, CSS, JavaScript, Tailwind e Vite, e estudo TypeScript e SQL avançado.
          Eu planejo a arquitetura, peço à IA as funções que especifiquei e reviso tudo antes de
          integrar ao projeto.
        </p>
        <p>
          Procuro uma vaga CLT como desenvolvedor full stack e também aceito projetos de
          clientes pequenos. O que mais gosto de fazer é planejar o produto: pensar em como as
          pessoas vão usá-lo e onde a experiência pode melhorar. Dar aula me acostumou a olhar as
          coisas do lado de quem está do outro lado da tela, e quero levar isso para o trabalho com
          edtechs.
        </p>

        <div class="flex flex-wrap gap-2 pt-2">${tags}
        </div>
      </div>
    </div>
  </section>
</main>
${footer()}
`;
