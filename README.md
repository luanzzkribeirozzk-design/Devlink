# DEV WILL

Site com botão de download + painel do dono, feito em React (Vite) + Firebase.

- `/` → site público, mostra o título e o botão de download.
- `/login` → login do dono.
- `/admin` → painel do dono (protegido por login). Edita: nome principal, nome do botão e o arquivo/link de download.

## 1. Sobre segurança (leia antes de publicar)

Todo código de front-end (HTML/CSS/JS) que roda no navegador **pode sempre ser
inspecionado** por quem acessar o site (aba "Ver código-fonte" / DevTools).
Isso vale pra qualquer site do mundo, não é falha de configuração — é assim
que a web funciona. Não existe forma de "esconder" esse código 100%.

O que de fato protege você:

1. **Regras do Firestore/Storage** (`firestore.rules` e `storage.rules`): só
   a sua conta (pelo UID) consegue escrever no banco/subir arquivo. Qualquer
   outra pessoa só consegue ler — mesmo vendo o código do site, ela não
   consegue mudar o link nem apagar nada.
2. **Login fechado**: não existe tela de cadastro público. Só existe a conta
   que você criar manualmente no Firebase Console. Ninguém "vira admin"
   olhando o código.
3. **`.env` fora do Git**: o `.gitignore` já impede que `.env` local vá pro
   repositório.

O `apiKey` do Firebase que você me mandou **não é secreto** — ele identifica
o projeto, não dá permissão de nada sozinho. Quem te protege são as regras
acima. Ainda assim, deixei tudo em variável de ambiente em vez de hardcoded,
por organização.

## 2. Configurar o Firebase

No [Firebase Console](https://console.firebase.google.com), no projeto
`atualizarlink`:

1. **Authentication** → Sign-in method → ative **E-mail/senha**.
2. **Authentication** → Users → **Add user** → crie o seu login (e-mail +
   senha) que você vai usar em `/login`. Copie o **UID** desse usuário.
3. **Firestore Database** → crie o banco (modo produção).
4. Publique as regras: Firestore Database → Regras → cole o conteúdo de
   `firestore.rules` → Publicar.

> Este projeto não usa o Firebase Storage (ele exige plano pago Blaze). O
> APK fica hospedado em outro serviço (Mediafire, Google Drive, GitHub
> Releases etc.) e você só cola o link no painel. O arquivo `storage.rules`
> ficou no projeto só de referência, caso decida ativar o Storage no futuro
> — não precisa publicá-lo.

## 3. Rodar localmente

```bash
npm install
cp .env.example .env
npm run dev
```

O `.env.example` já vem preenchido com os dados que você me passou — é só
copiar para `.env`.

## 4. Subir pro GitHub

```bash
git init
git add .
git commit -m "primeira versão"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

Como o `.gitignore` já exclui `.env`, suas chaves não vão parar num repositório
público — mas se o repositório for público de qualquer forma, prefira deixar
como **privado** no GitHub, já que quem tiver o link do repo poderia ver o
`.env.example` com os valores reais (edite-o antes de subir se preferir).

## 5. Deploy na Vercel

1. Importe o repositório na Vercel.
2. Framework preset: **Vite**.
3. Em **Environment Variables**, adicione as 6 variáveis do `.env.example`
   (com os valores reais).
4. Deploy.

Depois disso: `seusite.vercel.app/` é o site público, e
`seusite.vercel.app/admin` é o painel — sem precisar de dois projetos
separados.

## 6. Como o download funciona

No painel você cola o **link externo** do APK (ex: Mediafire, Google Drive,
GitHub Releases). O botão tenta forçar o download direto, mas isso só
funciona de verdade se o servidor de destino permitir. Muitos serviços de
hospedagem de arquivo (Mediafire incluso, no link normal de página) não
permitem forçar o download — nesse caso o clique pode abrir a página de
origem em vez de baixar direto. Se isso acontecer, use o link de
download direto do arquivo (não o link da página) — cada serviço tem um
jeito diferente de gerar esse link direto.
  "Subir APK".
