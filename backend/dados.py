from auth import gerar_hash_senha

# Usuário mockado com senha criptografada (em produção viria do banco de dados)
USUARIOS_DB = {
    "admin@gestaopro.com": {
        "nome": "Gustavo Ciriaco",
        "email": "admin@gestaopro.com",
        "cargo": "Administrador",
        "senha_hash": gerar_hash_senha("123456"),
    }
}

DADOS_POR_PERIODO = {
    "7d": {
        "kpis": [
            {"id": "pedidos", "titulo": "Pedidos", "valor": "312", "variacao": "+8% vs semana anterior", "positivo": True},
            {"id": "receita", "titulo": "Receita Total", "valor": "R$ 9.420", "variacao": "+11% vs semana anterior", "positivo": True},
            {"id": "ticket", "titulo": "Ticket Médio", "valor": "R$ 154,00", "variacao": "+3% vs semana anterior", "positivo": True},
        ],
        "receita": {
            "labels": ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
            "valores": [1100, 1450, 1200, 1680, 1950, 1240, 800],
        },
        "clientes": [
            {"id": 0, "value": 52, "label": "Novos", "color": "#4f75ff"},
            {"id": 1, "value": 36, "label": "Recorrentes", "color": "#f59e0b"},
            {"id": 2, "value": 12, "label": "Inativos", "color": "#ef4444"},
        ],
        "pedidos": {
            "labels": ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
            "valores": [38, 46, 41, 55, 64, 42, 26],
        },
    },
    "30d": {
        "kpis": [
            {"id": "pedidos", "titulo": "Pedidos", "valor": "1.235", "variacao": "+12% este mês", "positivo": True},
            {"id": "receita", "titulo": "Receita Total", "valor": "R$ 35.723", "variacao": "+18% este mês", "positivo": True},
            {"id": "ticket", "titulo": "Ticket Médio", "valor": "R$ 168,50", "variacao": "-2% este mês", "positivo": False},
        ],
        "receita": {
            "labels": ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
            "valores": [7200, 8900, 9100, 10523],
        },
        "clientes": [
            {"id": 0, "value": 45, "label": "Novos", "color": "#4f75ff"},
            {"id": 1, "value": 38, "label": "Recorrentes", "color": "#f59e0b"},
            {"id": 2, "value": 17, "label": "Inativos", "color": "#ef4444"},
        ],
        "pedidos": {
            "labels": ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
            "valores": [240, 310, 325, 360],
        },
    },
    "6m": {
        "kpis": [
            {"id": "pedidos", "titulo": "Pedidos", "valor": "6.840", "variacao": "+24% no semestre", "positivo": True},
            {"id": "receita", "titulo": "Receita Total", "valor": "R$ 198.400", "variacao": "+29% no semestre", "positivo": True},
            {"id": "ticket", "titulo": "Ticket Médio", "valor": "R$ 174,20", "variacao": "+5% no semestre", "positivo": True},
        ],
        "receita": {
            "labels": ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
            "valores": [18000, 24000, 21500, 32000, 44000, 58900],
        },
        "clientes": [
            {"id": 0, "value": 40, "label": "Novos", "color": "#4f75ff"},
            {"id": 1, "value": 46, "label": "Recorrentes", "color": "#f59e0b"},
            {"id": 2, "value": 14, "label": "Inativos", "color": "#ef4444"},
        ],
        "pedidos": {
            "labels": ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
            "valores": [820, 960, 910, 1180, 1390, 1580],
        },
    },
}
CLIENTES_DB = [
    {"id": 1, "nome": "Ana Paula Souza", "email": "ana.souza@empresa.com", "status": "Recorrente", "pedidos": 14, "total_gasto": "R$ 4.820,00"},
    {"id": 2, "nome": "Carlos Eduardo Lima", "email": "carlos.lima@tech.io", "status": "Novo", "pedidos": 2, "total_gasto": "R$ 690,00"},
    {"id": 3, "nome": "Mariana Ferreira", "email": "mariana@studio.com.br", "status": "Recorrente", "pedidos": 9, "total_gasto": "R$ 3.150,00"},
    {"id": 4, "nome": "Roberto Alves", "email": "roberto.alves@mail.com", "status": "Inativo", "pedidos": 1, "total_gasto": "R$ 210,00"},
    {"id": 5, "nome": "Fernanda Costa", "email": "fernanda@agencia.com", "status": "Novo", "pedidos": 3, "total_gasto": "R$ 1.120,00"},
]