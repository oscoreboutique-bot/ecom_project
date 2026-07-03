import { Client } from 'pg';

const candidates = [
  'postgres://postgres@localhost:5432/postgres',
  'postgres://postgres:postgres@localhost:5432/postgres',
  'postgres://postgres:password@localhost:5432/postgres',
  'postgres://postgres:Labootik2026!@localhost:5432/postgres',
  'postgres://user:password@localhost:5432/labootik',
];

async function test(uri) {
  const client = new Client({ connectionString: uri });
  try {
    await client.connect();
    const res = await client.query('SELECT version()');
    console.log('SUCCESS', uri, res.rows[0]);
  } catch (error) {
    console.log('FAIL', uri, error.message);
  } finally {
    await client.end().catch(() => {});
  }
}

async function main() {
  for (const uri of candidates) {
    await test(uri);
  }
}

main();
