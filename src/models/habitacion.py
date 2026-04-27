from .calendario import calendario

class habitacion:
    def __init__(self, tipo, precio, capacidad):
        self.tipo = tipo
        self.precio = precio
        self.capacidad = capacidad
        self.activa = True
        self.calendario = calendario()

    def disponible(self, fecha_entrada, fecha_salida):
        return self.calendario.disponible(fecha_entrada, fecha_salida)