class hotel:
    def __init__(self, nombre, ubicacion):
        self.nombre = nombre
        self.ubicacion = ubicacion
        self.habitaciones = []
        self.activo = True

    def agregar_habitacion(self, habitacion):
        self.habitaciones.append(habitacion)