import bcrypt from 'bcrypt';

const saltRounds = 12;


// Static User Database
const UserDatabase = [
    {"username": "doctor", "password": bcrypt.hashSync("doctor", saltRounds), role: "physician"},
    {"username": "labtech", "password": bcrypt.hashSync("labtech", saltRounds), role: "lab"},
];

// in memory store
let sessions = [];

/**
 * Look up the in-memory session that matches a session id
 * @param {string} v_sessionid - value of the sessionid cookie
 * @returns {{sessionid: string, username: string, role: string, timestamp: number}|false} the session object, or false if no session matches
 */
export function checkUserLoggedIn(v_sessionid)
{
    const sess = sessions.find(s => s.sessionid == v_sessionid);
    if(!sess)
    {
        return false;
    }
    else 
    {
        return sess;
    }
}

/**
 * Remove a session from the in-memory session store
 * @param {string} v_sessionid - session id to remove
 * @returns {void}
 */
export function performLogOut(v_sessionid)
{
    sessions = sessions.filter(s => s.sessionid !== v_sessionid);
}

/**
 * Authenticate a user against the static user table and create a new session
 * @param {string} v_username - submitted username
 * @param {string} v_password - submitted plaintext password
 * @returns {{sessionid: string, username: string, role: string, timestamp: number}} the newly created session
 * @throws {string} 'username/password not matched'
 */
export function performLogIn(v_username, v_password)
{
    const u = UserDatabase.find(x => x.username == v_username);
    if(!u)
    {
        throw 'username/password not matched';
    }
    if(bcrypt.compareSync(v_password, u.password))
    {
        const sessionObj = {sessionid: crypto.randomUUID(), username: v_username, role: u.role, timestamp: Date.now()};
        sessions = [...sessions, sessionObj];
        return sessionObj;
    }
    else 
    {
        throw 'username/password not matched';
    }
}