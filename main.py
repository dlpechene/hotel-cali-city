from src.models.hotel import hotel
from src.models.habitacion import habitacion

hotel = hotel("Hotel Cali City", "Cali")

hab = habitacion("Suite", 200000, 2)
hotel.agregar_habitacion(hab)

print("Sistema funcionando correctamente")