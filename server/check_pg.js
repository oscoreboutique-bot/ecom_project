import { Client } from 'pg';

const connectionString = 'postgres://postgres@localhost:5432/postgres';
const client = new Client({ connectionString });

async function main() {
  try {
    await client.connect();
    const res = await client.query('SELECT version()');
    console.log('CONNECTED:', res.rows[0]);
  } catch (error) {
    console.error('ERROR:', error.message);
  } finally {
    await client.end();
  }
}

main();
