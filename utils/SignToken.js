import jwt from 'jsonwebtoken';
const secret = "🪙";
const expiration = '2h';

function SignToken ({ username, _id }) 
{
    const payload = { username, _id };
    return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
}