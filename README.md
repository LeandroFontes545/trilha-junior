# Trilha Junior

Landing page **estática** com cursos (Go, DevOps, DevSecOps, fullstack, IA, Red Team) e trilhas de portfólio para o GitHub.

## Segurança

- Sem chaves de API, tokens ou backend próprio
- Sem formulários que enviem dados a um servidor deste projeto
- Downloads do guia são gerados no navegador (Blob)
- O site público roda em hosting na nuvem — **não** na máquina nem na rede doméstica do autor
- Ver [SECURITY.md](./SECURITY.md)

## Como rodar localmente (só para desenvolvimento)

```bash
npm install
npm run build
npm start
```

`npm start` serve a pasta estática `out/`.

## Deploy

- **Produção:** Cursor Apps (nuvem) — fora da sua rede pessoal
- **Opcional:** GitHub Pages via `.github/workflows/pages.yml` (ative Pages no repositório)

## Stack

Next.js (static export), TypeScript, Tailwind CSS, shadcn/ui primitives.
