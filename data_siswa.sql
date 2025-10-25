CREATE DATABASE IF NOT EXISTS data_siswa;
USE data_siswa;

CREATE TABLE siswa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_siswa VARCHAR(10) NOT NULL,
  nama_siswa VARCHAR(100) NOT NULL,
  alamat_siswa VARCHAR(150) NOT NULL,
  tgl_siswa DATE NOT NULL,
  jurusan_siswa VARCHAR(50) NOT NULL
);
