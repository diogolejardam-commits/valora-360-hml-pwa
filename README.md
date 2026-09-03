# VALORA 360° — PWA de homologação

Página estática mínima para instalar o atalho **VALORA 360°** na tela inicial do iPhone
(Safari → Compartilhar → Adicionar à Tela de Início) e acessar o ambiente de homologação.

- Não coleta dados, não pede credenciais e não guarda sessão.
- O botão de acesso abre diretamente o ambiente de homologação; nada é intermediado.
- Service worker isolado, com cache exclusivo `valora-360-hml-pwa-v1`.
- Independente de qualquer outra página ou PWA publicada nesta conta.

## Arquivos

| arquivo | função |
|---|---|
| `index.html` | landing page |
| `styles.css` | estilos |
| `app.js` | registro do service worker |
| `sw.js` | cache dos estáticos |
| `manifest.webmanifest` | identidade da PWA |
| `icons/` | ícones 180 / 192 / 512 e maskable |
