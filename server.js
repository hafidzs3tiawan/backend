// backend/server.js
import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Koneksi Database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345", // dari kamu
  database: "data_siswa",
});

db.connect((err) => {
  if (err) {
    console.error("Koneksi database gagal:", err.message);
    return;
  }
  console.log("Terhubung ke database MySQL (data_siswa)");
});

// ====================== //
//        ROUTES          //
// ====================== //

//Ambil semua data siswa
app.get("/api/siswa", (req, res) => {
  const query = "SELECT * FROM siswa ORDER BY id DESC";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

//Ambil data siswa berdasarkan ID
app.get("/api/siswa", (req, res) => {
  const query = "SELECT id, kode_siswa, nama_siswa, alamat_siswa, DATE(tgl_siswa) AS tgl_siswa, jurusan_siswa FROM siswa ORDER BY id DESC";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


//Tambah data siswa baru
app.post("/api/siswa", (req, res) => {
  const { nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa } = req.body;

  if (!nama_siswa || !alamat_siswa || !tgl_siswa || !jurusan_siswa) {
    return res.status(400).json({ error: "Semua kolom wajib diisi" });
  }

  // potong bagian waktu kalau ada "T"
  const tanggal = tgl_siswa.split("T")[0];

  const getLastId = "SELECT MAX(id) AS maxid FROM siswa";
  db.query(getLastId, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const nextId = (rows[0].maxid || 0) + 1;
    const kode_siswa = "S" + String(nextId).padStart(3, "0");

    const query = `
      INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      query,
      [kode_siswa, nama_siswa, alamat_siswa, tanggal, jurusan_siswa],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Data siswa berhasil ditambahkan" });
      }
    );
  });
});


//Update data siswa
app.put("/api/siswa/:id", (req, res) => {
  const { nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa } = req.body;

  if (!nama_siswa || !alamat_siswa || !tgl_siswa || !jurusan_siswa) {
    return res.status(400).json({ error: "Semua kolom wajib diisi" });
  }

  const query = `
    UPDATE siswa 
    SET nama_siswa = ?, alamat_siswa = ?, tgl_siswa = ?, jurusan_siswa = ?
    WHERE id = ?
  `;

  db.query(
    query,
    [nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa, req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Data siswa berhasil diperbarui" });
    }
  );
});

//Hapus data siswa
app.delete("/api/siswa/:id", (req, res) => {
  const query = "DELETE FROM siswa WHERE id = ?";
  db.query(query, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Data siswa berhasil dihapus" });
  });
});

// ====================== //
//       SERVER START     //
// ====================== //
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
