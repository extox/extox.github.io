const sources = new WeakMap();
let sequence = 0;
let mermaidApi = null;

function themeName() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "neutral";
}

function sourceOf(el) {
  const saved = sources.get(el);
  if (saved) return saved;
  const text = (el.textContent || "").trim();
  if (!text || text.includes("<svg") || text.includes("{font-family")) return "";
  sources.set(el, text);
  return text;
}

async function draw() {
  const nodes = Array.from(document.querySelectorAll("pre.diagram"));
  if (!nodes.length) return;

  if (!mermaidApi) {
    mermaidApi = (await import("https://cdn.jsdelivr.net/npm/mermaid@11.12.2/dist/mermaid.esm.min.mjs")).default;
  }

  mermaidApi.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: themeName(),
    fontFamily: '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
  });

  for (const el of nodes) {
    const code = sourceOf(el);
    if (!code) continue;
    sequence += 1;
    const id = `essay-diagram-${sequence}`;
    try {
      const rendered = await mermaidApi.render(id, code);
      el.innerHTML = rendered.svg;
    } catch (err) {
      el.textContent = code;
      console.error(err);
    }
  }
}

await document.fonts.ready;
await draw();

const toggle = document.getElementById("theme-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    setTimeout(() => {
      draw();
    }, 0);
  });
}
