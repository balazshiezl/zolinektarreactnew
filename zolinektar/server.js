import express from "express";
import multer from "multer";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// 📂 uploads mappa ellenőrzése
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// 📂 users.json fájl a felhasználóknak
const USERS_FILE = path.join(__dirname, "users.json");
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, "[]");
}

const JWT_SECRET = "nagyonTitkosKulcs123"; // 🔐 Ezt .env-ben érdemes tárolni!

// ======================================
// 📸 KÉPFELTÖLTÉS
// ======================================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// statikus kiszolgálás
app.use("/uploads", express.static(uploadDir));

// kép feltöltése
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({ imageUrl: `/uploads/${req.file.filename}` });
});

// ======================================
// 👤 FELHASZNÁLÓ KEZELÉS
// ======================================

// Regisztráció
app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  const users = JSON.parse(fs.readFileSync(USERS_FILE));

  if (users.find((u) => u.email === email)) {
    return res.status(400).json({ error: "Ez az email már regisztrálva van." });
  }

  const hashed = await bcrypt.hash(password, 10);
  const newUser = {
    id: Date.now(),
    username,
    email,
    password: hashed,
    isAdmin: false, // alapból mindenki sima user
  };

  users.push(newUser);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  res.json({ message: "Sikeres regisztráció!" });
});

// Bejelentkezés
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const users = JSON.parse(fs.readFileSync(USERS_FILE));
  const user = users.find((u) => u.email === email);

  if (!user) return res.status(400).json({ error: "Hibás email/jelszó." });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ error: "Hibás email/jelszó." });

  const token = jwt.sign(
    { id: user.id, email: user.email, isAdmin: user.isAdmin },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ message: "Sikeres bejelentkezés!", token, isAdmin: user.isAdmin });
});

// ======================================
// 🔒 MIDDLEWARE
// ======================================

// Token ellenőrzés
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "Nincs token." });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(403).json({ error: "Érvénytelen token." });
  }
}

// Admin ellenőrzés
function adminMiddleware(req, res, next) {
  if (!req.user.isAdmin) {
    return res.status(403).json({ error: "Nincs admin jogosultság." });
  }
  next();
}

// ======================================
// 🌐 VÉDETT ÚTVONALAK
// ======================================

// sima védelem teszt
app.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "Ez egy védett tartalom.", user: req.user });
});

// admin-only
app.get("/admin/data", authMiddleware, adminMiddleware, (req, res) => {
  res.json({ message: "Üdv Admin, itt az admin tartalom." });
});

app.listen(4000, () =>
  console.log("✅ Backend fut a http://localhost:4000")
);
