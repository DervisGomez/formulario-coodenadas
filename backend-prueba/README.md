# Backend de prueba tecnica en SOSAFE
## Pre-Requisitos
Para desplegar este proyecto debe tener instalado las siguientes herramientas:
```
    NodeJS
    MongoDB
    Redis
    Docker
    Docker-Compose
```
## Desplegar (Opción 1)
1.  Ubicarse en la carpeta del proyecto
```
    ../prueba-tecnica/backend-prueba
```
2.  Descargar dependencias
```
    npm install
```
3.  Arrancar (para producción)
```
    npm start
```
3.  Arrancar (para desarrollo)
```
    npm run dev
```
## Desplegar (Opción 2)
Ponerlo en funcionamiento con Docker
1.  Ubicarse en la carpeta del proyecto
```
    ../prueba-tecnica/backend-prueba
```
2. Compilar con el siguiente comando:
```
    docker-compose build
```
3.  Arrancar
```
    docker-compose up

```
## Probar funcionamiento
*  En su navegador ir a la siguiente url
```
    [http://localhost:8888/api](http://localhost:8888/api)
```
*  Debe aparecer un mensaje como el siguiente
```
    api prueba tecnica las rutas de los end point deben seguir la regla : /api/url
```
Ya la api está lista para usarse
### Autor
Ing. Dervis Gómez