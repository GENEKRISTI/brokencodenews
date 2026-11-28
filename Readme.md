
# 🌸 BROKENCODE — Portal Web de Noticias

## Proyecto de Desarrollo Web

> **Nombre del proyecto:** BROKENCODE\
> **Autora:** Genesis Caba\
> **Maestro**: Juancito Peña Vizcaino
>
>  **Asignatura**: Inteligencia artificial
> **Matrícula:** 24-SISN-8-014\
> **Versión:** 1.0.0\
> **Tipo de proyecto:** Portal web de noticias\
> **Tecnologías principales:** HTML, CSS, JavaScript, Node.js y Express\
> **API de noticias:** GNews API\
> **Puerto local:** 3000

---

## 📑 ÍNDICE GENERAL

1. Descripción del proyecto
2. Objetivos
3. Tecnologías utilizadas
4. Arquitectura y estructura del proyecto
5. Requisitos e instalación
6. Configuración de variables de entorno
7. Funcionalidades principales
8. Documentación de los endpoints
9. Ejecución local
10. Publicación en GitHub
11. Despliegue en Vercel
12. Conclusión
13. Datos de la autora

---

## 🌸 1. DESCRIPCIÓN DEL PROYECTO

**BROKENCODE** es un portal web de noticias diseñado para ofrecer a los usuarios información actualizada sobre diferentes temas de interés.

La plataforma permite consultar noticias de distintas categorías, visualizar imágenes, leer descripciones y acceder a las publicaciones originales de sus respectivas fuentes.

El proyecto utiliza una interfaz moderna con una identidad visual basada en tonos rosados, tarjetas informativas y una distribución adaptable a diferentes dispositivos.

Su funcionamiento se apoya en una API externa de noticias y un servidor desarrollado con Node.js y Express.

## 🎯 2. OBJETIVOS

### Objetivo general

Desarrollar un portal web que permita consultar noticias actuales mediante una interfaz intuitiva, organizada y accesible.

### Objetivos específicos

- Mostrar noticias obtenidas mediante una API externa.
- Organizar la información por categorías.
- Presentar títulos, descripciones, imágenes y fuentes.
- Incorporar lectura de noticias mediante voz.
- Permitir pausar, continuar y detener la reproducción.
- Implementar un modo claro y oscuro.
- Desarrollar una interfaz adaptable a diferentes tamaños de pantalla.
- Facilitar el acceso a las publicaciones originales.

## 💻 3. TECNOLOGÍAS UTILIZADAS

| Tecnología   | Función                                             |
| ------------ | --------------------------------------------------- |
| HTML5        | Estructura de la página web.                        |
| CSS3         | Diseño visual y adaptación a dispositivos.          |
| JavaScript   | Interactividad y funcionamiento del portal.         |
| Node.js      | Entorno de ejecución del servidor.                  |
| Express.js   | Administración de rutas y solicitudes.              |
| GNews API    | Obtención de noticias.                              |
| dotenv       | Administración de variables de entorno.             |
| Git y GitHub | Control de versiones y almacenamiento del proyecto. |
| Vercel       | Plataforma utilizada para el despliegue web.        |

## 🏗️ 4. ARQUITECTURA Y ESTRUCTURA DEL PROYECTO

El proyecto está organizado en una estructura que separa el servidor, los servicios de API y los archivos de la interfaz.

```
BROKENCODE_1.0/
│
├── api/
│   ├── news.js
│   └── article-full.js
│
├── public/
│   ├── index.html
│   │
│   ├── assets/
│   │
│   ├── css/
│   │   └── styles.css
│   │
│   └── js/
│       ├── app.js
│       ├── cacheManager.js
│       └── mockData.js
│
├── .env
├── .env.example
├── .gitignore
├── INICIAR_BROKENCODE.bat
├── package.json
├── package-lock.json
├── Readme.md
├── server.js
└── vercel.json
```

### Descripción de los archivos principales

- **index.html:** contiene la estructura principal del portal.
- **styles.css:** administra los colores, tamaños, tarjetas y diseño adaptable.
- **app.js:** controla la carga de noticias, categorías, modo visual y lectura por voz.
- **cacheManager.js:** administra la consulta y recuperación de noticias almacenadas temporalmente.
- **mockData.js:** contiene noticias de ejemplo para utilizar como alternativa cuando no se pueden obtener noticias de la API.
- **server.js:** configura el servidor Express y las rutas principales.
- **api/news.js:** contiene la función de API destinada al despliegue.
- **api/article-full.js:** contiene la estructura inicial para gestionar solicitudes de artículos completos.
- **.env:** almacena la clave privada de acceso a GNews.

## 🔧 5. REQUISITOS E INSTALACIÓN

Para ejecutar el proyecto se necesitan las siguientes herramientas:

| Herramienta        | Propósito                         |
| ------------------ | --------------------------------- |
| Node.js            | Ejecutar el servidor.             |
| npm                | Instalar las dependencias.        |
| Visual Studio Code | Editar los archivos del proyecto. |
| Navegador web      | Visualizar y probar el portal.    |
| Git                | Administrar el repositorio.       |

### Enlaces oficiales

- Node.js: [https://nodejs.org/](https://nodejs.org/)
- Visual Studio Code: [https://code.visualstudio.com/](https://code.visualstudio.com/)
- Git: [https://git-scm.com/](https://git-scm.com/)
- GitHub: [https://github.com/](https://github.com/)
- Vercel: [https://vercel.com/](https://vercel.com/)
- GNews: [https://gnews.io/](https://gnews.io/)

## 🔐 6. CONFIGURACIÓN DE VARIABLES DE ENTORNO

BROKENCODE utiliza una clave de acceso para consultar la API de GNews.

En el archivo `.env` se configura la siguiente variable:

```
GNEWS_API_KEY=tu_clave_de_gnews
```

**Importante:** La clave real debe mantenerse privada. No debe publicarse en GitHub ni compartirse dentro del código público.

Para el despliegue en Vercel, la variable debe agregarse desde la configuración del proyecto, en la sección Environment Variables.

## ✨ 7. FUNCIONALIDADES PRINCIPALES

### 📰 Noticias actualizadas

El portal obtiene noticias mediante GNews y las presenta en tarjetas informativas con títulos, descripciones, imágenes y fuentes.

### 📂 Categorías

Permite organizar las noticias por diferentes temas:

- General.
- Tecnología.
- Negocios.
- Ciencia.
- Salud.
- Deportes.

### 🎙️ Lectura por voz

Incluye controles de lectura mediante la tecnología de síntesis de voz del navegador:

- Escuchar: inicia la lectura.
- Pausar: suspende temporalmente la reproducción.
- Continuar: reanuda la lectura pausada.
- Detener: cancela la reproducción.

### 🌙 Modo claro y oscuro

Permite cambiar entre dos apariencias visuales para facilitar la lectura.

La preferencia seleccionada se guarda en el almacenamiento local del navegador.

### 📖 Vista de lectura

Permite abrir una noticia dentro del propio portal para consultar la información disponible, incluyendo su título, fuente, imagen y contenido recibido de la API.

Cuando el contenido está limitado, se proporciona un enlace para consultar la publicación original.

### 📱 Diseño adaptable

La interfaz está diseñada para ajustarse a diferentes tamaños de pantalla, incluyendo computadoras, tabletas y teléfonos móviles.

### ⚡ Noticias de ejemplo

Cuando no es posible consultar la API, el portal dispone de datos de ejemplo para mantener visible la estructura de la página.

## 📡 8. DOCUMENTACIÓN DE LOS ENDPOINTS

### 1. GET `/api/health`

Permite comprobar el estado de funcionamiento del servidor.

Respuesta de ejemplo:

```
{
  "status": "ok",
  "message": "BROKENCODE está funcionando."
}
```

### 2. GET `/api/news`

Obtiene noticias desde GNews.

**Parámetro disponible:**

- `category`: permite seleccionar la categoría de noticias.

Ejemplo:

```
http://localhost:3000/api/news?category=technology
```

La respuesta contiene una lista de noticias con información como título, descripción, contenido disponible, enlace, imagen, fecha de publicación y fuente.

### 3. GET `/api/article-full`

El proyecto incluye un archivo inicial para esta ruta. La extracción de artículos completos todavía no está implementada y el archivo actual responde con un estado HTTP 501.

## 🚀 9. EJECUCIÓN LOCAL

Para iniciar BROKENCODE desde una computadora Windows:

### Paso 1. Abrir la carpeta del proyecto

Entrar en la carpeta `BROKENCODE_1.0`, donde se encuentra el archivo `package.json`.

### Paso 2. Abrir la terminal

Desde Visual Studio Code o PowerShell, ubicarse en la carpeta del proyecto.

### Paso 3. Instalar dependencias

```
npm install
```

### Paso 4. Iniciar el servidor

```
npm start
```

### Paso 5. Abrir el portal

En el navegador, ingresar a:

```
http://localhost:3000
```

El servidor debe permanecer ejecutándose mientras se utiliza la versión local.

## ☁️ 10. PUBLICACIÓN EN GITHUB

GitHub permite almacenar el código fuente y mantener un historial de los cambios realizados.

Comandos básicos para publicar el proyecto:

```
git init
git add .
git commit -m "Primera versión de BROKENCODE"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

**Importante:** Antes de publicar, verificar que `.env` esté excluido mediante `.gitignore`.

## 🌐 11. DESPLIEGUE EN VERCEL

Vercel permite publicar el proyecto para que pueda consultarse mediante Internet.

Procedimiento general:

1. Ingresar a [https://vercel.com/](https://vercel.com/).
2. Acceder con la cuenta de GitHub.
3. Seleccionar la opción para agregar un proyecto.
4. Importar el repositorio de BROKENCODE.
5. Revisar la configuración de despliegue.
6. Agregar la variable `GNEWS_API_KEY` en Environment Variables.
7. Ejecutar el despliegue.
8. Comprobar que la página y las rutas de API funcionen correctamente.

## 📝 12. CONCLUSIÓN

El desarrollo de BROKENCODE permitió aplicar conocimientos de desarrollo web mediante la integración de tecnologías como HTML, CSS, JavaScript, Node.js y Express.

También permitió trabajar con una API externa para obtener información actualizada, organizar noticias por categorías y desarrollar herramientas de interacción como la lectura por voz y el cambio de apariencia visual.

Este proyecto representa una aplicación práctica de los conocimientos adquiridos durante el proceso de aprendizaje y constituye una base para futuras mejoras y ampliaciones.

---

## 👩‍💻 13. DATOS DE LA AUTORA

**Nombre:** Genesis Caba

**Matrícula:** 24-SISN-8-014

**Proyecto:** BROKENCODE — Portal Web de Noticias

**Versión:** 1.0.0

*Desarrollado como proyecto académico.*

