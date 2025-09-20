import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // parse JSON bodies
app.use(express.static(path.join(__dirname, "public"))); // serve ./public

// In-memory store for recipes
const recipes = [];

// Validation function
function validateRecipe({ title, ingredients, instructions, cookTime }) {
  if (!title || !ingredients || !instructions || !cookTime) {
    return { ok: false, msg: "Missing required fields (title, ingredients, instructions, cookTime)." };
  }
  return { ok: true };
}

// Example route
app.get("/api/data", (req, res) => {
  res.json({ message: "Hello from the API!" });
});

// Dummy data route
app.get("/getdata", (req, res) => {
  res.json([
    { id: 1, title: "Alice" },
    { id: 2, title: "Bob" }
  ]);
});

// POST /recipes - add new recipe
app.post("/recipes", (req, res) => {
  const { title, ingredients, instructions, cookTime, status } = req.body;

  const v = validateRecipe({ title, ingredients, instructions, cookTime });
  if (!v.ok) return res.status(400).json({ error: v.msg });

  const newRecipe = {
    id: uuidv4(),
    title: String(title).trim(),
    ingredients: String(ingredients).trim(),
    instructions: String(instructions).trim(),
    cookTime: String(cookTime).trim(),
    status: status ? String(status).trim() : "active",
    createdAt: new Date().toISOString()
  };

  recipes.push(newRecipe);
  return res.status(201).json({ message: "Recipe added", recipe: newRecipe });
});

// GET /recipes - return all recipes
app.get("/recipes", (req, res) => {
  res.json({ recipes });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});