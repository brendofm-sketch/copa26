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
- O álbum possui botão no topo para voltar ao Hub e resolve os fundos com URL absoluta baseada na página, evitando quebra após a separação do CSS.
- Respeitar `prefers-reduced-motion`.
- Supabase permanece compatível com a coleção já associada à conta autenticada.

## Validação mínima

Executar `node --check js/app.js` e `node --check js/dynamic-ui.js`, iniciar servidor local e testar álbum, modais, persistência e modo offline.
