# SRS: Software Requirements Specification

## Gestion de hoteles
- El sistema debe permitir registrar hoteles con informacionbasica (nombre, direccion, telefono, correo electronico)
- El sistema debe manejar el estado del hotel (activo/inactivo)
- El sistema debe permitir gestionar ofertas y promociones por hotel

## Gestion por habitacion
- El sistema debe registrar habitaciones con: tipo, descripcion, precio, servicios incluidos, capacidad y fotos.
- El sistema debe manejar el estado de la habitacion (activo/inactivo)
- El sistema debe gestionar disponibilidad mediante un calendario por habitacion
- El sistema debe impedir reservar habitaciones inactivas, ya sea por mantenimiento, remodelacion o desinfeccion

## Pagos y Cancelaciones
- El sistema debe permitir diferentes metodos de pago: pago anticipado o pago al llegar
- El sistema debe manejar politicas de Cancelacion por hotel
- El sistema debe gestionar reembolsos segun politicas
- El sistema debe manejar las temporadas; (bajas/altas)
- El sistema debe calcular el precio segun; -numero de personas -temporadas

## Calificacion y comentarios
- El sistema debe permitir a los clientes dejar comentarios
- El sistema debe calcular: -Calificacion por habitacion -Calificacion general del hotel

## Registro del Cliente y Busqueda de habitaciones
- El sistema debe registrar clientes con: -Nombres completos -telefono -direccion -correo electronico
- El sistema debe permitir buscar habitaciones por: -fecha -ubicacion -Calificacion -precio
- El sistema debe permitir combinar filtros de Busqueda
- El sistema debe mostrar detalles de la habitacion: -descripcion -servicios incluidos -Calificaciones y comentarios -fotos

## Reservas
- El sistemadebe permitir realizar Reservas
- El sistema debe confirmar reservas despues del pago
- El sistema debe actualizar el calendario al reservar