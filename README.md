# 🇫🇷 Charlotte — Curso de Francês Conversacional (videochamada com IA)

A Charlotte é uma professora francesa que aparece na tela como se fosse uma
videochamada real: ela fala, você responde de voz, ela corrige e tudo tem
legenda em **francês + português**. Dá pra espelhar na TV via Chromecast e
usar o **celular como microfone**.

## O que já funciona de cara (sem chave nenhuma)
- Tela de videochamada realista (Charlotte + ondas de áudio + "AO VIVO").
- 5 lições completas (saudações, café, direções, hobbies, restaurante) com
  diálogo, tradução, correção e avanço automático quando você acerta.
- Reconhecimento de voz em francês (Web Speech API) — fale ou digite.
- Legenda FR + PT, e opção de a Charlotte falar também a tradução.
- Espelhamento na TV pelo Chromecast (modo "Transmitir aba").
- Celular como microfone (modo Tela + Microfone, sala em tempo real).

## Como rodar
```bash
cd charlotte-course
node server.js
# abra http://localhost:3000
```
> Precisa do Node.js 18+. Não tem nenhuma dependência externa.

## Instalar no celular e espelhar na TV

### Opção A — tudo no celular (mais simples, Android)
1. No **Chrome do celular**, abra o mesmo link de preview do app.
2. Toque nos 3 pontinhos ⋮ → **“Adicionar à tela inicial”** (ou use o botão 📲 em ⚙️). O app vira um ícone.
3. Abra o app e deixe o modo em **Sozinho** (padrão); permita o microfone.
4. No Android, abra a Central de Notificações rápida → **Transmitir / Cast** →
   escolha seu **Chromecast** → **“Transmitir tela”**. A videochamada da
   Charlotte aparece na TV e o microfone do celular funciona nativamente.
   > iPhone não espelha tela no Chromecast nativamente — use a Opção B.

### Opção B — PC espelha na TV, celular é o microfone (funciona em qualquer celular)
1. No **PC**, abra o app → ⚙️ → **“Tela / TV”**. Anote o **código da sala** que aparece.
2. No PC ainda, clique em **📺 TV** → **Tela cheia**, e no Chrome: 3 pontinhos ⋮ →
   **Transmitir** → escolha o Chromecast → **“Transmitir aba”**. A Charlotte vai pra TV.
3. No **celular**, abra o app → ⚙️ → **“Microfone no celular”** → cole o código da sala.
4. Fale no celular; a Charlotte (na TV) responde na hora.

## Espelhar na TV (Chromecast)
1. No app, clique em **📺 TV** e depois em **Tela cheia**.
2. No Chrome do PC, clique nos 3 pontinhos ⋮ → **Transmitir** → escolha o
   Chromecast → **"Transmitir aba"**.
3. Volte para a aba. A Charlotte aparece na TV como uma chamada de vídeo.

## Usar o celular como microfone
1. No PC (que vai espelhar), abra ⚙️ → "Tela / TV". Anote o **código da sala**.
2. No celular, abra o mesmo endereço, ⚙️ → "Microfone no celular", cole o código.
3. Fale no celular; a Charlotte (na TV) reage na hora.

## Bate-papo livre com IA (opcional)
Para conversar sobre qualquer assunto e receber correções gramaticais reais:
- Cole sua chave em ⚙️ → "Chave de IA" (OpenAI `sk-...` ou Anthropic `sk-ant-...`), **ou**
- Rode o servidor com a env:
  ```bash
  OPENAI_API_KEY=sk-... node server.js
  # ou: ANTHROPIC_API_KEY=sk-ant-... node server.js
  ```
O servidor (`/api/chat`) faz proxy para a IA — a chave nunca vai pro navegador.

## Deixar a Charlotte ainda mais realista (opcional, pago)
A foto atual é gerada por IA com animação sutil. Para **ela falar de verdade
com a boca sincronizada**, troque a imagem/video por um serviço tipo
D-ID ou HeyGen e aponte o `<img>` do `index.html` para o vídeo deles. O resto
(legendas, correção, Chromecast, microfone do celular) continua igual.

## Ampliar o curso
Edite `js/course.js` — cada lição é um objeto com `intro` e `steps`.
Cada passo tem: o que a Charlotte fala (`fr`/`pt`), a tarefa do aluno,
as respostas aceitas (`expect`), a correção e as reações (ok / quase / errado).
