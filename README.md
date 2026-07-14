# Álbum da Copa 2026 Dinâmico

Versão independente e animada do Álbum da Copa 2026. O projeto original não é alterado.

## Executar localmente

```powershell
python start_tablet_server.py
```

Abra o endereço informado pelo servidor. `index.html` é a Home animada e `album.html` contém o álbum funcional.

## Estrutura

- `index.html`, `css/home.css` e `js/home.js`: Home inspirada no hub mobile.
- `album.html`: aplicação completa do álbum.
- `css/base.css`: estilos herdados da aplicação funcional.
- `css/animations.css`: movimento, transições e acessibilidade de animações.
- `js/app.js`: regras do álbum, armazenamento e integração em nuvem.
- `js/dynamic-ui.js`: efeitos visuais progressivos e celebrações.
- `figurinhas/`, `bandeiras/`, `Fundo/` e `Avatares/`: recursos locais preservados.

Os dados locais usam chaves próprias desta versão. A sincronização autenticada continua usando a mesma coleção do usuário no Supabase.

## Produção

- Site principal: https://albumcopa26.pages.dev/
- Espelho GitHub Pages: https://brendofm-sketch.github.io/copa26/
- Backend, autenticação e sincronização: Supabase (`gjtrxzczvbtvftjqdmah`).
