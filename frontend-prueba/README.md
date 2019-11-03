# Frontend de prueba tecnica en SOFASE
## Desplegar
Este proyecto esta desarrollado en ReactJS, para ponerlo en funcionamiento de seguir los siguientes pasos:
1.  Ubicarse en la carpeta del proyecto
```
    cd /prueba-tecnica/frontend-prueba
```
2.  Descargar dependencias
```
    npm install
```
3.  Arrancar
```node
    npm start
```
## Probar funcionamiento
Es importante que ya el proyecto del backend también este en funcionamiento
*  En su navegador ir a la siguiente url
```
    [http://localhost:3000/]
```
Se abrirá un mapa donde se cargarán los eventos que usted vaya agregando, si este mapa aparece ya esta funcionando correctamente el proyecto
## Agregar un evento
*  En la parte superior derecha hacer click en el boton "New"
*  Se abrirá una vista con un formulario el cual le pedirá longitud, latitud y descripción del evento. Llene dichos datos y presione el boton "Guardar"
*  Luego que el evento se guardado la web se redirigirá a la pagina principal donde esta el mapa con los eventos
*  La aplicación automáticamente mostrará el nuevo evento a otros usuarios conectados a las web y que sea de su interés

## Suscribirse a una palabra para filtrar los eventos
*  Escribir la palabra en el "input search" y luego presionar "Enter"
*  Los eventos del mapa se filtrarán por esa palabra y en la parte superior izquierda se irá listando dichas palabras claves
*  se puede suscribir a varias palabras

## Eliminar Palabra clave
*  Hay dos opciones hacer click sobre la palabra que desea eliminar en la lista de palabras claves o presionar el botón limpiar debajo del listado
*  En ambos caso se cargará nuevamente el listado de los eventos en el mapa

### Autor
Ing. Dervis Gómez