// Consultas com find()
// Listagem geral de registros:
db.veterinarios.find({})

// Busca por campo específico (animais da espécie Gato):
db.animais.find({ especie: "Gato" })

// Uso de operadores de comparação (atendimentos com valor maior que 100):
db.atendimentos.find({ valor: { $gt: 100 } })

// Consulta em campos internos de documentos embutidos (clientes de Várzea Paulista):
db.clientes.find({ "endereco.cidade": "Várzea Paulista" })

// Consulta em arrays (animais com alergia a Dipirona):
db.animais.find({ alergias: "Dipirona" })

// Projeção de campos (exibir apenas nome e especialidade dos veterinários):
db.veterinarios.find({}, { nome: 1, especialidade: 1, _id: 0 })

// Atualizações e Remoções
// Atualização de dados simples (atualizar telefone do cliente):
db.clientes.updateOne(
  { _id: ObjectId("60d5ec49f1b2c8a1b2c3d001") },
  { $set: { telefone_celular: "11988887777" } }
)

// Atualização de campos internos (alterar bairro no documento embutido):
db.clientes.updateOne(
  { _id: ObjectId("60d5ec49f1b2c8a1b2c3d002") },
  { $set: { "endereco.bairro": "Novo Bairro" } }
)

// Inserção de novos itens em arrays (adicionar nova vacina a um animal):
db.animais.updateOne(
  { _id: ObjectId("60d5ec49f1b2c8a1b2c3d204") },
  { $push: { vacinas: { nome_vacina: "V4", data_aplicacao: ISODate("2026-06-02"), data_vencimento: ISODate("2027-06-02") } } }
)

// Remoção de registros (excluir um atendimento cancelado/incorreto):
db.atendimentos.deleteOne({ _id: ObjectId("60d5ec49f1b2c8a1b2c3d310") })

// Consultas com aggregate()
// Agrupamento de registros (total de animais por espécie):
db.animais.aggregate([
  { $group: { _id: "$especie", total_animais: { $sum: 1 } } }
])

// Contagem de documentos por categoria (total de atendimentos do tipo Cirurgia):
db.atendimentos.aggregate([
  { $match: { tipo: "Cirurgia" } },
  { $count: "total_cirurgias" }
])

// Cálculo de valores totais (faturamento total por veterinário):
db.atendimentos.aggregate([
  { $group: { _id: "$id_veterinario", faturamento_total: { $sum: "$valor" } } }
])

// Seleção e reorganização de campos com projeção (idade dos animais em anos):
db.animais.aggregate([
  { $project: { 
      nome: 1, 
      raca: 1, 
      idade_anos: { $dateDiff: { startDate: "$data_nascimento", endDate: "$$NOW", unit: "year" } } 
  } }
])

// Uso de referência entre coleções (relacionar atendimento com dados do animal):
db.atendimentos.aggregate([
  { $lookup: {
      from: "animais",
      localField: "id_animal",
      foreignField: "_id",
      as: "dados_animal"
  } },
  { $project: {
      data_atendimento: 1,
      tipo: 1,
      "dados_animal.nome": 1,
      "dados_animal.especie": 1
  } }
])
