/**
 * SIGAP HUMAS - LAPAS KELAS III RANGKASBITUNG
 * Backend Core Script (code.gs) - Database Cloud Persisten Lintas Perangkat
 */

function doGet() {
  return HtmlService.createTemplateFromFile('index')
      .evaluate()
      .setTitle('SIGAP HUMAS - Lapas Kelas III Rangkasbitung')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// 1. MENGAMBIL SEMUA DATA DARI CLOUD SERVER SECARA REAL-TIME
function ambilDataServerCloud() {
  var serverProperties = PropertiesService.getScriptProperties();
  var masterArsip = serverProperties.getProperty('DATABASE_SIGAP_ARSIP');
  var masterNotes = serverProperties.getProperty('DATABASE_SIGAP_NOTES');
  var masterBerita = serverProperties.getProperty('DATABASE_SIGAP_BERITA');
  
  return {
    arsip: masterArsip ? JSON.parse(masterArsip) : [],
    notes: masterNotes ? JSON.parse(masterNotes) : [],
    berita: masterBerita ? JSON.parse(masterBerita) : []
  };
}

// 2. SIMPAN ARSIP BARU (PERMANEN LINTAS PERANGKAT)
function simpanArsipKeCloud(objekBaru) {
  var serverProperties = PropertiesService.getScriptProperties();
  var dataLamaString = serverProperties.getProperty('DATABASE_SIGAP_ARSIP');
  var dataLama = dataLamaString ? JSON.parse(dataLamaString) : [];
  
  objekBaru.id = "ARSIP-" + Date.now();
  objekBaru.linkDrive = "https://drive.google.com/drive/folders/1pxic8hao0quppiMWujD0OL8FsV4kjeD7?usp=sharing";
  
  dataLama.unshift(objekBaru);
  serverProperties.setProperty('DATABASE_SIGAP_ARSIP', JSON.stringify(dataLama));
  return { success: true, data: dataLama };
}

// 3. HAPUS ARSIP (KHUSUS ADMIN)
function hapusArsipDiCloud(idArsip) {
  var serverProperties = PropertiesService.getScriptProperties();
  var dataLamaString = serverProperties.getProperty('DATABASE_SIGAP_ARSIP');
  var dataLama = dataLamaString ? JSON.parse(dataLamaString) : [];
  
  var dataHasilFilter = dataLama.filter(function(item) { return item.id !== idArsip; });
  serverProperties.setProperty('DATABASE_SIGAP_ARSIP', JSON.stringify(dataHasilFilter));
  return { success: true, data: dataHasilFilter };
}

// 4. SIMPAN AGENDA KALENDER & KIRIM NOTIFIKASI EMAIL
function simpanNotesKeCloud(arrayNotesBaru, catatanBaruText) {
  var serverProperties = PropertiesService.getScriptProperties();
  serverProperties.setProperty('DATABASE_SIGAP_NOTES', JSON.stringify(arrayNotesBaru));
  
  // Kirim email notifikasi otomatis jika ada catatan baru dimasukkan
  if (catatanBaruText) {
    try {
      var emailTujuan = "humasmaganglapas@gmail.com";
      var subjek = "[PENGINGAT AGENDA] SIGAP HUMAS LAPAS RANGKASBITUNG";
      var pesanHtml = `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #0B2545; border-radius: 10px;">
          <h2 style="color: #0B2545;">Notifikasi Agenda Baru Kehumasan</h2>
          <p>Halo Tim Humas,</p>
          <p>Sebuah catatan kegiatan/agenda baru telah ditambahkan ke sistem <strong>SIGAP HUMAS</strong>:</p>
          <blockquote style="background: #f4f4f4; padding: 15px; border-left: 5px solid #EEB902; margin: 15px 0;">
            "${catatanBaruText}"
          </blockquote>
          <p style="font-size: 11px; color: #777;">Sistem Pengarsipan Digital - Lapas Kelas III Rangkasbitung @2026</p>
        </div>
      `;
      GmailApp.sendEmail(emailTujuan, subjek, "", { htmlBody: pesanHtml });
    } catch (e) {
      Logger.log("Gagal mengirim email: " + e.toString());
    }
  }
  return { success: true };
}

// 5. MANAJEMEN BERITA DAN KEGIATAN (TIER I, II, III)
function simpanBeritaKeCloud(objekBeritaBaru) {
  var serverProperties = PropertiesService.getScriptProperties();
  var dataLamaString = serverProperties.getProperty('DATABASE_SIGAP_BERITA');
  var dataLama = dataLamaString ? JSON.parse(dataLamaString) : [];
  
  objekBeritaBaru.id = "BERITA-" + Date.now();
  dataLama.unshift(objekBeritaBaru);
  serverProperties.setProperty('DATABASE_SIGAP_BERITA', JSON.stringify(dataLama));
  return { success: true, data: dataLama };
}

function hapusBeritaDiCloud(idBerita) {
  var serverProperties = PropertiesService.getScriptProperties();
  var dataLamaString = serverProperties.getProperty('DATABASE_SIGAP_BERITA');
  var dataLama = dataLamaString ? JSON.parse(dataLamaString) : [];
  
  var dataHasilFilter = dataLama.filter(function(item) { return item.id !== idBerita; });
  serverProperties.setProperty('DATABASE_SIGAP_BERITA', JSON.stringify(dataHasilFilter));
  return { success: true, data: dataHasilFilter };
}
