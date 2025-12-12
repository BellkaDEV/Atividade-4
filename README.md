# GeoTech – Calculadora de Áreas (React + Express)

## Descrição
- Frontend em `React (Vite)` para escolher uma forma geométrica e informar medidas.
- Backend em `Express` que recebe os dados, calcula a área e retorna `JSON`.

## Estrutura
- `frontend/`: aplicação React criada com Vite.
- `backend/`: API Node.js + Express.

## Como rodar

### Backend (Express)
1. Abra um terminal na pasta `backend/`.
2. Instale dependências: `npm install`.
3. Ambiente de desenvolvimento: `npm run dev`.
4. O servidor iniciará em `http://localhost:3000`.

### Frontend (React + Vite)
1. Abra outro terminal na pasta `frontend/`.
2. Instale dependências: `npm install`.
3. Execute: `npm run dev`.
4. Acesse `http://localhost:5173` no navegador.

## Uso
1. Selecione a forma: `Círculo`, `Retângulo` ou `Triângulo`.
2. Informe as medidas correspondentes.
3. Clique em `Calcular Área`.
4. O frontend envia `POST /area` para o backend. Exemplo de resposta:
   ```json
   { "forma": "retangulo", "area": 32.5 }
   ```

## Validações
- Todos os campos obrigatórios são verificados no frontend e no backend.
- Se não selecionar uma forma, o frontend mostra mensagem.
- Se faltar algum atributo, o backend retorna `400` com `{ erro: "..." }`.

## Observações
- Não foram adicionados comentários no código por requisito do ambiente.
- Preencha os nomes da dupla abaixo antes de publicar.

## Nomes da dupla
- [preencher aqui]
- [preencher aqui]
