# TODO - Portfólio Cyber (Roxo/Feminino/Interativo)

- [x] Atualizar `index.html` com seção Projetos e menu ajustado
- [x] Atualizar `styles.css` para nova estética roxa/feminina e interações visuais
- [x] Atualizar `script.js` com interações extras nos cards de projeto
- [x] Revisar consistência geral dos arquivos

## Nova rodada de melhorias (visual sem containers + animações)
- [x] Reestruturar layout para seções uma abaixo da outra (sem cards principais)
- [x] Adicionar fundo animado com símbolos caindo (canvas)
- [x] Incluir gráficos visuais (barras + anéis) na seção de métricas
- [x] Refinar responsividade e manter estética cyber roxa/feminina

## Rodada atual (multilíngue + backend de e-mail)
- [x] Criar backend Node.js (`server.js`) com endpoint `POST /api/contact`
- [x] Criar `package.json` e dependências (`express`, `nodemailer`, `dotenv`, `cors`)
- [x] Criar `.env.example` com variáveis SMTP
- [x] Atualizar `script.js` para envio via `fetch('/api/contact')`
- [x] Atualizar `index.html` para mostrar status de envio
- [x] Ajustar `styles.css` para feedback visual de envio
- [x] Instalar dependências e validar execução

## Rodada atual (deploy backend Render + integração produção)
- [ ] Preparar backend para deploy no Render
- [ ] Atualizar `script.js` para usar URL de API em produção
- [ ] Commit e push das alterações no GitHub
- [ ] Validar endpoint em produção (`/health` e `/api/contact`)

## Rodada atual (hardening de mensagens e exposição)
- [x] Ocultar detalhes técnicos de falha no frontend (`script.js`)
- [x] Ocultar detalhes técnicos de falha no backend (`server.js`)
- [x] Restringir CORS via `ALLOWED_ORIGIN` no backend (`server.js`)

## Rodada atual (correção envio formulário de contato)
- [x] Validar variáveis SMTP no backend (`server.js`)
- [x] Verificar conexão SMTP antes do envio (`server.js`)
- [x] Melhorar mensagens de erro retornadas pela API/frontend (`server.js` e `script.js`)
- [x] Atualizar `.env.example` com configuração esperada
- [ ] Testar fluxo crítico (`/health` e `POST /api/contact`)

## Rodada atual (certificados com preview visual)
- [x] Trocar lista textual por cards visuais na seção `#certificados` (`index.html`)
- [x] Exibir preview dos PDFs da pasta `Certificados/` e link de abertura
- [x] Estilizar grid responsivo dos certificados (`styles.css`)
- [x] Ajustar para layout horizontal com rolagem lateral dos certificados
- [ ] Validar renderização da seção de certificados

## Rodada atual (cyber metrics com círculos menores e animados)
- [x] Reduzir tamanho dos gráficos circulares em `#metricas` (`styles.css`)
- [x] Ajustar layout dos anéis para formato compacto e consistente (`styles.css`)
- [x] Adicionar animação suave nos gráficos circulares (`styles.css`)
- [ ] Validar visual e animação em desktop/mobile
