class Hotel:
    def __init__(self, nombre, ubicacion, ciudad, precio_base):
        self.nombre = nombre
        self.ubicacion = ubicacion
        self.ciudad = ciudad
        self.precio_base = precio_base
        self.habitaciones = []
        self.activo = True

    def agregar_habitacion(self, habitacion):
        self.habitaciones.append(habitacion)

    def mostrar_informacion(self):
        print(f"Hotel: {self.nombre}")
        print(f"Ubicación: {self.ubicacion}")
        print(f"Ciudad: {self.ciudad}")
        print(f"Precio base: ${self.precio_base}")

    def listado_habitaciones(self):
        for h in self.habitaciones:
            print(f"{h.tipo} - ${h.precio}")
