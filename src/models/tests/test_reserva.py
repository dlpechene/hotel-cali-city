from src.models.habitacion import habitacion
from src.models.cliente import cliente
from src.models.reserva import reserva

def test_reserva_exitosa():
    habitacion = habitacion("Suite", 200, 2)
    cliente = cliente("Ana", "ana@mail.com")

    reserva = reserva(cliente, habitacion, 1, 3)

    assert reserva.confirmar() == True


def test_reserva_falla_por_fecha():
    habitacion = habitacion("Suite", 200, 2)
    cliente = cliente("Ana", "ana@mail.com")

    reserva1 = reserva(cliente, habitacion, 1, 3)
    reserva1.confirmar()

    reserva2 = reserva(cliente, habitacion, 2, 4)

    assert reserva2.confirmar() == False