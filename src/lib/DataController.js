import dotenv from 'dotenv';
dotenv.config();
import mysql from 'mysql2/promise';

// get the database URL from .env
const databaseUrl = process.env.DATABASE_URL || '';

/**
 * Open a new MySQL connection using the configured connection string in .env
 * @returns {Promise<mysql.Connection>} a resolved MySQL connection
 */
function connect()
{
    return mysql.createConnection(databaseUrl);
}

/**
 * Fetch all lab requests, joined with the id of its associated report when one exists
 * @returns {Promise<Array<Record<string, any>>>} LabRequest rows with an extra reportId? field
 */
export async function getAllRequestsWithReports()
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT LabRequest.*,LabReport.id as reportId FROM LabRequest LEFT JOIN LabReport on (LabRequest.id = LabReport.requestId)'
    );
    await connection.end();
    return results;
}

/**
 * Fetch a lab request by id
 * @param {string} v_id - primary key of the request
 * @returns {Promise<Array<Record<string, any>>>} matching rows (array length 0 when not found)
 */
export async function getRequest(v_id)
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT * FROM LabRequest WHERE id = ?',
        [v_id]
    );
    await connection.end();
    return results;
}

/**
 * Insert a new lab request
 * @param {string} v_patientId - patient id
 * @param {string} v_clinicalContext - free-text clinical information
 * @param {string} v_requestingUser - username of the requesting user
 * @returns {Promise<number>} the auto-generated id of the new request
 */
export async function createRequest(v_patientId, v_clinicalContext, v_requestingUser)
{
    const connection = await connect();
    const [result] = await connection.query(
        'INSERT INTO LabRequest (patientId, clinicalContext, requestingUser) VALUES (?, ?, ?)',
        [v_patientId, v_clinicalContext, v_requestingUser]
    );
    await connection.end();
    return result.insertId;
}

/**
 * Update the patient and clinical context of an existing request
 * @param {string} v_id - primary key of the request
 * @param {string} v_patientId - new patient identifier
 * @param {string} v_clinicalContext - new clinical information
 * @returns {Promise<number>} number of affected rows (0 when the request does not exist)
 */
export async function updateRequest(v_id, v_patientId, v_clinicalContext)
{
    const connection = await connect();
    const [result] = await connection.query(
        'UPDATE LabRequest SET patientId = ?, clinicalContext = ? WHERE id = ?',
        [v_patientId, v_clinicalContext, v_id]
    );
    await connection.end();
    return result.affectedRows;
}

/**
 * Delete a lab request and, in one transaction, all reports linked to it
 * @param {string} v_id - primary key of the request
 * @returns {Promise<number>} number of affected rows (0 when the request does not exist)
 * @throws if the transaction fails (the transaction is rolled back in this case)
 */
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
        await connection.end();
        return result.affectedRows;
    }
    catch (e)
    {
        await connection.rollback();
        await connection.end();
        throw e;
    }
}

/**
 * Fetch all lab reports
 * @returns {Promise<Array<Record<string, any>>>} all rows from the LabReport table
 */
export async function getAllReports()
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT * FROM LabReport'
    );
    await connection.end();
    return results;
}

/**
 * Fetch a single lab report by id
 * @param {string} v_id - primary key of the report
 * @returns {Promise<Array<Record<string, any>>>} matching rows (length 0 when not found)
 */
export async function getReport(v_id)
{
    const connection = await connect();
    const [results] = await connection.query(
        'SELECT * FROM LabReport WHERE id = ?',
        [v_id]
    );
    await connection.end();
    return results;
}

/**
 * Insert a new lab report
 * @param {string} v_status - report status (in progress / finished)
 * @param {string} v_reportText - free-text report
 * @param {string} v_requestId - id of the request this report belongs to
 * @returns {Promise<number>} the auto-generated id of the new report
 */
export async function createReport(v_status, v_reportText, v_requestId)
{
    const connection = await connect();
    const [result] = await connection.query(
        'INSERT INTO LabReport (status, reportText, requestId, resultTimestamp) VALUES (?, ?, ?, now())',
        [v_status, v_reportText, v_requestId]
    );
    await connection.end();
    return result.insertId;
}

/**
 * Update the status and text of a report - resultTimestamp is refreshed to now()
 * @param {string} v_id - primary key of the report
 * @param {string} v_status - new report status (in progress / finished)
 * @param {string} v_reportText - new free-text report
 * @returns {Promise<number>} number of affected rows (0 when the report does not exist)
 */
export async function updateReport(v_id, v_status, v_reportText)
{
    const connection = await connect();
    const [result] = await connection.query(
        'UPDATE LabReport SET status = ?, reportText = ?, resultTimestamp = NOW() WHERE id = ?',
        [v_status, v_reportText, v_id]
    );
    await connection.end();
    return result.affectedRows;
}

/**
 * Delete a single lab report by id
 * @param {string} v_id - primary key of the report
 * @returns {Promise<number>} number of affected rows (0 when the report does not exist)
 */
export async function deleteReport(v_id)
{
    const connection = await connect();
    const [result] = await connection.query(
        'DELETE FROM LabReport WHERE id = ?',
        [v_id]
    );
    await connection.end();
    return result.affectedRows;
}