from src.models.hotel import Hotel
from src.models.habitacion import Habitacion
from src.models.reserva import Reserva
from src.models.cliente import Cliente

hotel = Hotel("Hotel Cali City", "Centro", "Cali", 200000)

hab1 = Habitacion("Suite", 200000, 2)
hotel.agregar_habitacion(hab1)

cliente1 = Cliente("Danna", "danna@mail.com")

reserva = Reserva(cliente1, hab1, "2026-05-01", "2026-05-05")

if reserva.confirmar():
    print("Reserva creada con éxito")
    print(f"Cliente: {cliente1.nombre}")
    print(f"Habitación: {hab1.tipo}")
    print(f"Noches: {reserva.calcular_noches()}")
    print(f"Total a pagar: ${reserva.calcular_total()}")
    
    if reserva.pagar("tarjeta"):
        print("Pago realizado con éxito")
        print(f"Método: {reserva.pago.metodo}")
        print(f"Total pagado: ${reserva.pago.monto}")
else:
    print("Error: habitación no disponible")