# Bonitos y Gorditos Shop - Frontend

Este es el repositorio del frontend para la aplicación de ecommerce **Bonitos y Gorditos Shop**, desarrollada con Angular.

## 1. Requisitos Mínimos

Para instalar y ejecutar esta aplicación en tu entorno local, asegúrate de tener instalados los siguientes componentes:

*   **Node.js**: Versión 20.x o superior.
*   **npm**: Gestor de paquetes incluido con Node.js (versión 10.x recomendada).
*   **Angular CLI**: Versión 19.x o 21.x (el proyecto usa una versión de pre-lanzamiento de Angular 21). Puedes instalarlo globalmente con:
    ```bash
    npm install -g @angular/cli
    ```
*   **Git**: Para clonar el repositorio.

## 2. Paso a Paso: Ejecución en Local

Sigue estos pasos para poner en marcha la aplicación:

1.  **Clonar el repositorio**:
    ```bash
    git clone [<url-del-repositorio>](https://github.com/usapanda/BonitosYGorditosFront.git)
    cd BonitosYgorditosShop
    ```
2.  **Instalar dependencias**:
    Ejecuta el siguiente comando para descargar todos los paquetes necesarios definidos en el `package.json`:
    ```bash
    npm install
    ```
3.  **Ejecutar el servidor de desarrollo**:
    Inicia la aplicación localmente con el comando:
    ```bash
    npm start
    ```
    O alternativamente:
    ```bash
    ng serve
    ```
4.  **Acceder a la aplicación**:
    Abre tu navegador y dirígete a `http://localhost:4200`.

## 3. ¿Qué hace la aplicación?

**Bonitos y Gorditos Shop** es una plataforma de comercio electrónico diseñada para la gestión y venta de productos. Permite a los usuarios navegar por un catálogo de artículos, ver detalles específicos de cada producto, gestionar un carrito de compras y realizar pedidos. Además, cuenta con un panel administrativo para controlar el inventario y registrar ventas de forma directa.

## 4. Explicación Técnica de Componentes Principales

A continuación, se describen los componentes clave que estructuran la lógica y la interfaz de la aplicación:

### AdminComponent
**Ubicación:** `src/app/features/admin/`

*   **Lógica (`admin.component.ts`):** Utiliza **Angular Signals** para manejar el estado reactivo de la lista de productos y los resúmenes de ventas. Implementa formularios reactivos (`ReactiveFormsModule`) para el registro de ventas y validaciones personalizadas. Se comunica con el `ApiService` para ejecutar operaciones CRUD y llamadas a procedimientos almacenados del backend.
*   **Interfaz (`admin.component.html`):** Presenta un panel de control con tablas dinámicas para el inventario, filtros por rango de fecha para el resumen de ventas y un formulario modal para registrar transacciones de salida.

### LandingComponent
**Ubicación:** `src/app/features/landing/`

*   **Lógica (`landing.component.ts`):** Implementa **Scroll Infinito** mediante un `HostListener` que detecta la posición del scroll. Maneja la búsqueda de productos en tiempo real escuchando eventos globales y actualizando la señal de productos de forma eficiente.
*   **Interfaz (`landing.component.html`):** Estructura el catálogo principal utilizando componentes compartidos como `ProductCardComponent` y muestra estados de carga (`isLoading`) para mejorar la experiencia del usuario.

### CartComponent
**Ubicación:** `src/app/features/cart/`

*   **Lógica (`cart.component.ts`):** Inyecta el `CartService` para acceder a la señal global del carrito. Permite actualizar cantidades y eliminar artículos directamente, recalculando el total automáticamente gracias a las señales computadas.
*   **Interfaz (`cart.component.html`):** Visualiza la lista de artículos seleccionados, permite el ajuste de cantidades y proporciona un flujo de salida (checkout) con navegación hacia la página principal tras completar la compra simulada.

### ProductDetailComponent
**Ubicación:** `src/app/features/product-detail/`

*   **Lógica (`product-detail.component.ts`):** Obtiene el ID del producto desde los parámetros de la ruta activa y recupera la información detallada desde el API. Facilita la adición del producto al carrito con una cantidad seleccionada por el usuario.
*   **Interfaz (`product-detail.component.html`):** Muestra imágenes, descripción detallada, precio y stock disponible del producto, integrando una interfaz intuitiva para la compra rápida.
