const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();

app.use(cors());
app.use(express.json());

// VALIDAÇÃO DO CÓDIGO DE ADMINISTRADOR
app.post('/admin/auth', (req, res) => {

  const { codigo } = req.body;

  if (codigo === '123456') {
    return res.status(200).json({
      autorizado: true
    });
  }

  return res.status(401).json({
    autorizado: false,
    erro: 'Código incorreto'
  });

});

// Retorna somente os agendamentos aguardando atendimento.
app.get('/fila', (req, res) => {

  const query = `
    SELECT *
    FROM agendamentos
    WHERE status = 'aguardando'
    ORDER BY id ASC
  `;

  db.all(query, [], (err, rows) => {

    if (err) {
      return res.status(500).json({
        erro: err.message
      });
    }

    res.json(rows);

  });

});

// CRIAR AGENDAMENTO Verifica se o barbeiro já possui agendamento no mesmo dia e horário.
app.post('/agendamentos', (req, res) => {

  const {
    nome,
    servico,
    barbeiro,
    horario,
    dia
  } = req.body;

  if (!nome || !barbeiro || !horario || !dia) {

    return res.status(400).json({
      erro: 'Preencha todos os campos obrigatórios, incluindo o dia.'
    });

  }

  const queryVerificacao = `
    SELECT *
    FROM agendamentos
    WHERE barbeiro = ?
      AND dia = ?
      AND horario = ?
      AND status = 'aguardando'
  `;

  db.get(
    queryVerificacao,
    [barbeiro, dia, horario],
    (err, row) => {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      // Verifica se o horário já está ocupado.
      if (row) {

        return res.status(400).json({

          erro: `Este horário (${horario}) na ${dia} com o barbeiro ${barbeiro} já está ocupado!`

        });

      }

      const queryInsercao = `
        INSERT INTO agendamentos
        (nome, servico, barbeiro, horario, dia, status)
        VALUES (?, ?, ?, ?, ?, 'aguardando')
      `;

      db.run(
        queryInsercao,
        [
          nome,
          servico || 'Corte Cabelo',
          barbeiro,
          horario,
          dia
        ],
        function (err) {

          if (err) {

            return res.status(500).json({
              erro: err.message
            });

          }

          res.status(201).json({

            mensagem: 'Agendamento criado com sucesso!',

            id: this.lastID

          });

        }
      );

    }
  );

});

// CONSULTA UM AGENDAMENTO PELO ID Utilizado na tela meus-agendamentos.tsx.
app.get('/agendamentos/:id', (req, res) => {

  const { id } = req.params;

  db.get(
    'SELECT * FROM agendamentos WHERE id = ?',
    [id],
    (err, row) => {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      if (!row) {

        return res.status(404).json({
          erro: 'Agendamento não encontrado.'
        });

      }

      res.json(row);

    }
  );

});

// ATUALIZAR STATUS DO AGENDAMENTO Status permitidos: aguardando, atendido e cancelado.
app.patch('/agendamentos/:id/status', (req, res) => {

  const { id } = req.params;
  const { status } = req.body;

  const statusPermitidos = [
    'aguardando',
    'atendido',
    'cancelado'
  ];

  if (!statusPermitidos.includes(status)) {

    return res.status(400).json({
      erro: 'Status inválido.'
    });

  }

  const query = `
    UPDATE agendamentos
    SET status = ?
    WHERE id = ?
  `;

  db.run(query, [status, id], function (err) {

    if (err) {

      return res.status(500).json({
        erro: err.message
      });

    }

    if (this.changes === 0) {

      return res.status(404).json({
        erro: 'Agendamento não encontrado.'
      });

    }

    res.json({
      mensagem: 'Status atualizado com sucesso!'
    });

  });

});

// LISTAR TODOS OS SERVIÇOS
app.get('/servicos', (req, res) => {

  db.all(
    'SELECT * FROM servicos ORDER BY id ASC',
    [],
    (err, rows) => {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      res.json(rows);

    }
  );

});

// CADASTRAR NOVO SERVIÇO
app.post('/servicos', (req, res) => {

  const { nome, preco } = req.body;

  if (!nome || preco === undefined || preco === null) {

    return res.status(400).json({
      erro: 'Nome e preço são obrigatórios.'
    });

  }

  const precoNumerico = Number(
    String(preco).replace(',', '.')
  );

  if (!Number.isFinite(precoNumerico) || precoNumerico < 0) {

    return res.status(400).json({
      erro: 'Informe um preço válido.'
    });

  }

  db.run(
    'INSERT INTO servicos (nome, preco) VALUES (?, ?)',
    [nome, precoNumerico],
    function (err) {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      res.status(201).json({

        id: this.lastID,

        mensagem: 'Serviço criado com sucesso!'

      });

    }
  );

});

// ATUALIZAR PREÇO DO SERVIÇO
app.put('/servicos/:id', (req, res) => {

  const { id } = req.params;
  const { preco } = req.body;

  if (preco === undefined || preco === null) {

    return res.status(400).json({
      erro: 'Informe o preço do serviço.'
    });

  }

  const precoNumerico = Number(
    String(preco).replace(',', '.')
  );

  if (!Number.isFinite(precoNumerico) || precoNumerico < 0) {

    return res.status(400).json({
      erro: 'Informe um preço válido.'
    });

  }

  db.run(
    'UPDATE servicos SET preco = ? WHERE id = ?',
    [precoNumerico, id],
    function (err) {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      if (this.changes === 0) {

        return res.status(404).json({
          erro: 'Serviço não encontrado.'
        });

      }

      res.json({
        mensagem: 'Preço atualizado com sucesso!'
      });

    }
  );

});

// EXCLUIR SERVIÇO
app.delete('/servicos/:id', (req, res) => {

  const { id } = req.params;

  db.run(
    'DELETE FROM servicos WHERE id = ?',
    [id],
    function (err) {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      if (this.changes === 0) {

        return res.status(404).json({
          erro: 'Serviço não encontrado.'
        });

      }

      res.json({
        mensagem: 'Serviço excluído com sucesso!'
      });

    }
  );

});

// LISTAR TODOS OS BARBEIROS
app.get('/barbeiros', (req, res) => {

  db.all(
    'SELECT * FROM barbeiros ORDER BY id ASC',
    [],
    (err, rows) => {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      res.json(rows);

    }
  );

});

// CADASTRAR BARBEIRO
app.post('/barbeiros', (req, res) => {

  const { nome } = req.body;

  if (!nome || !nome.trim()) {

    return res.status(400).json({
      erro: 'O nome do barbeiro é obrigatório.'
    });

  }

  db.run(
    'INSERT INTO barbeiros (nome) VALUES (?)',
    [nome.trim()],
    function (err) {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      res.status(201).json({

        id: this.lastID,

        mensagem: 'Barbeiro adicionado com sucesso!'

      });

    }
  );

});

// EXCLUIR BARBEIRO
app.delete('/barbeiros/:id', (req, res) => {

  const { id } = req.params;

  db.run(
    'DELETE FROM barbeiros WHERE id = ?',
    [id],
    function (err) {

      if (err) {

        return res.status(500).json({
          erro: err.message
        });

      }

      if (this.changes === 0) {

        return res.status(404).json({
          erro: 'Barbeiro não encontrado.'
        });

      }

      res.json({
        mensagem: 'Barbeiro excluído com sucesso!'
      });

    }
  );

});

// INICIALIZAÇÃO DO SERVIDOR
const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {

  console.log('======================================');
  console.log(' BARBEARIA IMPERADOR');
  console.log(` SERVIDOR RODANDO NA PORTA ${PORT}`);
  console.log('======================================');

});
