const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Guarda a quantidade de visitantes enquanto o servidor estiver ligado
let visitas = 0;
const visitantes = new Set();

app.use(cookieParser());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/visit", (req, res) => {
    let visitorId = req.cookies.visitor_id;

    if (!visitorId) {
        visitorId = Math.random().toString(36).substring(2) + Date.now();

        res.cookie("visitor_id", visitorId, {
            maxAge: 1000 * 60 * 60 * 24 * 365,
            httpOnly: true
        });
    }

    if (!visitantes.has(visitorId)) {
        visitantes.add(visitorId);
        visitas++;
    }

    res.json({
        total: visitas
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});