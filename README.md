# Enzo Sá de Santana

Site pessoal em português com Next.js, React e TypeScript. A seção Projetos reúne projetos e experiências de engenharia de dados, infraestrutura e automação.

## Desenvolvimento

```sh
npm ci
npm run dev
```

## Produção

```sh
npm run build
```

O Next.js exporta a página inicial, a lista em `/destaques/`, os projetos e a página 404 para `out/`. O domínio `sansa.enzostana.space` usa essa exportação como raiz do Nginx. Publique todos os arquivos do mesmo build, incluindo `_next/` e os dados de navegação, para que a abertura e as páginas internas usem a mesma versão.

Na máquina de produção, gere e confira o build em um checkout separado. Copie a exportação para a pasta `out/` montada no Nginx, instalando os assets antes dos documentos HTML. Mantenha o diretório montado e configure o servidor para usar `404.html` em endereços inexistentes.

## Conteúdo

- `app/page.tsx` reúne apresentação, trajetória e contato.
- `lib/highlights.ts` guarda os textos, as capas, as fontes e a ordem dos projetos. `homeProjects` define a seleção que abre a home e a lista completa.
- `public/destaques/` reúne as imagens otimizadas usadas no site.

## Últimas do LinkedIn

Adicione cada publicação em [content/linkedin-posts.json](content/linkedin-posts.json) com o link público (`url`), a data (`date`, em `AAAA-MM-DD`) e um trecho curto (`excerpt`). A lista é ordenada pela data e o build rejeita IDs repetidos. Publique o novo build para atualizar a página.

Quando o LinkedIn oferecer **Incorporar esta publicação**, copie o endereço `src` do iframe para `embedUrl`. O campo opcional `embedHeight` ajusta a altura em pixels. Use `inlineEmbed: true` para exibir a incorporação ao chegar na publicação. Por padrão, o visitante abre a incorporação pelo botão.

Posts com várias fotos podem incluir uma galeria local. Use `gallery.label` para descrever o álbum e `gallery.photos` para listar os caminhos das imagens. O link do post original aparece em todos os formatos.
