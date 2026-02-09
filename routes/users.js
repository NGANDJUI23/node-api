const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET /users - lister tous les utilisateurs
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, username, email, created_at FROM users ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// POST /users - ajouter un nouvel utilisateur
router.post("/", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation des champs
    if (!username || !email || !password) {
      return res.status(400).json({ error: "Les champs username, email et password sont requis" });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await pool.query("SELECT id FROM users WHERE email = $1 OR username = $2", [email, username]);
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: "Cet email ou username existe déjà" });
    }

    // Insérer le nouvel utilisateur (à vous de hasher le password si nécessaire)
    const result = await pool.query(
      "INSERT INTO users (username, email, password, created_at) VALUES ($1, $2, $3, NOW()) RETURNING id, username, email, created_at",
      [username, email, password]
    );

    res.status(201).json({ message: "Utilisateur créé avec succès", user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
