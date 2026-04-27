from datetime import datetime

class Pago:
    def __init__(self, monto, metodo):
        self.monto = monto
        self.metodo = metodo  # efectivo, tarjeta, transferencia
        self.estado = "pendiente"
        self.fecha = None

    def procesar_pago(self):
        metodos_validos = ["efectivo", "tarjeta", "transferencia"]
        if self.metodo not in metodos_validos:
            self.estado = "rechazado"
            return False

        self.estado = "pagado"
        self.fecha = datetime.now()
        return True