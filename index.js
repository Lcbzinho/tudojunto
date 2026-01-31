const express = require('express');
const { Client } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuração do cliente PostgreSQL
const client = new Client({
  host: process.env.DB_HOST || 'postgres',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'tudojunto',
});

// Conecta ao banco de dados
client.connect()
  .then(() => console.log('Conectado ao PostgreSQL'))
  .catch(err => console.error('Erro ao conectar ao PostgreSQL:', err));

app.get('/', (req, res) => {
  res.json({ message: 'Aplicação rodando com Docker e PostgreSQL!' });
});

app.get('/health', async (req, res) => {
  try {
    await client.query('SELECT NOW()');
    res.json({ status: 'OK', database: 'Conectado' });
  } catch (error) {
    res.status(500).json({ status: 'ERROR', database: 'Desconectado', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
