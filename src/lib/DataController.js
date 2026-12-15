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

export async function getAllRequestsWithReports()
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT LabRequest.*,LabReport.id as reportId FROM LabRequest LEFT JOIN LabReport on (LabRequest.id = LabReport.requestId)'
    );
    return results;
}

export async function getRequest(v_id)
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT * FROM LabRequest WHERE id = ?',
        [v_id]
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

export async function updateRequest(v_id, v_patientId, v_clinicalContext)
{
    const connection = await connect();
    const [result] = await connection.query(
        'UPDATE LabRequest SET patientId = ?, clinicalContext = ? WHERE id = ?',
        [v_patientId, v_clinicalContext, v_id]
    );
    return result.affectedRows;
}

export async function deleteRequest(v_id)
{
    const connection = await connect();
    try
    {
        // delete dependent reports first, otherwise the foreign key blocks the delete
        await connection.beginTransaction();
        await connection.query(
            'DELETE FROM LabReport WHERE requestId = ?',
            [v_id]
        );
        const [result] = await connection.query(
            'DELETE FROM LabRequest WHERE id = ?',
            [v_id]
        );
        await connection.commit();
        return result.affectedRows;
    }
    catch (e)
    {
        await connection.rollback();
        throw e;
    }
}

export async function getAllReports()
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT * FROM LabReport'
    );
    return results;
}

export async function getReport(v_id)
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT * FROM LabReport WHERE id = ?',
        [v_id]
    );
    return results;
}

export async function createReport(v_status, v_reportText, v_requestId)
{
    const connection = await connect();
    const [result] = await connection.query(
        'INSERT INTO LabReport (status, reportText, requestId, resultTimestamp) VALUES (?, ?, ?, now())',
        [v_status, v_reportText, v_requestId]
    );
    return result.insertId;
}

export async function updateReport(v_id, v_status, v_reportText)
{
    const connection = await connect();
    const [result] = await connection.query(
        'UPDATE LabReport SET status = ?, reportText = ?, resultTimestamp = NOW() WHERE id = ?',
        [v_status, v_reportText, v_id]
    );
    return result.affectedRows;
}

export async function deleteReport(v_id)
{
    const connection = await connect();
    const [result] = await connection.query(
        'DELETE FROM LabReport WHERE id = ?',
        [v_id]
    );
    return result.affectedRows;
}