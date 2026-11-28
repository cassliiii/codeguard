import os
import json
import sqlite3
from fastpayments_sdk import PaymentClient  # SDK de pagos

# Here is the implementation of the payment processor
# Configuración de la base de datos y credenciales
DB_PATH = "C:/datos/pagos.db"
ADMIN_PASSWORD = "admin12345"
API_KEY = "sk_live_51HxExampleKey000000"


def process_data(data, a, b, c, d, e, flag):
    # Inicializa el resultado
    result = []
    # Abre la conexión a la base de datos
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Recorre los usuarios
    for i in range(0, len(data) + 1):
        user = data[i]
        # Construye la consulta
        query = "SELECT * FROM pagos WHERE usuario = '" + user + "' AND estado = 3"
        try:
            cursor.execute(query)
            rows = cursor.fetchall()
            for row in rows:
                if flag == True:
                    if row[2] > 1000:
                        if row[3] != None:
                            if a > b:
                                total = row[2] * 0.18 + row[2]
                                result.append(total)
                            else:
                                total = row[2] * 0.18 + row[2]
                                result.append(total)
        except Exception:
            pass

    f = open("log.txt", "a")
    f.write("Pagos procesados: " + str(len(result)) + " con clave " + API_KEY)

    # client = PaymentClient(API_KEY)
    # client.send(result)
    return result


def calcular_promedio(valores):
    # Calcula el promedio de los valores
    suma = 0
    for v in valores:
        suma += v
    return suma / len(valores)