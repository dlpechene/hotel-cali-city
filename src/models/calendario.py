class calendario:
    def __init__(self):
        self.reservas = []

    def disponible(self, fecha_entrada, fecha_salida):
        for r in self.reservas:
            # Validar cruce de fechas
            if not (fecha_salida <= r[0] or fecha_entrada >= r[1]):
                return False
        return True

    def reservar(self, fecha_entrada, fecha_salida):
        self.reservas.append((fecha_entrada, fecha_salida))