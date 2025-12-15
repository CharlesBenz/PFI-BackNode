//import jwt from 'jsonwebtoken';
//Prueba 1
/*import { configDotenv } from 'dotenv';
configDotenv()*/

/*
//Secret key harcodeado, es una mala práctica
const secret_key = process.env.JWT_SECRET_KEY || "asdfg12345";
console.log(secret_key)

export const generateToken = (userData) => {
const user = {id: userData.id, email: userData.email};
const expiration = { expiresIn: '1h' };
//Prueba 2
//return jwt.sign(user, secret_key, expiration);
}*/

import jwt from 'jsonwebtoken';
import { configDotenv } from 'dotenv';

configDotenv();

const secret_key = process.env.JWT_SECRET_KEY || "asdfg12345";

export const generateToken = (userData) => {
    console.log("SECRET KEY EN generateToken:", secret_key);
    console.log("USER DATA:", userData);

    const user = { id: userData.id, email: userData.email };
    const expiration = { expiresIn: '1h' };

    try {
        const token = jwt.sign(user, secret_key, expiration);
        console.log("TOKEN GENERADO DESDE generateToken:", token);
        return token;
    } catch (e) {
        console.log("ERROR FIRMANDO TOKEN:", e);
        return null;
    }
};
