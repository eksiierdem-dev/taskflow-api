# 🚀 TASKFLOW — Görev ve Proje Yönetim Sistemi REST API

**Node.js ile Backend Programlama — Bitirme Projesi (2026)**  
**Geliştirici:** Erdem Ekşi  

---

## 📌 1. Proje Hakkında (Projenin Amacı)

**TASKFLOW**, yazılım ekiplerinin proje içindeki görev dağılımlarını, işlerin önceliklerini (`priority`) ve tamamlanma durumlarını (`status`) merkezi bir sistem üzerinden yönetmelerini sağlayan modern ve ölçeklenebilir bir **RESTful API** projesidir.

Bu proje, 5 günlük Node.js Backend Eğitimi bitirme projesi kapsamında tüm zorunlu isterleri (CRUD, Logger Middleware, Routing) ve isteğe bağlı ileri seviye pratikleri (Filtreleme, Arama, Raporlama) eksiksiz içermektedir.

---

## 🛠️ 2. Kullanılan Teknolojiler

* **Çalışma Ortamı:** Node.js (v20+)
* **Web Framework:** Express.js (v5+)
* **Mimari:** RESTful API Mimarisi
* **Veri Formatı:** JSON (JavaScript Object Notation)
* **Test Aracı:** Postman

---

## 🚀 3. Kurulum ve Çalıştırma Kılavuzu (README)

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları sırasıyla uygulayın:

### 1. Bağımlılıkları Yükleyin:
Proje dizinindeyken terminali açın ve gerekli paketleri indirin:
```bash
npm install
```

### 2. Sunucuyu Başlatın:
Geliştirme modunda otomatik yeniden başlatma (watch mode) ile sunucuyu çalıştırın:
```bash
node --watch server.js
```
*(Veya standart çalıştırma: `node server.js`)*

Sunucu başarıyla başladığında konsolda şu çıktıyı göreceksiniz:
```text
======================================================
🚀 TASKFLOW API Sunucusu http://localhost:3000 adresinde hazır!
👉 Görevleri görmek için: http://localhost:3000/tasks
👉 Raporu görmek için: http://localhost:3000/reports/summary
======================================================
```

---

## 📡 4. API Endpoint (Uç Nokta) Dokümantasyonu

Tüm istekler ve yanıtlar `application/json` formatındadır.

### 📋 Görev İşlemleri (CRUD)

| Metot | Endpoint | Açıklama | Başarı Kodu |
| :--- | :--- | :--- | :---: |
| **`GET`** | `/tasks` | Tüm görevleri listeler (Filtreleme destekler) | `200 OK` |
| **`GET`** | `/tasks/:id` | Belirtilen ID'ye sahip görevin detayını getirir | `200 OK` / `404` |
| **`POST`** | `/tasks` | Yeni bir görev oluşturur ve sisteme kaydeder | `201 Created` |
| **`PUT`** | `/tasks/:id` | Görevin bilgilerini veya durumunu günceller | `200 OK` / `404` |
| **`DELETE`** | `/tasks/:id` | Görevi sistemden siler | `200 OK` / `404` |

---

### 🔍 Gelişmiş Özellikler (İsteğe Bağlı Pratikler)

| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| **`GET`** | `/tasks?status=completed` | Sadece tamamlanan görevleri filtreler |
| **`GET`** | `/tasks?priority=high` | Sadece acil olan görevleri filtreler |
| **`GET`** | `/tasks/search?keyword=Sunucu` | Başlık veya açıklamada kelime araması yapar |
| **`GET`** | `/reports/summary` | Şirketin genel görev istatistik raporunu döner |

---

## 📬 5. Örnek İstek ve Yanıtlar (Postman Kılavuzu)

### 1. Yeni Görev Ekleme (`POST /tasks`)
**Request Body (JSON):**
```json
{
  "title": "Veritabanı Yedekleme",
  "description": "Haftalık sunucu yedekleri alınacak.",
  "priority": "high",
  "assignee": "Erdem"
}
```

**Response (201 Created):**
```json
{
  "basarili": true,
  "mesaj": "Görev başarıyla oluşturuldu!",
  "gorev": {
    "id": 4,
    "title": "Veritabanı Yedekleme",
    "description": "Haftalık sunucu yedekleri alınacak.",
    "priority": "high",
    "status": "pending",
    "assignee": "Erdem",
    "createdAt": "30.11.2026 14:00:00"
  }
}
```

---

### 2. Görev Güncelleme (`PUT /tasks/1`)
**Request Body (JSON):**
```json
{
  "status": "completed",
  "priority": "medium"
}
```

**Response (200 OK):**
```json
{
  "basarili": true,
  "mesaj": "Görev başarıyla güncellendi!",
  "guncelGorev": {
    "id": 1,
    "status": "completed",
    "priority": "medium"
  }
}
```

---

### 3. Genel Rapor Servisi (`GET /reports/summary`)
**Response (200 OK):**
```json
{
  "basarili": true,
  "raporTarihi": "30.11.2026 14:30:00",
  "toplamGorev": 3,
  "istatistik": {
    "tamamlanan": 1,
    "bekleyen": 1,
    "devamEden": 1
  }
}
```

---

## 🛡️ 6. Middleware Mimarisi

* **`express.json()`:** Gelen JSON yüklerini `req.body` olarak çözer.
* **Logger Middleware:** Gelen her API isteğini zaman damgası, HTTP metodu ve adresiyle konsola kayıt altına alır:
  ```text
  [LOG - 30.11.2026 14:15:20] Metot: GET | Endpoint: /tasks
  ```
