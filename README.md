# note.portfolio — protótipo

Portfólio de ilustração e design em tons de azul claro: faixa de aviso, cabeçalho fixo, abertura com o autorretrato sendo desenhado, bio, letreiro de clientes, "Meu trabalho" com pastas (Design / Arte / Conteúdo) e formulário de contato.

Abra `index.html` no navegador. O conteúdo de exemplo fica em `script.js`.

## Animação do desenho

`tools/vectorize.py` converte uma ilustração (traço preto em fundo branco) em SVG:

```bash
pip install potracer pillow numpy
python3 tools/vectorize.py assets/autorretrato-original.jpg assets/autorretrato.svg
```

Depois cole o conteúdo do SVG no lugar do `<svg class="sketch">` em `index.html`. O `script.js` anima cada traço em sequência.

## Publicação (Cloudflare Pages)

Site estático, sem build. No Cloudflare: Workers & Pages → Create → Pages → Connect to Git → repositório `noteportfolio`, framework "None", build command vazio, output directory `/`. Domínio: Custom domains → `adrianojsfelix.com.br`.
