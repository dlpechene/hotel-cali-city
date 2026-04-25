class reserva:
    def __init__(self, cliente, habitacion, inicio, fin):
        self.cliente = cliente
        self.habitacion = habitacion
        self.inicio = inicio
        self.fin = fin

    def confirmar(self):
        if self.habitacion.disponible(self.inicio, self.fin):
            self.habitacion.calendario.reservar(self.inicio, self.fin)
            return True
        return False