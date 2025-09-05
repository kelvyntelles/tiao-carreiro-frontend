# Frontend - React + Vite

Frontend feito em **React + Vite**, usando **CSS Modules**, **React Router DOM**, **Phosphor React** para ícones e hooks modernos. Conecta-se ao backend Laravel.

---

## Estrutura
```
src/
  main.jsx
  App.jsx
  router/        # rotas (React Router)
  pages/         # páginas (Home, Login, Registro, Vídeos, Perfil...)
  components/    # componentes (Botões, Cards, Navbar...)
  hooks/         # hooks customizados
  styles/        # CSS Modules
vite.config.js
package.json
```

---

## Requisitos
- Node.js (versão LTS)
- npm ou yarn

---

## Como rodar
1. Clone o repositório  
   ```sh
   git clone <URL_DO_REPOSITORIO_FRONTEND>
   ```
2. Instale as dependências  
   ```sh
   npm install
   # ou
   yarn install
   ```
3. Rode em modo dev  
   ```sh
   npm run dev
   # ou
   yarn dev
   ```
4. Acesse: [http://localhost:5173](http://localhost:5173)

---

## Build
```sh
npm run build
```
- Saída em `dist/`

---

## Backend
Este frontend consome a API do backend:  
👉 [Backend Repository] https://github.com/kelvyntelles/tiao-carreiro-backend

### Rotas principais
**Auth**
- `POST /register`
- `POST /login`
- `POST /logout` (auth)

**Usuário logado (Sanctum)**
- `GET /videos/validados`
- `GET /videos/pendente-validacao`
- `POST /videos`
- `PUT /videos/{id}`
- `DELETE /videos/{id}`

**Usuário final**
- `GET /videos`
- `GET /videos/top`
- `POST /videos/sugerir`
