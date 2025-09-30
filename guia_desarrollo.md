# Guía de Desarrollo del Sitio Web TecnoCompu

## 1. Estructura del Proyecto

El sitio web de TecnoCompu ha sido desarrollado utilizando tecnologías web estándar:

- **HTML5**: Para la estructura del contenido
- **CSS3**: Para el diseño y estilo visual
- **JavaScript**: Para la interactividad y funcionalidades dinámicas

### Estructura de Carpetas:

```
SITIOWEB_4TOBACO/
│
├── index.html                 # Página principal
├── css/
│   └── estilos.css            # Estilos principales del sitio
│
├── js/
│   ├── script.js              # Funcionalidades generales
│   └── carrito.js             # Funcionalidades del carrito de compras
│
├── pages/
│   ├── nosotros.html          # Página de información sobre la empresa
│   ├── productos.html         # Catálogo de productos
│   ├── planes.html            # Planes y servicios ofrecidos
│   └── contacto.html          # Formulario de contacto e información
│
└── Imagenes_de_r/             # Imágenes utilizadas en el sitio
    ├── Imagenes portada/
    ├── Imagenes Productos/
    └── logo/
```

## 2. Páginas Desarrolladas

### 2.1 Página de Inicio (index.html)

La página principal presenta:
- Encabezado con logo y menú de navegación
- Sección hero con mensaje de bienvenida
- Productos destacados
- Sección "¿Por qué elegirnos?"
- Pie de página con información de contacto

### 2.2 Página Nosotros (nosotros.html)

Contiene información sobre la empresa:
- Historia y trayectoria de TecnoCompu
- Línea de tiempo con hitos importantes
- Equipo de trabajo
- Misión, visión y valores

### 2.3 Página Productos (productos.html)

Muestra el catálogo de productos:
- Filtros por categoría
- Listado de productos con imágenes y precios
- Funcionalidad de carrito de compras
- Sistema de calificación de productos

### 2.4 Página Planes (planes.html)

Presenta los servicios ofrecidos:
- Planes de mantenimiento con diferentes niveles
- Servicios adicionales disponibles
- Sección de preguntas frecuentes

### 2.5 Página Contacto (contacto.html)

Permite a los usuarios comunicarse con la empresa:
- Formulario de contacto con validación
- Información de ubicación, teléfono y correo
- Mapa de ubicación
- Horarios de atención

## 3. Funcionalidades Principales

### 3.1 Sistema de Navegación

- Menú responsive que destaca la página actual
- Enlaces internos para navegar entre secciones
- Diseño consistente en todas las páginas

### 3.2 Carrito de Compras

El sistema de carrito de compras permite:
- Añadir productos al carrito
- Ver resumen de productos seleccionados
- Modificar cantidades y eliminar productos
- Calcular total de la compra
- Persistencia de datos usando localStorage

### 3.3 Formulario de Contacto

El formulario de contacto incluye:
- Validación de campos (nombre, email, teléfono, mensaje)
- Feedback visual de errores
- Confirmación de envío

### 3.4 Filtrado de Productos

En la sección de productos se puede:
- Filtrar por categorías (procesadores, tarjetas gráficas, etc.)
- Ver todos los productos o solo categorías específicas

## 4. Características Responsivas

El sitio está optimizado para diferentes dispositivos:
- Diseño fluido que se adapta a distintos tamaños de pantalla
- Menú colapsable en dispositivos móviles
- Imágenes y elementos que se reajustan según el dispositivo
- Media queries para personalizar estilos según el viewport

## 5. Implementación del Carrito de Compras

El carrito de compras fue implementado con JavaScript puro:

### 5.1 Funcionalidades

- Añadir productos
- Mostrar notificación al añadir productos
- Actualizar contador de productos
- Calcular total de la compra
- Persistencia usando localStorage
- Validación antes de finalizar compra

### 5.2 Estructura de Datos

Los productos en el carrito se almacenan como objetos con:
- ID único
- Nombre del producto
- Precio unitario
- Imagen
- Cantidad

## 6. Próximos Pasos y Mejoras

Para continuar el desarrollo del sitio, se recomienda:

1. **Implementar backend**:
   - Sistema de usuarios y autenticación
   - Base de datos para productos y pedidos
   - Procesamiento real de pagos

2. **Mejoras en el carrito**:
   - Opciones de envío
   - Cálculo de impuestos
   - Cupones de descuento

3. **Optimizaciones**:
   - Comprimir imágenes y recursos
   - Implementar lazy loading
   - Mejorar accesibilidad

4. **Funcionalidades adicionales**:
   - Sistema de reseñas
   - Comparador de productos
   - Lista de deseos
   - Historial de pedidos

## 7. Mantenimiento del Sitio

Para mantener el sitio actualizado:

1. **Actualización de contenido**:
   - Añadir nuevos productos en productos.html
   - Actualizar precios y descripciones
   - Mantener al día la información de contacto

2. **Mantenimiento técnico**:
   - Verificar enlaces rotos
   - Actualizar librerías y dependencias
   - Comprobar compatibilidad con navegadores

3. **Backup**:
   - Realizar copias de seguridad regulares del código
   - Documentar cambios importantes

## 8. Consideraciones de Seguridad

Para la implementación de un sistema de pagos real, considerar:

1. Implementar HTTPS
2. Validación en servidor de todos los datos
3. Implementar protección contra ataques CSRF
4. Seguir estándares de seguridad para datos de tarjetas (PCI-DSS)
5. Integrar con pasarelas de pago seguras

---

Esta guía proporciona una visión general del proyecto y su estructura. Para preguntas específicas o asistencia adicional, contactar al desarrollador.