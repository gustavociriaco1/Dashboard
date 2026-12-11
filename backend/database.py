import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "gestaopro.db"


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    # Permite acessar colunas pelo nome (ex: row["nome"]) em vez de índice (row[1])
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS clientes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL,
            status TEXT NOT NULL,
            pedidos INTEGER NOT NULL DEFAULT 0,
            total_gasto TEXT NOT NULL DEFAULT 'R$ 0,00'
        )
    """)

    # Seed: só insere os dados iniciais se a tabela estiver vazia
    cursor.execute("SELECT COUNT(*) as total FROM clientes")
    if cursor.fetchone()["total"] == 0:
        clientes_iniciais = [
            ("Ana Paula Souza", "ana.souza@empresa.com", "Recorrente", 14, "R$ 4.820,00"),
            ("Carlos Eduardo Lima", "carlos.lima@tech.io", "Novo", 2, "R$ 690,00"),
            ("Mariana Ferreira", "mariana@studio.com.br", "Recorrente", 9, "R$ 3.150,00"),
            ("Roberto Alves", "roberto.alves@mail.com", "Inativo", 1, "R$ 210,00"),
            ("Fernanda Costa", "fernanda@agencia.com", "Novo", 3, "R$ 1.120,00"),
        ]
        cursor.executemany(
            "INSERT INTO clientes (nome, email, status, pedidos, total_gasto) VALUES (?, ?, ?, ?, ?)",
            clientes_iniciais,
        )

    conn.commit()
    conn.close()