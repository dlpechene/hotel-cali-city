class calendario:
    def __init__(self):
        self.reservas = []

    def disponible(self, inicio, fin):
        for r in self.reservas:
            if not (fin <= r[0] or inicio >= r[1]):
                return False
        return True

    def reservar(self, inicio, fin):
        self.reservas.append((inicio, fin))