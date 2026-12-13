// =================================================================
// 🚀 TASKFLOW - Görev ve Proje Yönetim Sistemi REST API
// Node.js Backend Programlama — Bitirme Projesi (2026)
// Geliştirici: Erdem Ekşi
// =================================================================

const express = require("express");
const app = express();
const PORT = 3000;

// -----------------------------------------------------------------
// 1. MIDDLEWARE KATMANI
// -----------------------------------------------------------------

// Gelen JSON kargo paketlerini otomatik açan middleware:
app.use(express.json());

// Temel Middleware: LOGGER (Zorunlu Aşama 03 Gereksinimi - 15 Puan)
// Gelen her isteğin zaman damgasını, metodunu ve URL'ini kaydeder:
app.use((req, res, next) => {
    const zaman = new Date().toLocaleString("tr-TR");
    console.log(`[LOG - ${zaman}] Metot: ${req.method} | Endpoint: ${req.url}`);
    next(); // İstegi sıradaki rotaya ilet
});

// -----------------------------------------------------------------
// 2. VERİ MODELİ (Hafızada Tutulan Görev Listesi)
// -----------------------------------------------------------------
let tasks = [
    {
        id: 1,
        title: "Sunucu Altyapısını Kur",
        description: "Node.js ve Express ile REST API iskeleti oluşturulacak.",
        priority: "high",        // 'low' | 'medium' | 'high'
        status: "completed",     // 'pending' | 'in_progress' | 'completed'
        assignee: "Erdem",
        createdAt: "30.11.2026 10:00:00"
    },
    {
        id: 2,
        title: "API Mimarisi ve Rotalar",
        description: "CRUD operasyonları ve endpoint testleri tamamlanacak.",
        priority: "high",
        status: "in_progress",
        assignee: "Musa",
        createdAt: "30.11.2026 11:30:00"
    },
    {
        id: 3,
        title: "Postman Dokümantasyonu",
        description: "Test senaryoları ve ekran görüntüleri hazırlanacak.",
        priority: "medium",
        status: "pending",
        assignee: "Zeynep",
        createdAt: "30.11.2026 13:00:00"
    }
];

// =================================================================
// 3. ROUTING & CRUD OPERASYONLARI (Zorunlu 30 Puan)
// =================================================================

// 🚪 ANA SAYFA (Karşılama Rotası)
// GET /
app.get("/", (req, res) => {
    res.status(200).json({
        proje: "TASKFLOW — Görev ve Proje Yönetim Sistemi REST API",
        gelistirici: "Erdem Ekşi",
        durum: "Sunucu sorunsuz çalışıyor 🚀",
        kullanilabilirUclar: [
            "GET /tasks",
            "GET /tasks/:id",
            "POST /tasks",
            "PUT /tasks/:id",
            "DELETE /tasks/:id",
            "GET /tasks/search?keyword=API",
            "GET /reports/summary"
        ]
    });
});

// 🚪 1. GÖREV LİSTELEME (Tüm görevler + İsteğe bağlı Filtreleme)
// GET /tasks
// GET /tasks?status=completed
// GET /tasks?priority=high
app.get("/tasks", (req, res) => {
    const { status, priority } = req.query;
    let sonuc = tasks;

    // Filtreleme parametreleri varsa süzgeçten geçir:
    if (status) {
        sonuc = sonuc.filter(t => t.status === status);
    }
    if (priority) {
        sonuc = sonuc.filter(t => t.priority === priority);
    }

    res.status(200).json({
        basarili: true,
        toplamGorev: sonuc.length,
        gorevler: sonuc
    });
});

// 🚪 2. GÖREV ARAMA (İsteğe Bağlı Pratik 1 - Kelimeye göre ara)
// GET /tasks/search?keyword=Sunucu
app.get("/tasks/search", (req, res) => {
    const { keyword } = req.query;

    if (!keyword) {
        return res.status(400).json({
            basarili: false,
            mesaj: "Arama yapmak için bir 'keyword' parametresi girmelisiniz!"
        });
    }

    const eslesenler = tasks.filter(t =>
        t.title.toLowerCase().includes(keyword.toLowerCase()) ||
        t.description.toLowerCase().includes(keyword.toLowerCase())
    );

    res.status(200).json({
        basarili: true,
        aramaKelimesi: keyword,
        bulunanAdet: eslesenler.length,
        sonuclar: eslesenler
    });
});

// 🚪 3. GÖREV DETAYI (ID ile tek görev getir)
// GET /tasks/:id
app.get("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            basarili: false,
            mesaj: `Hata: ${taskId} numaralı görev bulunamadı!`
        });
    }

    res.status(200).json({
        basarili: true,
        gorev: task
    });
});

// 🚪 4. GÖREV EKLEME (Yeni görev oluştur - POST)
// POST /tasks
app.post("/tasks", (req, res) => {
    const { title, description, priority, assignee } = req.body;

    // Validation (Zorunlu alan kontrolü):
    if (!title || !assignee) {
        return res.status(400).json({
            basarili: false,
            mesaj: "Hata: 'title' (başlık) ve 'assignee' (sorumlu kişi) alanları zorunludur!"
        });
    }

    // Yeni görevin otomatik ID ve tarih atanması:
    const yeniId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;
    const yeniGorev = {
        id: yeniId,
        title: title,
        description: description || "Açıklama belirtilmedi.",
        priority: priority || "medium",
        status: "pending", // Varsayılan durum: bekliyor
        assignee: assignee,
        createdAt: new Date().toLocaleString("tr-TR")
    };

    tasks.push(yeniGorev);

    res.status(201).json({
        basarili: true,
        mesaj: "Görev başarıyla oluşturuldu!",
        gorev: yeniGorev
    });
});

// 🚪 5. GÖREV GÜNCELLEME (Bilgileri veya durumu güncelle - PUT)
// PUT /tasks/:id
app.put("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            basarili: false,
            mesaj: `Hata: Güncellenecek ${taskId} numaralı görev bulunamadı!`
        });
    }

    // Gönderilen yeni değerleri güncelle (gönderilmediyse eski değerini koru):
    task.title = req.body.title !== undefined ? req.body.title : task.title;
    task.description = req.body.description !== undefined ? req.body.description : task.description;
    task.priority = req.body.priority !== undefined ? req.body.priority : task.priority;
    task.status = req.body.status !== undefined ? req.body.status : task.status;
    task.assignee = req.body.assignee !== undefined ? req.body.assignee : task.assignee;

    res.status(200).json({
        basarili: true,
        mesaj: "Görev başarıyla güncellendi!",
        guncelGorev: task
    });
});

// 🚪 6. GÖREV SİLME (Sistemden kaldır - DELETE)
// DELETE /tasks/:id
app.delete("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const index = tasks.findIndex(t => t.id === taskId);

    if (index === -1) {
        return res.status(404).json({
            basarili: false,
            mesaj: `Hata: Silinecek ${taskId} numaralı görev bulunamadı!`
        });
    }

    const silinen = tasks.splice(index, 1);

    res.status(200).json({
        basarili: true,
        mesaj: "Görev başarıyla sistemden silindi!",
        silinenGorev: silinen[0]
    });
});

// =================================================================
// 4. RAPORLAMA SERVİSİ (İsteğe Bağlı Pratik 3 - Bonus Özellik!)
// =================================================================

// GET /reports/summary
app.get("/reports/summary", (req, res) => {
    const toplam = tasks.length;
    const tamamlanan = tasks.filter(t => t.status === "completed").length;
    const bekleyen = tasks.filter(t => t.status === "pending").length;
    const devamEden = tasks.filter(t => t.status === "in_progress").length;

    res.status(200).json({
        basarili: true,
        raporTarihi: new Date().toLocaleString("tr-TR"),
        toplamGorev: toplam,
        istatistik: {
            tamamlanan: tamamlanan,
            bekleyen: bekleyen,
            devamEden: devamEden
        }
    });
});

// =================================================================
// 5. SUNUCUYU BAŞLAT
// =================================================================
app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 TASKFLOW API Sunucusu http://localhost:${PORT} adresinde hazır!`);
    console.log(`👉 Görevleri görmek için: http://localhost:${PORT}/tasks`);
    console.log(`👉 Raporu görmek için: http://localhost:${PORT}/reports/summary`);
    console.log(`======================================================\n`);
});
