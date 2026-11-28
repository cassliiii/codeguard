"""Utilidades de cálculo y consulta para el módulo de pagos."""
import logging
import os
import sqlite3
from contextlib import closing
from decimal import ROUND_HALF_UP, Decimal
from statistics import mean

IVA = Decimal("0.18")
UMBRAL_REVISION = 1000
RUTA_DB = os.environ.get("PAGOS_DB", "pagos.db")

logger = logging.getLogger(__name__)


def promedio(valores):
    """Devuelve el promedio de los valores, o None si no hay ninguno."""
    if not valores:
        return None
    return mean(valores)


def monto_con_iva(monto):
    """Suma el IVA al monto y redondea a dos decimales (mitad hacia arriba)."""
    # Se convierte vía str para no arrastrar el error binario de los float.
    monto = Decimal(str(monto))
    return (monto * (1 + IVA)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def total_con_iva(montos):
    """Suma los montos de la lista, cada uno con IVA incluido."""
    return sum((monto_con_iva(m) for m in montos), Decimal("0"))


def requiere_revision(monto):
    """Indica si el monto supera el umbral que finanzas revisa a mano."""
    return monto > UMBRAL_REVISION


def pagos_de_usuario(usuario, ruta_db=RUTA_DB):
    """Lista los pagos (id, monto) de un usuario."""
    # La consulta es parametrizada: el usuario nunca se concatena al SQL.
    with closing(sqlite3.connect(ruta_db)) as conn:
        filas = conn.execute(
            "SELECT id, monto FROM pagos WHERE usuario = ?", (usuario,)
        ).fetchall()
    logger.info("Se leyeron %d pagos", len(filas))
    return filas