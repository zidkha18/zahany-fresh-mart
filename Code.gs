/* ============================================================
   ZAHANY FRESH MART – Google Apps Script (backend Google Sheet)
   1. Buka Google Sheet baru > Extensions > Apps Script
   2. Padam kod asal, tampal SEMUA kod ini, Save
   3. Pilih fungsi "pasang" di atas, tekan Run (benarkan akses)
   4. Deploy > New deployment > Web app
        Execute as: Me   |   Who has access: Anyone
   5. Salin URL Web App ke config.js (SCRIPT_URL)
   Kod staf asal: 1234  (tukar dalam tab "Tetapan")
   ============================================================ */

const TZ = 'Asia/Kuala_Lumpur';
const SHEETS = {
  Produk:   ['kod','nama','unit','hargaAwam','hargaRestoran','hargaPeniaga','pilihan','aktif'],
  Tempahan: ['id','masaDibuat','status','tarikh','masa','nama','tel','syarikat','jenis','jenisNama','cara','alamat','sumber','catatan','itemsTeks','anggaran','cajHantar','dijual','items'],
  Beli:     ['id','tarikh','pembekal','ekor','kgHidup','hargaKg','kosLain','jumlah','bayar','catatan'],
  Proses:   ['id','tarikh','ekor','kgHidup','kgProses','mati','kosProses','catatan'],
  Jual:     ['id','tarikh','pelanggan','jenis','produk','pilihan','qty','unit','harga','jumlah','bayar','tempahanId','catatan'],
  Tetapan:  ['kunci','nilai']
};
const DATA_SHEETS = ['Tempahan','Beli','Proses','Jual'];

const PRODUK_AWAL = [
  ['P01','Ayam bulat (proses)','kg',10.5,9.9,9.6,'Bulat,Potong 4,Potong 8,Potong 12,Potong 14,Potong 16','Ya'],
  ['P02','Ayam kampung (proses)','kg',19,17.5,17,'Bulat,Potong 4,Potong 8,Potong 12','Ya'],
  ['P03','Ayam tua / pencen','kg',9,8.5,8.2,'Bulat,Potong 8,Potong 12','Ya'],
  ['P04','Ayam golek (2 ekor/kg)','ekor',14,13,12.5,'','Ya'],
  ['P05','Isi dada (tanpa tulang)','kg',16,14.8,14.5,'Berkulit,Tanpa kulit,Potong dadu,Hiris nipis','Ya'],
  ['P06','Isi peha (tanpa tulang)','kg',17,15.8,15.5,'Berkulit,Tanpa kulit,Potong dadu','Ya'],
  ['P07','Dada bertulang','kg',12,11.2,11,'','Ya'],
  ['P08','Peha penuh','kg',12.5,11.8,11.5,'Penuh,Potong 2','Ya'],
  ['P09','Drumstick','kg',13,12.2,12,'','Ya'],
  ['P10','Kepak penuh','kg',14,13.2,13,'Penuh,Potong 3','Ya'],
  ['P11','Kepak tengah','kg',18,16.8,16.5,'','Ya'],
  ['P12','Ceker / kaki','kg',7,6.3,6,'Biasa,Buang kuku','Ya'],
  ['P13','Kepala & leher','kg',3.5,3,2.8,'','Ya'],
  ['P14','Hati','kg',8,7.3,7,'','Ya'],
  ['P15','Hempedal','kg',9,8.3,8,'','Ya'],
  ['P16','Hati & hempedal campur','kg',8.5,7.8,7.5,'','Ya'],
  ['P17','Tulang / rangka (sup)','kg',4,3.5,3.2,'','Ya'],
  ['P18','Kulit ayam','kg',5,4.3,4,'','Ya'],
  ['P19','Telur ayam gred A (30 biji)','papan',13.5,12.8,12.5,'','Ya']
];

/* ---------- pasang sekali ---------- */
function pasang() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    const h = SHEETS[name];
    sh.getRange(1, 1, sh.getMaxRows(), h.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold').setBackground('#4fb3e8');
    sh.setFrozenRows(1);
  });
  const p = ss.getSheetByName('Produk');
  if (p.getLastRow() < 2) p.getRange(2, 1, PRODUK_AWAL.length, 8).setNumberFormat('@').setValues(PRODUK_AWAL.map(r => r.map(String)));
  const t = ss.getSheetByName('Tetapan');
  if (t.getLastRow() < 2) t.getRange(2, 1, 4, 2).setValues([
    ['nama', 'Zahany Fresh Mart Enterprise'],
    ['wa', '0128315188'],
    ['kodStaf', '1234'],
    ['hargaDikemaskini', today_()]
  ]);
  const s1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Helaian1');
  if (s1 && ss.getSheets().length > 1 && s1.getLastRow() === 0) ss.deleteSheet(s1);
}

/* ---------- helper ---------- */
function today_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sh_(name) { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name); }

function rows_(name) {
  const sh = sh_(name); if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getDataRange().getValues(), h = v[0];
  return v.slice(1).filter(r => r.some(c => c !== '')).map(r => {
    const o = {};
    h.forEach((k, i) => { let x = r[i]; if (x instanceof Date) x = Utilities.formatDate(x, TZ, 'yyyy-MM-dd'); o[k] = x; });
    return o;
  });
}

function tetapan_() {
  const o = {}; rows_('Tetapan').forEach(r => o[r.kunci] = String(r.nilai)); return o;
}
function setTetapan_(k, v) {
  const sh = sh_('Tetapan'), v0 = sh.getDataRange().getValues();
  for (let i = 1; i < v0.length; i++) if (v0[i][0] === k) { sh.getRange(i + 1, 2).setNumberFormat('@').setValue(String(v)); return; }
  sh.getRange(sh.getLastRow() + 1, 1, 1, 2).setNumberFormat('@').setValues([[k, String(v)]]);
}

function cell_(x) { if (x === undefined || x === null) return ''; if (typeof x === 'object') return JSON.stringify(x); return String(x); }

function upsert_(name, rec) {
  const sh = sh_(name);
  let h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  Object.keys(rec).forEach(k => { if (h.indexOf(k) < 0) { h.push(k); sh.getRange(1, h.length).setValue(k).setFontWeight('bold'); } });
  const idCol = h.indexOf('id') + 1;
  const last = sh.getLastRow();
  let row = 0;
  if (last > 1) {
    const ids = sh.getRange(2, idCol, last - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(rec.id)) { row = i + 2; break; }
  }
  let cur = {};
  if (row) { const v = sh.getRange(row, 1, 1, h.length).getValues()[0]; h.forEach((k, i) => cur[k] = v[i]); }
  else row = last + 1;
  const vals = h.map(k => cell_(k in rec ? rec[k] : cur[k]));
  sh.getRange(row, 1, 1, h.length).setNumberFormat('@').setValues([vals]);
}

function padam_(name, id) {
  const sh = sh_(name), last = sh.getLastRow(); if (last < 2) return;
  const h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0], idCol = h.indexOf('id') + 1;
  const ids = sh.getRange(2, idCol, last - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === String(id)) sh.deleteRow(i + 2);
}

function kira_(name, r) {
  const n = v => { const x = parseFloat(v); return isFinite(x) ? x : 0; };
  if (name === 'Beli') r.jumlah = (n(r.kgHidup) * n(r.hargaKg) + n(r.kosLain)).toFixed(2);
  if (name === 'Jual') r.jumlah = (n(r.qty) * n(r.harga)).toFixed(2);
  return r;
}

function idTempahan_() {
  const d = Utilities.formatDate(new Date(), TZ, 'yyMMdd'), pre = 'ZF' + d + '-';
  const c = rows_('Tempahan').filter(r => String(r.id).indexOf(pre) === 0).length + 1;
  return pre + ('00' + c).slice(-3);
}

/* ---------- API ---------- */
function doGet(e) {
  const a = (e && e.parameter && e.parameter.action) || '';
  if (a === 'produk') {
    const t = tetapan_();
    return out_({ ok: true, produk: rows_('Produk'), tetapan: { nama: t.nama, wa: t.wa, hargaDikemaskini: t.hargaDikemaskini } });
  }
  return out_({ ok: true, app: 'Zahany Fresh Mart API' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');

    // Tempahan pelanggan (awam)
    if (b.action === 'tempah') {
      const r = b.rekod || {};
      if (!r.nama || !r.tel || !Array.isArray(r.items) || !r.items.length) return out_({ ok: false, error: 'Maklumat tidak lengkap' });
      const items = r.items.slice(0, 60).map(i => ({ kod: String(i.kod || ''), produk: String(i.produk || ''), pilihan: String(i.pilihan || ''), qty: Number(i.qty) || 0, unit: String(i.unit || ''), harga: Number(i.harga) || 0 }));
      const rec = {
        id: idTempahan_(), masaDibuat: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), status: 'Baru',
        tarikh: r.tarikh, masa: r.masa, nama: r.nama, tel: r.tel, syarikat: r.syarikat || '', jenis: r.jenis, jenisNama: r.jenisNama,
        cara: r.cara, alamat: r.alamat || '', sumber: r.sumber || '', catatan: r.catatan || '',
        itemsTeks: items.map(i => i.produk + (i.pilihan ? ' (' + i.pilihan + ')' : '') + ' ' + i.qty + ' ' + i.unit).join('; '),
        anggaran: items.reduce((s, i) => s + i.qty * i.harga, 0).toFixed(2), cajHantar: '', dijual: '', items: items
      };
      upsert_('Tempahan', rec);
      return out_({ ok: true, id: rec.id });
    }

    // Semua tindakan lain perlukan kod staf
    const t = tetapan_();
    if (!b.kod || String(b.kod) !== String(t.kodStaf)) return out_({ ok: false, error: 'Kod staf salah' });

    switch (b.action) {
      case 'semua':
        return out_({ ok: true, tempahan: rows_('Tempahan'), beli: rows_('Beli'), proses: rows_('Proses'), jual: rows_('Jual'), produk: rows_('Produk'),
                      tetapan: { nama: t.nama, wa: t.wa, hargaDikemaskini: t.hargaDikemaskini } });
      case 'simpan': {
        if (DATA_SHEETS.indexOf(b.jadual) < 0) return out_({ ok: false, error: 'Jadual tidak sah' });
        const list = Array.isArray(b.rekod) ? b.rekod : [b.rekod];
        list.forEach(r => { if (r && r.id) upsert_(b.jadual, kira_(b.jadual, r)); });
        return out_({ ok: true });
      }
      case 'padam':
        if (DATA_SHEETS.indexOf(b.jadual) < 0) return out_({ ok: false, error: 'Jadual tidak sah' });
        padam_(b.jadual, b.id);
        return out_({ ok: true });
      case 'produk': {
        const sh = sh_('Produk'), h = SHEETS.Produk, list = (b.produk || []).filter(p => p.nama);
        if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).clearContent();
        if (list.length) sh.getRange(2, 1, list.length, h.length).setNumberFormat('@').setValues(list.map(p => h.map(k => cell_(p[k]))));
        setTetapan_('hargaDikemaskini', today_());
        return out_({ ok: true });
      }
      case 'tetapan':
        ['nama', 'wa', 'kodStaf'].forEach(k => { if (b[k]) setTetapan_(k, b[k]); });
        return out_({ ok: true });
    }
    return out_({ ok: false, error: 'Tindakan tidak dikenali' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
