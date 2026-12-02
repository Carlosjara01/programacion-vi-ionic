<div align="center">

# Inventario Informático

### Sistema móvil de gestión de equipos informáticos

Aplicación desarrollada con Ionic y Angular, con almacenamiento local y funcionamiento sin conexión a Internet.

![Ionic](https://img.shields.io/badge/Ionic-9.0.14-3880FF?style=flat-square&logo=ionic&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22.3.0-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-8.6.3-119EFF?style=flat-square&logo=capacitor&logoColor=white)
![Android](https://img.shields.io/badge/Android-APK-3DDC84?style=flat-square&logo=android&logoColor=white)

![Tests](https://img.shields.io/badge/Tests-21_aprobados-success)
![Storage](https://img.shields.io/badge/Storage-4.0.0-blue)
![Offline](https://img.shields.io/badge/Offline-Disponible-success)

**Universidad del Norte — Programación VI — 2026**

</div>

---

## Vista de la aplicación

<table align="center">
  <tr>
    <th>Equipos</th>
    <th>Registro</th>
    <th>Perfil</th>
  </tr>
  <tr>
    <td><img src="docs/capturas/equipos.png" width="240" alt="Listado de equipos"></td>
    <td><img src="docs/capturas/registro.png" width="240" alt="Formulario de registro"></td>
    <td><img src="docs/capturas/perfil.png" width="240" alt="Perfil del responsable"></td>
  </tr>
</table>

---

## Datos académicos

| Datos | Información |
|---|---|
| Estudiante | Carlos Jara |
| Universidad | Universidad del Norte |
| Carrera | Ingeniería Informática |
| Curso | Cuarto curso |
| Semestre | Octavo semestre |
| Asignatura | Programación VI |
| Docente | Richard Nuñez |
| Año | 2026 |
| Proyecto | Inventario Informático |

## Descripción

Inventario Informático es una aplicación móvil orientada a la consulta, organización y registro de equipos informáticos.

Permite gestionar información relacionada con computadoras, impresoras, periféricos y dispositivos de red, facilitando su identificación mediante números de serie, categorías, estados y ubicaciones.

La aplicación utiliza la plantilla Tabs de Ionic y dispone de tres pestañas principales: Equipos, Registro y Perfil.

Los datos iniciales se obtienen desde un archivo JSON mediante HttpClient y posteriormente se conservan utilizando Ionic Storage.

## Objetivos

- Facilitar la consulta y el registro de equipos informáticos.
- Organizar los equipos por categoría, estado y ubicación.
- Implementar mecanismos de búsqueda y filtrado.
- Validar los datos ingresados en los formularios.
- Conservar la información mediante almacenamiento local.
- Permitir el funcionamiento sin conexión a Internet.
- Aplicar los conocimientos adquiridos en Programación VI.

## Funcionalidades principales

### Equipos

- Listado dinámico de equipos informáticos.
- Carga inicial mediante ngOnInit.
- Búsqueda por nombre, marca, modelo y número de serie.
- Filtrado por categorías.
- Contador de equipos registrados y resultados encontrados.
- Identificación visual de los estados.
- Actualización del listado después de registrar nuevos equipos.

<table align="center">
  <tr>
    <th>Búsqueda de equipos</th>
    <th>Filtro por categorías</th>
  </tr>
  <tr>
    <td><img src="docs/capturas/buscador.png" width="260" alt="Buscador"></td>
    <td><img src="docs/capturas/filtro.png" width="260" alt="Filtro por categorías"></td>
  </tr>
</table>

### Registro

- Formulario para incorporar nuevos equipos.
- Validación de campos obligatorios.
- Selección de categorías y estados.
- Control de números de serie duplicados.
- Mensajes de confirmación y error.
- Limpieza del formulario después del registro.
- Persistencia local de los equipos registrados.

<table align="center">
  <tr>
    <th>Registro exitoso</th>
    <th>Validación de serie duplicada</th>
  </tr>
  <tr>
    <td><img src="docs/capturas/registro_exitoso.png" width="260" alt="Registro exitoso"></td>
    <td><img src="docs/capturas/serie_duplicada.png" width="260" alt="Validación de duplicados"></td>
  </tr>
</table>

### Perfil

Permite registrar y conservar los datos del responsable del inventario:

- Nombre.
- Correo electrónico.
- Departamento.
- Cargo.

La información se almacena localmente y se recupera al ingresar nuevamente a la pestaña.

El registro del perfil es un requisito para acceder a la pestaña Registro.

## Tecnologías utilizadas

| Tecnología | Versión | Utilización |
|---|---|---|
| Ionic Angular | 9.0.14 | Componentes e interfaz móvil |
| Ionic CLI | 7.2.1 | Creación y ejecución del proyecto |
| Angular | 22.3.0 | Desarrollo de la aplicación |
| Angular CLI | 22.3.0 | Compilación y herramientas |
| TypeScript | 6.0.3 | Lenguaje de programación |
| Node.js | 24.22.3 | Entorno de ejecución |
| npm | 11.19.1 | Gestión de dependencias |
| Capacitor | 8.6.3 | Integración con Android |
| Ionic Storage | 4.0.0 | Almacenamiento local |
| RxJS | 7.8.2 | Operaciones asíncronas |
| Ionicons | 8.1.1 | Iconos de navegación |
| Vitest | 5.1.2 | Pruebas unitarias |
| Java JDK | 21 | Compilación Android |
| Android SDK | API 36 | Plataforma Android |
| Gradle | 8.14.3 | Compilación del APK |

### Herramientas de desarrollo

- Visual Studio Code.
- Android Studio.
- Windows y PowerShell.
- Git y GitHub.

## Requerimientos técnicos implementados

| Requerimiento | Implementación |
|---|---|
| Plantilla Tabs | Tres pestañas personalizadas |
| JSON | Datos iniciales de equipos |
| HttpClient | Consumo del archivo JSON |
| Environments | Configuración centralizada de la ruta JSON |
| ngOnInit | Carga inicial de equipos |
| Services | Gestión de equipos y almacenamiento |
| Storage | Persistencia de equipos y perfil |
| Forms | Formularios con FormsModule y ngModel |
| Pipes | Formato de números de serie |
| Guards | Protección de la ruta Registro |
| Interceptors | Control y registro de operaciones HTTP |
| Routing | Navegación entre pestañas |
| Offline | Consulta y registro sin conexión |
| APK | Aplicación Android compilada |

## Fuente de datos

Los datos iniciales se encuentran en:

`src/assets/data/equipos.json`

El modelo utilizado para representar los equipos se encuentra en:

`src/app/models/equipo.ts`

Cada equipo contiene los siguientes atributos:

| Atributo | Tipo |
|---|---|
| id | number |
| nombre | string |
| categoria | string |
| marca | string |
| modelo | string |
| numeroSerie | string |
| estado | string |
| ubicacion | string |
| imagen | string |

### Configuración de entornos

La ruta del archivo JSON se encuentra centralizada mediante `environment.apiUrl`.

Archivos de configuración:

- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

El servicio EquipoService utiliza esta configuración para recuperar los datos iniciales.

### Flujo de los datos

```mermaid
flowchart TD
    A[Aplicación Ionic] --> B[EquipoService]
    B --> C{Existen datos almacenados?}
    C -->|Sí| D[Ionic Storage]
    C -->|No| E[HttpClient]
    E --> F[equipos.json]
    F --> G[Guardar datos en Storage]
    D --> H[Listado de equipos]
    G --> H
```

## Componentes técnicos

### EquipoService

`src/app/services/equipo.ts`

Responsable de recuperar los datos iniciales, consultar los equipos almacenados, registrar nuevos equipos y validar números de serie duplicados.

### AlmacenamientoService

`src/app/services/almacenamiento.ts`

Responsable de inicializar Ionic Storage y gestionar las operaciones de guardado y recuperación de información.

### Pipe personalizado

`src/app/pipes/formato-serie-pipe.ts`

El pipe `formatoSerie` permite presentar los números de serie en mayúsculas y eliminar espacios innecesarios.

### Guard

`src/app/guards/perfil-guard.ts`

Verifica la existencia de un perfil registrado antes de permitir el acceso a la pestaña Registro.

Si no existe un perfil, redirige al usuario a la pestaña Perfil.

Este mecanismo controla la navegación local y no constituye un sistema de autenticación.

### Interceptor

`src/app/interceptors/http-interceptor.ts`

Registra en la consola las solicitudes HTTP, las respuestas recibidas y los errores producidos durante las operaciones.

### Rutas

| Ruta | Página |
|---|---|
| `/tabs/equipos` | Listado de equipos |
| `/tabs/registro` | Registro de equipos |
| `/tabs/perfil` | Perfil del responsable |

## Estructura del proyecto

```text
MiApp/
├── android/
├── docs/
│   └── capturas/
├── src/
│   ├── app/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   ├── pipes/
│   │   ├── services/
│   │   ├── tab1/
│   │   ├── tab2/
│   │   ├── tab3/
│   │   └── tabs/
│   ├── assets/
│   │   └── data/
│   │       └── equipos.json
│   ├── environments/
│   ├── theme/
│   └── main.ts
├── angular.json
├── capacitor.config.ts
├── ionic.config.json
├── package.json
├── package-lock.json
├── README.md
└── IA.md
```

## Funcionamiento sin conexión

La aplicación utiliza Ionic Storage para conservar localmente los equipos informáticos y los datos del perfil.

Después de la carga inicial, es posible consultar, buscar, filtrar y registrar equipos sin conexión a Internet.

Se realizaron pruebas de desconexión en el navegador y pruebas en modo avión mediante el emulador Android.

<table align="center">
  <tr>
    <th>Funcionamiento en modo avión</th>
    <th>Filtro sin conexión</th>
  </tr>
  <tr>
    <td><img src="docs/capturas/funcionamiento_modo_avion.png" width="260" alt="Modo avión"></td>
    <td><img src="docs/capturas/filtro_offline.png" width="260" alt="Filtro offline"></td>
  </tr>
  <tr>
    <th>Registro sin conexión</th>
    <th>Confirmación del registro offline</th>
  </tr>
  <tr>
    <td><img src="docs/capturas/registro_offline.png" width="260" alt="Registro offline"></td>
    <td><img src="docs/capturas/registro_exitoso_offline.png" width="260" alt="Registro offline exitoso"></td>
  </tr>
</table>

La versión Android incorpora los recursos web dentro de la aplicación. Las pruebas offline del navegador se realizaron con la aplicación previamente cargada.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Carlosjara01/programacion-vi-ionic.git
cd programacion-vi-ionic
```

### 2. Instalar las dependencias

```bash
npm ci
```

### 3. Ejecutar la aplicación

```bash
ionic serve
```

La aplicación estará disponible en:

http://localhost:8100

Se requiere disponer de Ionic CLI en el entorno de desarrollo.

## Pruebas unitarias

Las pruebas unitarias fueron ejecutadas mediante Vitest.

```bash
npx ng test --watch=false
```

| Resultado registrado | Cantidad |
|---|---:|
| Archivos de pruebas ejecutados | 11 |
| Pruebas aprobadas | 21 |
| Pruebas fallidas | 0 |

## Compilación Android

### 1. Generar la compilación web

```bash
ionic build --prod
```

### 2. Sincronizar la plataforma Android

```bash
npx cap sync android
```

### 3. Abrir Android Studio

```bash
npx cap open android
```

El APK de depuración puede generarse desde Android Studio o directamente mediante Gradle.

### 4. Generar el APK mediante Gradle

Desde PowerShell:

```powershell
cd android
.\gradlew.bat assembleDebug
cd ..
```

La compilación final se realizó mediante Gradle 8.14.3 y Java JDK 21. El APK fue instalado y probado en un emulador Android API 35 mediante ADB.

### Información de la aplicación

| Característica | Información |
|---|---|
| Nombre | Inventario Informático |
| Identificador | py.com.inventario.informatico |
| SDK mínimo | API 24 |
| SDK objetivo | API 36 |
| SDK de compilación | API 36 |
| Capacitor Android | 8.6.3 |
| Tipo de compilación | Debug |

### Ubicación del APK

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## Descarga del APK

La versión final de Inventario Informático se encuentra disponible en GitHub Releases.

| Información | Detalle |
|---|---|
| Versión | v1.0.1 |
| Plataforma | Android |
| Archivo | app-debug.apk |
| Tamaño | 4,27 MB |
| Compilación | Debug |
| Versión mínima de Android | Android 7.0 (API 24) |

[![Descargar APK](https://img.shields.io/badge/Descargar_APK-v1.0.1-3DDC84?style=flat-square&logo=android&logoColor=white)](https://github.com/Carlosjara01/programacion-vi-ionic/releases/latest/download/app-debug.apk)

[Consultar versiones publicadas](https://github.com/Carlosjara01/programacion-vi-ionic/releases)

### Instalación en Android

1. Descargar el archivo APK.
2. Abrir el archivo desde el dispositivo Android.
3. Autorizar la instalación desde la fuente correspondiente, si el sistema lo solicita.
4. Instalar y ejecutar Inventario Informático.

El APK corresponde a una compilación de depuración destinada a pruebas y fines académicos.

## Control de versiones

Se utilizó Git y GitHub para registrar los avances del proyecto durante las distintas etapas de desarrollo.

Los commits fueron organizados utilizando convenciones como:

| Convención | Finalidad |
|---|---|
| feat | Incorporación de funcionalidades |
| refactor | Reorganización del código |
| docs | Actualización de documentación |

### Versiones publicadas

| Versión | Descripción |
|---|---|
| v1.0.0 | Primera versión funcional de la aplicación |
| v1.0.1 | Versión final con ajustes de configuración y carga inicial |

[Consultar historial de commits](https://github.com/Carlosjara01/programacion-vi-ionic/commits/main/)

## Auditoría de dependencias

Durante la ejecución de `npm audit` se identificó una vulnerabilidad de severidad alta en la dependencia indirecta de desarrollo `tar`.

La simulación de corrección automática no resolvió la vulnerabilidad. Se conservaron las versiones utilizadas durante la compilación, quedando pendiente su resolución.

## Declaración de uso de IA

Durante el desarrollo se utilizó ChatGPT como herramienta de consulta y asistencia técnica, incluyendo explicaciones, propuestas de código y orientación para resolver errores.

El alcance de la asistencia recibida y las actividades realizadas por el estudiante se encuentran detallados en el siguiente documento:

[Declaración de uso de inteligencia artificial](IA.md)

## Conclusión

El proyecto permitió aplicar los conocimientos adquiridos en Programación VI mediante el desarrollo de una aplicación móvil con Ionic y Angular.

Se implementaron servicios, formularios, almacenamiento local, rutas, pipes, guards e interceptors, además de la integración con Android mediante Capacitor.

La aplicación fue sometida a pruebas unitarias y funcionales, incluyendo pruebas de funcionamiento sin conexión a Internet.

---

<div align="center">

**Inventario Informático**

Carlos Jara

Ingeniería Informática — Universidad del Norte

Programación VI — 2026

</div>