---
title: 'Roda de Samba 2027 Visual'
type: 'feature'
ticket: ''
created: '2026-12-08'
status: 'built'
route: 'oneshot'
route_source: 'auto'
review: 'quick'
review_source: 'auto'
lenses_ran: ['quick']
review_loop_iteration: 0
context: []
baseline_revision: '91342db4daefe3d3515af47366953368a2318a15'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** O visual ainda usa cores néon rosa e azul associadas à direção disco anterior, que já não corresponde à festa de 2027. O utilizador quer uma atmosfera de roda de samba e forneceu a faixa completa `Amiga da Minha Mulher.mp3` como música.

**Approach:** Atualizar a apresentação para uma festa de samba de verão com cores quentes, verdes e douradas, luzes decorativas subtis e uma indicação explícita de roda de samba. Copiar a faixa completa para os assets do site e sincronizar as fotos a cada quatro batidas usando o tempo da faixa; preservar countdown e galeria aleatória. Não publicar esta nova versão ainda.

</frozen-after-approval>

## Implementation Notes

Oneshot: a mudança é localizada. O tema final de `style.css` controla a paleta, overlay, tipografia, cartões do countdown, luzes decorativas e botão de música; `index.html` contém o subtítulo e a fonte de áudio; `script.js` contém a lista aleatória e sincronização da galeria. Copiei a faixa completa fornecida (248,14 segundos) para `fotos/amiga-da-minha-mulher.mp3`. Sincronizei uma troca a cada quatro batidas, com o compasso estimado em 104 BPM para esta versão de Seu Jorge, e reancorei quando a faixa repetir. Mantive a galeria aleatória, o countdown e os controlos de áudio. Não enviar alterações ao GitHub durante esta etapa. A configuração BMad local foi criada com autorização do utilizador e mantida.

## Review Triage Log

- False — A revisão chamou os ficheiros `_bmad/` de adições não pedidas. O utilizador autorizou a configuração do BMad e confirmou que o diretório fosse mantido; os ficheiros são resultado esperado dessa configuração e não alteram a experiência do site.

