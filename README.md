# Prueba Tecnica en SOSAFE
## Requerimientos
1. Desarrollar un formulario para ingresar eventos cuyos inputs son
    - Coordenadas
    - Descripción
2. Desarrollar una app con un mapa donde se muestran los eventos ingresados en tiempo real, esta app debe tener las siguientes características:
    - Se debe poder suscribir/persistir "keywords" para filtrar los eventos a mostrar en el mapa
    - Solo los eventos filtrados deben llegar al mapa
    - Los eventos deben ser escuchados desde un websocket
3. Desarrollar API con endpoints POST/GET para los eventos anteriormente mencionados
4. Desarrollar servicio para filtrar los eventos a ser visualizados en el mapa por las keywords

# Solución
Para dar cumplimiento a los requerimientos planteados se desarrollo dos proyectos, ambos se encuentran en este repositorio, estos corresponden al **Backend** Y **Frontend** de la aplicación, identificados por las siguientes:
```bash
    ./backend-prueba
    ./frontend-prueba
```
Dentro de cada proyecto se encuentra las indicaciones de como ponerlo en funcionamiento
### Autor
Ing. Dervis Gómez