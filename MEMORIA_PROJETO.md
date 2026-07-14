# Memória do Projeto — Álbum da Copa 2026 Dinâmico

Projeto criado como cópia independente em 12/07/2026. Não editar o projeto irmão `Album da Copa` ao trabalhar nesta versão.

## Decisões

- `index.html` é a Home animada baseada no hub da versão mobile.
- `album.html` é o álbum funcional; o card central da Home aponta para ele.
- A Home reutiliza o vídeo, a capa do álbum e o ícone de amigos da versão mobile.
- CSS e JavaScript separados por responsabilidade.
- Imagens e códigos das figurinhas preservados, inclusive FWC e CC.
- Chaves locais prefixadas com `albumDynamic`/`albumCopaDynamicV1`.
- Cache PWA próprio: `album-copa-2026-dynamic-v3-backgrounds-hub`.
- O álbum possui botão `Início` no topo e resolve os fundos com URL absoluta baseada na página, evitando quebra após a separação do CSS.
- O preview possui avanço global para a próxima figurinha e animações distintas de colar/descolar antes de atualizar a coleção.
- Ao abrir o Álbum pela Home, a capa gira em 3D, as páginas se expandem e uma página de chegada revela a interface. A transição respeita `prefers-reduced-motion`.
- HTML, CSS e JavaScript usam rede primeiro no service worker e versionamento de URL para impedir que o cache esconda novas animações. Em redução de movimento, a abertura é mais curta, mas continua visível.
- A imagem `assets/hub/album_aberto.png`, fornecida pelo usuário, ocupa a página dupla durante a abertura e permanece como cortina visual na chegada ao álbum.
- A abertura segue a lógica A4→A3: a capa conserva o tamanho de uma página à direita, gira 180° pela lombada central e revela a página dupla somente para a esquerda, sem cortar ou esticar o álbum aberto.
- Na primeira abertura de `album.html` por sessão, topo, laterais e conteúdo entram lentamente de fora para o centro. `css/professional.css` reduz bordas rígidas e integra painéis ao fundo com transparência, blur e sombras suaves.
- Respeitar `prefers-reduced-motion`.
- Supabase permanece compatível com a coleção já associada à conta autenticada.
- Publicação da versão dinâmica: `https://brendofm-sketch.github.io/copa26/`; o site fica no GitHub Pages e usa o Supabase `gjtrxzczvbtvftjqdmah` para backend, Auth e sincronização.
- URL principal curta: `https://albumcopa26.pages.dev/`, publicada no Cloudflare Pages a partir do mesmo repositório `brendofm-sketch/copa26`. O GitHub Pages permanece como espelho.
- No Cloudflare Pages, `album.html` é normalizado para a rota curta `/album`; ambas estão autorizadas no Supabase e o service worker usa `album.html` como fallback offline dessa rota.

## Validação mínima

Executar `node --check js/app.js` e `node --check js/dynamic-ui.js`, iniciar servidor local e testar álbum, modais, persistência e modo offline.
