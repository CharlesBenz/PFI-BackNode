import jwt from 'jsonwebtoken';
import 'dotenv/config';
const secret_key = process.env.JWT_SECRET_KEY || "asdfg12345"

//Middleware para verificar el token JWT
/*export const authentication = (req, res, next) => {
	const token = req.headers['authorization'].split(" ")[1];
	if (!token) return res.sendStatus(401);
	jwt.verify(token, secret_key, (err) => {
		if (err) return res.sendStatus(403);
		next ();
	});
}*/

/*
export const authentication = (req, res, next) => {
	const authHeader = req.headers['authorization'];

	if (!authHeader) {
		return res.status(401).json({ error: "Missing Authorization header" });
	}

	const token = authHeader.split(" ")[1];

	if (!token) {
		return res.status(401).json({ error: "Token missing in Authorization header" });
	}

	jwt.verify(token, secret_key, (err) => {
		if (err) return res.sendStatus(403);
		next();
	});
}
	*/

//Prueba 1
export const authentication = (req, res, next) => {
	const authHeader = req.headers.authorization;

	if (!authHeader) {
		return res.status(401).json({ error: "Missing Authorization header" });
	}

	const parts = authHeader.split(" ");

	if (parts.length !== 2 || parts[0] !== "Bearer") {
		return res.status(400).json({ error: "Invalid Authorization format. Use: Bearer <token>" });
	}

	const token = parts[1];

	if (!token || token === "" || token === "null" || token === "undefined") {
		return res.status(401).json({ error: "Token not provided" });
	}

	jwt.verify(token, secret_key, (err) => {
		if (err) {
			return res.status(403).json({ error: "Invalid token" });
		}
		next();
	});
};



