import sqlite3
from typing import Literal
from fastapi import FastAPI, Depends, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
import os

from auth import gerar_hash_senha, verificar_senha, criar_token_acesso, obter_usuario_atual
from dados import DADOS_POR_PERIODO
from database import init_db, get_connection

app = FastAPI(title="GestãoPro API", version="1.0.0")

init_db()

ORIGENS_PERMITIDAS = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGENS_PERMITIDAS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LoginRequest(BaseModel):
    email: EmailStr
    senha: str


class RegisterRequest(BaseModel):
    nome: str = Field(min_length=2)
    email: EmailStr
    senha: str = Field(min_length=6)


class ClienteCreate(BaseModel):
    nome: str
    email: EmailStr
    status: Literal["Novo", "Recorrente", "Inativo"] = "Novo"
    pedidos: int = 0
    total_gasto: str = "R$ 0,00"


@app.post("/auth/register", status_code=status.HTTP_201_CREATED)
def registrar(body: RegisterRequest):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO usuarios (nome, email, cargo, senha_hash) VALUES (?, ?, ?, ?)",
            (body.nome.strip(), body.email.lower(), "Analista", gerar_hash_senha(body.senha)),
        )
        conn.commit()
    except sqlite3.IntegrityError:
        conn.close()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Este e-mail já está cadastrado",
        )

    conn.close()

    token = criar_token_acesso(
        {"sub": body.email.lower(), "nome": body.nome.strip(), "cargo": "Analista"}
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "usuario": {
            "nome": body.nome.strip(),
            "email": body.email.lower(),
            "cargo": "Analista",
        },
    }


@app.post("/auth/login")
def login(body: LoginRequest):
    conn = get_connection()
    usuario = conn.execute(
        "SELECT * FROM usuarios WHERE email = ?", (body.email.lower(),)
    ).fetchone()
    conn.close()

    if not usuario or not verificar_senha(body.senha, usuario["senha_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="E-mail ou senha incorretos",
        )

    token = criar_token_acesso(
        {"sub": usuario["email"], "nome": usuario["nome"], "cargo": usuario["cargo"]}
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "usuario": {
            "nome": usuario["nome"],
            "email": usuario["email"],
            "cargo": usuario["cargo"],
        },
    }


@app.get("/auth/me")
def perfil(usuario_atual: dict = Depends(obter_usuario_atual)):
    return usuario_atual


@app.get("/dashboard/metricas")
def obter_metricas(
    periodo: str = Query("30d", pattern="^(7d|30d|6m)$"),
    usuario_atual: dict = Depends(obter_usuario_atual),
):
    return {
        "usuario": usuario_atual["nome"],
        "periodo": periodo,
        "dados": DADOS_POR_PERIODO[periodo],
    }


@app.get("/clientes")
def listar_clientes(usuario_atual: dict = Depends(obter_usuario_atual)):
    conn = get_connection()
    rows = conn.execute("SELECT * FROM clientes ORDER BY id DESC").fetchall()
    conn.close()
    return [dict(row) for row in rows]


@app.post("/clientes", status_code=status.HTTP_201_CREATED)
def criar_cliente(body: ClienteCreate, usuario_atual: dict = Depends(obter_usuario_atual)):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO clientes (nome, email, status, pedidos, total_gasto) VALUES (?, ?, ?, ?, ?)",
        (body.nome, body.email, body.status, body.pedidos, body.total_gasto),
    )
    novo_id = cursor.lastrowid
    conn.commit()
    novo_cliente = conn.execute("SELECT * FROM clientes WHERE id = ?", (novo_id,)).fetchone()
    conn.close()
    return dict(novo_cliente)