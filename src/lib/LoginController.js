import bcrypt from 'bcrypt';

const saltRounds = 12;

const UserDatabase = [
    {"username": "doctor", "password": bcrypt.hashSync("doctor", saltRounds), role: "physician"},
    {"username": "labtech", "password": bcrypt.hashSync("labtech", saltRounds), role: "lab"},
];

// in memory store
let sessions = [];

export function checkUserLoggedIn(v_sessionid)
{
    //console.log(sessions);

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

export function performLogOut(v_sessionid)
{
    sessions = sessions.filter(s => s.sessionid !== v_sessionid);
}

export function performLogIn(v_username, v_password)
{
    const u = UserDatabase.find(x => x.username == v_username);
    if(!u)
    {
        throw 'username not matched';
    }
    if(bcrypt.compareSync(v_password, u.password))
    {
        const sessionObj = {sessionid: crypto.randomUUID(), username: v_username, role: u.role, timestamp: Date.now()};
        sessions = [...sessions, sessionObj];
        //console.log(`login ${JSON.stringify(sessionObj)}`);
        return sessionObj;
    }
    else 
    {
        throw 'password not matched';
    }
}