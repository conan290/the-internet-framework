const { Client } = require('pg')

async function main() {
    const client = new Client({
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'test1234',
        database: 'practica_sql'
    })

    await client.connect()
    const result = await client.query('SELECT * FROM users')
    console.log(result.rows)
    await client.end()
}

main()