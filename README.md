# Álbum da Copa 2026 Dinâmico

Versão independente e animada do Álbum da Copa 2026. O projeto original não é alterado.

## Executar localmente

```powershell
python start_tablet_server.py
```

Abra o endereço informado pelo servidor. A entrada da aplicação é `index.html`.

## Estrutura

- `css/base.css`: estilos herdados da aplicação funcional.
- `css/animations.css`: movimento, transições e acessibilidade de animações.
- `js/app.js`: regras do álbum, armazenamento e integração em nuvem.
- `js/dynamic-ui.js`: efeitos visuais progressivos e celebrações.
- `figurinhas/`, `bandeiras/`, `Fundo/` e `Avatares/`: recursos locais preservados.

Os dados locais usam chaves próprias desta versão. A sincronização autenticada continua usando a mesma coleção do usuário no Supabase.
