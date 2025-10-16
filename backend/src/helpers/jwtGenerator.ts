import jwt from 'jsonwebtoken';

type Payload= {
    id: string;
}

const  JWT_SECRET = process.env.SECRET as string;
const EXPIRES_IN = '12h';

const generateToken = (payload: Payload): string =>{
    return jwt.sign(payload, JWT_SECRET, {expiresIn: EXPIRES_IN});
};

const verifyToken = (token: string): Payload | null => {
    try {
        return jwt.verify(token, JWT_SECRET) as Payload;
    } catch (error) {
        return null;
    }
};

export { generateToken, verifyToken };
