# EMPORIUMZ_FRONTEND-BACKEND

• Objetivo: Crear una tienda online donde un usuario puede registrarse, navegar productos por categorías, añadirlos al carrito, configurar su dirección y completar un checkout; y un administrador puede gestionar inventarios, envíos, reportes, ofertas y la base de datos de clientes.

• Estructura del código 
– index.html: vista principal del frontend (menú, catálogo, carrito). 
– backend/
– server.js: arranque de la API con Express. 
– db.js: configuración de la conexión a la base de datos. 
– package.json: dependencias y scripts. 
– .env: plantilla de variables de entorno (URI de BD, puertos). 
– models/ (User.js, Inventory.js, Order.js): esquemas Mongoose para usuarios, productos y pedidos.

• Tecnologías 
– Frontend: HTML, CSS, JavaScript puro (DOM, fetch/axios, SweetAlert2) 
– Backend: Node.js + Express, MongoDB (Mongoose) 
– Pruebas: tests unitarios de registro, login (user/admin), creación de pedidos y CRUD de inventario
