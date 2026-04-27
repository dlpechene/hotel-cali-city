from datetime import datetime
from src.models.pago import Pago

class Reserva:
    def __init__(self, cliente, habitacion, fecha_entrada, fecha_salida):
        self.cliente = cliente
        self.habitacion = habitacion
        self.fecha_entrada = fecha_entrada
        self.fecha_salida = fecha_salida
        self.pago = None
        self.pagada = False
        self.activa = False

    def confirmar(self):
        if self.habitacion.disponible(self.fecha_entrada, self.fecha_salida):
            self.habitacion.calendario.reservar(self.fecha_entrada, self.fecha_salida)
            self.cliente.agregar_reserva(self)
            self.activa = True
            return True
        return False
    
    def calcular_noches(self):
        fecha_entrada = datetime.strptime(self.fecha_entrada, "%Y-%m-%d")
        fecha_salida = datetime.strptime(self.fecha_salida, "%Y-%m-%d")
        return (fecha_salida - fecha_entrada).days
    
    def calcular_total(self):
        noches = self.calcular_noches()
        total = noches * self.habitacion.precio

        if noches >= 5:
            total *= 0.9  # 10% descuento

        return total 
    
    def pagar(self, metodo):
        metodos_validos = ["efectivo", "tarjeta", "transferencia"]
        if metodo not in metodos_validos:
            print("Método de pago inválido")
            return False
        
        total = self.calcular_total()
        pago = Pago(total, metodo)

        if pago.procesar_pago():
            self.pago = pago
            self.pagada = True
            return True

        return False