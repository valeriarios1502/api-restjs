const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

// 📌 GET - obtener todos los estudiantes
app.get('/students', (req, res) => {
    db.all("SELECT * FROM students", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// 📌 GET - obtener un estudiante por id
app.get('/students/:id', (req, res) => {
    const { id } = req.params;

    db.get("SELECT * FROM students WHERE id = ?", [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: "No encontrado" });

        res.json(row);
    });
});

// 📌 POST - crear estudiante
app.post('/students', (req, res) => {
    const { name, age } = req.body;

    db.run(
        "INSERT INTO students (name, age) VALUES (?, ?)",
        [name, age],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });

            res.json({
                id: this.lastID,
                name,
                age
            });
        }
    );
});

// 📌 PUT - actualizar estudiante
app.put('/students/:id', (req, res) => {
    const { id } = req.params;
    const { name, age } = req.body;

    db.run(
        "UPDATE students SET name = ?, age = ? WHERE id = ?",
        [name, age, id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });

            res.json({ updated: this.changes });
        }
    );
});

// 📌 DELETE - eliminar estudiante
app.delete('/students/:id', (req, res) => {
    const { id } = req.params;

    db.run("DELETE FROM students WHERE id = ?", [id], function (err) {
        if (err) return res.status(500).json({ error: err.message });

        res.json({ deleted: this.changes });
    });
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});