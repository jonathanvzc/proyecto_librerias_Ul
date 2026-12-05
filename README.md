# Ada school

<img src="https://media.ada-school.org/5fcd3ac12b22eab4d301d819/5fcd49a07ffe7b324996b784/ada-logo-cfdb7c7b-1791-408f-b5b4-240b22bd1653.png?version=2"  />


## Resultados de las pruebas y puntos por revisar

**ERROR:**  El error se presenta al ejecutar el comando:  npm run ada-test
**Proyecto:** Proyecto evaluador — Uso de librerías UI  
**Rama:** `proyect-evaluator`

Implementé la solución con Chakra UI y subí los cambios en un commit. Conservé el archivo `src/__ada_test/App.test.jsx` tal como se descargó.

### Cómo ejecutar las pruebas

Desde la raíz del proyecto, en PowerShell:

```powershell
npm run ada-test
```

En mi última ejecución pasaron **3 de 7 pruebas**. Las aprobadas fueron la integración del proveedor de Chakra UI, el cambio entre modo claro y oscuro y el uso de componentes de Chakra UI en `CardNew`.

### Pruebas que fallan

| Prueba | Resultado observado |
|---|---|
| `NavBar includes chakra components` | El enlace **Noticias** lleva a `/news`. La prueba se detiene cuando busca el contenedor con la clase CSS `css-234rwm`. |
| `Home component uses chakra components` | La prueba encuentra el logo y el texto **Ada News**. Luego busca un contenedor con la clase CSS `css-bhm525`, obtiene `null` y falla al intentar leer sus elementos hijos. |
| `NewsList component uses chakra components` | La prueba espera 30 llamadas a `CardNew` y registra 15. La siguiente comprobación también exige 30 elementos dentro de la cuadrícula, pero la ejecución se detiene en el conteo de llamadas. |
| `Application retains its functionality` | Al entrar a **Noticias** y marcar **Tecnología**, la prueba espera 36 llamadas acumuladas a `CardNew` y registra 18. El conteo incluye la carga inicial y el renderizado después de aplicar el filtro. |

### Diferencias que encontré al comparar el enunciado y las pruebas

- **Menú y enlace About.** El inciso 11 indica estilizar `NavBar` con `Box`, `Flex` e `Img` y muestra los enlaces **Inicio**, **Noticias** y **About** en el `Flex` interno. Por eso incluí **About** en `NavBar.jsx`. La comparación del HTML en la prueba espera únicamente **Inicio**, **Noticias** y el botón de modo claro y oscuro dentro del contenedor.

- **Clases de NavBar y Home.** Las pruebas buscan dos clases CSS generadas por Chakra UI. Mi implementación usa componentes de Chakra, pero los contenedores no tienen las clases exactas que buscan los selectores.

- **Cantidad de noticias.** En `NewsList.jsx` usé `SimpleGrid`, según el enunciado, y `map()` para mostrar una tarjeta por cada noticia de `state.newsList`. El archivo `src/data/data.js` de mi copia contiene 15 noticias iniciales. La prueba espera 30 tarjetas en la cuadrícula.

### Consultas para la revisión

1. ¿validar el arcivho  `src/data/data.js` si este debe de contener 30 noticias en lugar de 15?
2. Para `NavBar`, ¿debo mantener **About** dentro del mismo `Flex`, como aparece en el inciso 11, o debe ir en otra ubicación?
3. ¿Hay propiedades de Chakra UI o una estructura de referencia para `NavBar` y `Home` que deba replicar para que coincidan con las pruebas?

Código del proyecto en la rama `proyect-evaluator`
