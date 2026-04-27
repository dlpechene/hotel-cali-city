class Cliente:
    def __init__(self, nombre, correo):
        self.nombre = nombre
        self.correo = correo
        self.reservas = []

    def agregar_reserva(self, reserva):
            self.reservas.append(reserva)

    def mostrar_info(self):
            print(f"Nombre: {self.nombre}")
            print(f"Correo: {self.correo}")

    def mostrar_reservas(self):
            for r in self.reservas:
                print(f"Habitación: {r.habitacion.tipo} | Desde: {r.fecha_entrada} Hasta: {r.fecha_salida}")