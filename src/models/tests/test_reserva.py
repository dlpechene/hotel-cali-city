from src.models.habitacion import Habitacion
from src.models.cliente import Cliente
from src.models.reserva import Reserva

def test_reserva_exitosa():
    hab1 = Habitacion("Suite", 201, 104)
    cliente1 = Cliente("Danna", "danna@mail.com")

    reserva1 = Reserva(cliente1, hab1, 1, 3)

    assert reserva1.confirmar() == True


def test_reserva_falla_por_fecha():
    hab1 = Habitacion("Suite", 200, 2)
    cliente1 = Cliente("Ana", "ana@mail.com")

    reserva1 = Reserva(cliente1, hab1, 1, 3)
    reserva1.confirmar()

    reserva2 = Reserva(cliente1, hab1, 2, 4)

    assert reserva2.confirmar() == False