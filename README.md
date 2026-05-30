# API RESTful de Películas con JWT

## Instalación

```
npm install
npm run dev
```

## Endpoints

### Login (obtener token)
POST /auth/login
Body: { "username": "admin", "password": "1234" }

### Películas (requieren x-api-key y Authorization header)
GET    /peliculas
GET    /peliculas/:id
POST   /peliculas
PUT    /peliculas/:id
DELETE /peliculas/:id

## Headers requeridos

```
x-api-key: mi-api-key-secreta-123
Authorization: Bearer {token_jwt}
```
