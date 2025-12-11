// 1. Persiapan: Import paket Express dan atur port
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware: Mengizinkan aplikasi untuk membaca data JSON yang dikirim dalam request body
app.use(express.json());

// 2. Contoh Data: Array mahasiswa sebagai data awal
// Data disimpan di memori server dan akan direset setiap kali server di-restart
let mahasiswa = [
    { nim: '123', nama: 'Alice' },
    { nim: '456', nama: 'Bob' },
    // Anda bisa menambahkan data lain di sini jika perlu
];

// --- 3. Perancangan Endpoint API ---

// A. Endpoint: Mendapatkan Semua Mahasiswa (Menampilkan Semua Mahasiswa)
// Method: GET /mahasiswa
app.get('/mahasiswa', (req, res) => {
    console.log('GET /mahasiswa diakses');
    // Mengembalikan array mahasiswa
    res.status(200).json(mahasiswa);
});

// B. Endpoint: Menambahkan Mahasiswa Baru
// Method: POST /mahasiswa
app.post('/mahasiswa', (req, res) => {
    const newStudent = req.body; // Data mahasiswa baru dari body permintaan
    
    // Validasi sederhana: Pastikan nim dan nama ada
    if (!newStudent.nim || !newStudent.nama) {
        return res.status(400).json({ 
            message: 'NIM dan Nama harus disediakan dalam body request.' 
        });
    }

    // Cek duplikasi NIM
    const isDuplicate = mahasiswa.some(student => student.nim === newStudent.nim);
    if (isDuplicate) {
        return res.status(409).json({ 
            message: `Mahasiswa dengan NIM ${newStudent.nim} sudah ada.` 
        });
    }
    
    // Tambahkan data baru ke array
    mahasiswa.push(newStudent);
    
    // Kirim respons sukses (201 Created)
    res.status(201).json({ 
        message: 'Mahasiswa baru berhasil ditambahkan.', 
        data: newStudent 
    });
});

// C. Endpoint: Menghapus Mahasiswa Berdasarkan NIM
// Method: DELETE /mahasiswa/:nim
app.delete('/mahasiswa/:nim', (req, res) => {
    // Mengambil nilai 'nim' dari URL parameter
    const nimToDelete = req.params.nim; 

    // Cari indeks mahasiswa yang akan dihapus
    const initialLength = mahasiswa.length;
    
    // Filter array: buat array baru yang tidak menyertakan mahasiswa dengan NIM yang diminta
    mahasiswa = mahasiswa.filter(student => student.nim !== nimToDelete);
    
    // Cek apakah ada data yang berhasil dihapus (panjang array berkurang)
    if (mahasiswa.length < initialLength) {
        res.status(200).json({ 
            message: `Mahasiswa dengan NIM ${nimToDelete} berhasil dihapus.` 
        });
    } else {
        // Jika panjang array tidak berubah, berarti NIM tidak ditemukan
        res.status(404).json({ 
            message: `Mahasiswa dengan NIM ${nimToDelete} tidak ditemukan.` 
        });
    }
});


// 4. Jalankan Server
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    console.log('Siap untuk menerima request GET, POST, dan DELETE pada endpoint /mahasiswa');
});