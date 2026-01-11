# Simon Fullstack

Site pessoal construido com Next.js (App Router), TypeScript e Tailwind CSS.

Objetivo:
- Publicar conteúdos sobre rotina como programador
- Registrar conquistas profissionais
- Publicar artigos (blog)
- Futuramente: cursos, eBooks, ferramentas
- Página "Sobre mim"

Stack obrigatória:
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Componentização limpa
- SEO básico

Estrutura:
- /app
- /components
- /lib (posts mockados)
- /public/images

Como rodar localmente:
1. Instale dependências
   ```bash
   npm install
   ```
2. Rode em dev:
   ```bash
   npm run dev
   ```
3. Acesse: http://localhost:3000

Deploy na Vercel:
1. Crie um repositório no GitHub com este código.
2. No Vercel, clique em "Import Project" e conecte ao repositório.
3. Vercel detecta Next.js e faz deploy automático.
   - Build command: `npm run build`
   - Output directory: (não precisa, Next cuida disso)

Futuras evoluções (não implementadas aqui):
- CMS (Sanity / Contentlayer)
- Markdown para posts
- Dark mode
- Autenticação e área administrativa
- Banco de dados

Licença: MIT