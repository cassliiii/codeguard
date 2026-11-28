import sqlite3

import pytest

from utils import monto_con_iva, pagos_de_usuario, promedio, requiere_revision, total_con_iva


def test_promedio_de_lista_vacia_es_none():
    assert promedio([]) is None


def test_promedio_normal():
    assert promedio([10, 20, 30]) == 20


def test_monto_con_iva():
    assert monto_con_iva(100) == 118.0


def test_total_con_iva():
    assert total_con_iva([100, 200]) == 354.0


@pytest.mark.parametrize("monto, esperado", [(1000, False), (1001, True)])
def test_requiere_revision_en_el_limite(monto, esperado):
    assert requiere_revision(monto) is esperado


def test_pagos_de_usuario_no_se_deja_inyectar(tmp_path):
    ruta = str(tmp_path / "prueba.db")
    conn = sqlite3.connect(ruta)
    conn.execute("CREATE TABLE pagos (id INTEGER, usuario TEXT, monto REAL)")
    conn.execute("INSERT INTO pagos VALUES (1, 'ana', 50)")
    conn.commit()
    conn.close()

    assert pagos_de_usuario("ana", ruta) == [(1, 50.0)]
    assert pagos_de_usuario("x' OR '1'='1", ruta) == []