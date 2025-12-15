import express from "express";
import cors from "cors";
import rutasProductos from "./src/routes/products.routes.js"
import rutasLog from "./src/routes/auth.routes.js"
import { authentication } from "./src/middleware/authentication.js"
//Prueba 1
import 'dotenv/config'

const app = express();
const PORT = process.env.PORT || 3000;

//Configuración de cors
/*const corsConfig = {
    origin: ['http://localhost:3000', 'https://midominio.com'], //Dominios permitidos
	methods: ['GET', 'POST', 'PUT', 'DELETE'],		            //Métodos permitidos
	allowedHeaders: ['Content-Type', 'Authorization'],	        //Headers permitidos
	exposedHeaders: ['Content-Length'],			                //Headers visibles al cliente
	credentials: true,					                        //Habilitar credenciales
	maxAge: 600,						                        //Caché preflight
	optionsSuccessStatus: 204				                    //Respuesta preflight exitosa
}*/

const corsConfig = {
    origin: function (origin, callback) {
        const allowedOrigins = [
            'http://localhost:3000',
            'https://midominio.com'
        ];

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);  // permitir
        } else {
            callback(new Error('No permitido por CORS')); // bloquear
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
};


const objeto = {
    clave : "valor"
}

app.use(cors(corsConfig));
app.use(express.json());

// 🔹 Rutas públicas (sin authentication)
app.use("/api", rutasLog);

// 🔹 Rutas protegidas (solo estas usan authentication)
app.use("/api", authentication, rutasProductos);

app.use((req, res, next) => {
    console.log(`Datos received at: ${req.method} ${req.url}`);
    next();
});

app.use((req, res, next) => {
    res.status(404).send('Recurso no encontrado o ruta inválida');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

