const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Caminho do banco de dados.
const dbPath = path.resolve(__dirname, 'barbearia.db');

// Conecta ao SQLite.
const db = new sqlite3.Database(dbPath, (err) => {

  if (err) {

    console.error(
      'Erro ao conectar ao SQLite:',
      err.message
    );

  } else {

    console.log('Banco de dados FUNCIONANDO!');

  }

});

// CRIAÇÃO DAS TABELAS E ATUALIZAÇÃO DA ESTRUTURA
db.serialize(() => {

  // TABELA DE AGENDAMENTOS
  db.run(`
    CREATE TABLE IF NOT EXISTS agendamentos (

      id INTEGER PRIMARY KEY AUTOINCREMENT,

      nome TEXT NOT NULL,

      servico TEXT NOT NULL DEFAULT 'Corte Cabelo',

      barbeiro TEXT NOT NULL,

      horario TEXT NOT NULL,

      dia TEXT NOT NULL,

      status TEXT DEFAULT 'aguardando'

    )
  `);

  // Verifica se a coluna servico já existe Isso protege bancos antigos que foram criados sem essa coluna.
  db.all(
    'PRAGMA table_info(agendamentos)',
    [],
    (err, colunas) => {

      if (err) {

        console.error(
          'Erro ao verificar tabela agendamentos:',
          err.message
        );

        return;

      }

      const possuiColunaServico = colunas.some(
        (coluna) => coluna.name === 'servico'
      );

      // Se não existir, adiciona a coluna.
      if (!possuiColunaServico) {

        db.run(`
          ALTER TABLE agendamentos
          ADD COLUMN servico TEXT NOT NULL DEFAULT 'Corte Cabelo'
        `, (err) => {

          if (err) {

            console.error(
              'Erro ao adicionar coluna servico:',
              err.message
            );

          } else {

            console.log(
              'Coluna servico adicionada com sucesso!'
            );

          }

        });

      }

    }
  );

  // TABELA DE BARBEIROS
  db.run(`
    CREATE TABLE IF NOT EXISTS barbeiros (

      id INTEGER PRIMARY KEY AUTOINCREMENT,

      nome TEXT NOT NULL

    )
  `);

  // TABELA DE SERVIÇOS
  db.run(`
    CREATE TABLE IF NOT EXISTS servicos (

      id INTEGER PRIMARY KEY AUTOINCREMENT,

      nome TEXT NOT NULL,

      preco REAL NOT NULL

    )
  `);

});

// EXPORTA A CONEXÃO COM O BANCO
module.exports = db;
