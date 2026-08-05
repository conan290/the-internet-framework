import { Client } from 'pg'
import{test} from '@playwright/test'


test('verificar usuarios en la base de datos', async () => { 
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

})





