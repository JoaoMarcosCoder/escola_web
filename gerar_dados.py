import pandas as pd
import json

df = pd.read_excel("Media_Alunos.xlsx")

alunos = []

for i, linha in df.iterrows():
    aluno = {
        "id"          : i,
        "nome"        : linha["Nome"],
        "media"       : float(linha["Media "]),
        "frequencia"  : float(linha["Frequencia"]),
        "ocorrencias" : int(linha["Ocorrencias"]),
        "baixa_renda" : bool(linha["Baixa_renda"]),
        "trabalha"    : bool(linha["Trabalha"])
    }
    alunos.append(aluno)

with open("dados.js", "w", encoding="utf-8") as arquivo:
    arquivo.write("const alunos = ")
    arquivo.write(json.dumps(alunos, ensure_ascii=False, indent=2))
    arquivo.write(";")

print(f"{len(alunos)} alunos exportados para dados.js")
print("Abra o arquivo index.html no navegador.")
