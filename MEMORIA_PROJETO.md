# Memória do Projeto — Álbum da Copa 2026 Dinâmico

Projeto criado como cópia independente em 12/07/2026. Não editar o projeto irmão `Album da Copa` ao trabalhar nesta versão.

## Decisões

- Entrada única em `index.html`.
- CSS e JavaScript separados por responsabilidade.
- Imagens e códigos das figurinhas preservados, inclusive FWC e CC.
- Chaves locais prefixadas com `albumDynamic`/`albumCopaDynamicV1`.
- Cache PWA próprio: `album-copa-2026-dynamic-v1`.
- Respeitar `prefers-reduced-motion`.
- Supabase permanece compatível com a coleção já associada à conta autenticada.

## Validação mínima

Executar `node --check js/app.js` e `node --check js/dynamic-ui.js`, iniciar servidor local e testar álbum, modais, persistência e modo offline.
