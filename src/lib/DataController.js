import dotenv from 'dotenv';
dotenv.config();
import mysql from 'mysql2/promise';

const databaseUrl = process.env.DATABASE_URL || '';

function connect()
{
    return mysql.createConnection(databaseUrl);
}

export async function getAllRequests()
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT * FROM LabRequest'
    );
    return results;
}

export async function createRequest(v_patientId, v_clinicalContext, v_requestingUser)
{
    const connection = await connect();
    const [result] = await connection.query(
        'INSERT INTO LabRequest (patientId, clinicalContext, requestingUser) VALUES (?, ?, ?)',
        [v_patientId, v_clinicalContext, v_requestingUser]
    );
    return result.insertId;
}