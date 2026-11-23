# Enzo Sá de Santana

Site pessoal em português com Next.js, React e TypeScript. A seção Destaques reúne projetos e experiências de engenharia de dados, infraestrutura e automação.

## Desenvolvimento

```sh
npm ci
npm run dev
```

## Produção

```sh
npm run build
```

O build exporta arquivos estáticos para `out/`, incluindo um `index.html` para cada projeto. Sirva essa pasta com qualquer hospedagem estática.

## Conteúdo

- `app/page.tsx` reúne apresentação, trajetória e contato.
- `lib/highlights.ts` guarda os textos, as capas, as fontes e a ordem dos projetos. O primeiro item ocupa a posição principal na home e em Destaques.
- `public/destaques/` reúne as imagens otimizadas usadas no site.

## Últimas do LinkedIn

Adicione cada publicação em [content/linkedin-posts.json](content/linkedin-posts.json) com o link público (`url`), a data (`date`, em `AAAA-MM-DD`) e um trecho curto (`excerpt`). A lista é ordenada pela data e o build rejeita IDs repetidos. Publique o novo build para atualizar a página.

Quando o LinkedIn oferecer **Incorporar esta publicação**, copie o endereço `src` do iframe para `embedUrl`. O campo opcional `embedHeight` ajusta a altura em pixels. Use `inlineEmbed: true` para exibir a incorporação ao chegar na publicação. Por padrão, o visitante abre a incorporação pelo botão.

Posts com várias fotos podem incluir uma galeria local. Use `gallery.label` para descrever o álbum e `gallery.photos` para listar os caminhos das imagens. O link do post original aparece em todos os formatos.
