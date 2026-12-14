# App Zahany Fresh Mart Enterprise

| Fail | Kegunaan |
|---|---|
| `index.html` | Halaman tempahan pelanggan (pautan untuk dikongsi) |
| `staf.html` | Halaman staf: tempahan, beli ayam hidup, proses, jual, harga, laporan |
| `config.js` | Nama syarikat, no. WhatsApp, jenis pelanggan, produk contoh, **SCRIPT_URL** |
| `style.css` | Gaya paparan |
| `Code.gs` | Kod Google Apps Script (simpan data dalam Google Sheet) |

## Langkah 1 – Google Sheet
1. Buka sheets.new dan namakan Sheet: **Zahany Fresh Mart – Data**.
2. **Extensions → Apps Script**. Padam kod asal, kemudian tampal semua kandungan `Code.gs` dan tekan **Save**.
3. Di atas, pilih fungsi **pasang** dan tekan **Run**. Benarkan akses (Advanced → Go to project → Allow).
   Tab Produk, Tempahan, Beli, Proses, Jual dan Tetapan akan dicipta.
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Salin **Web app URL** (berakhir dengan `/exec`).

## Langkah 2 – Sambung app
Buka `config.js` dan tampal URL tadi di `SCRIPT_URL: '...'`.

## Langkah 3 – GitHub Pages (sama seperti app spa)
1. Cipta repo baru di GitHub, contoh `zahanyfresh`.
2. Muat naik kelima-lima fail (Add file → Upload files → Commit).
3. **Settings → Pages → Branch: main / root → Save**.
4. Selepas 1–2 minit:
   - Pelanggan: `https://NAMAGITHUB.github.io/zahanyfresh/`
   - Staf: `https://NAMAGITHUB.github.io/zahanyfresh/staf.html`

## Penting
- **Kod staf asal: `1234`.** Tukar segera di halaman staf → Tetapan (atau tab Tetapan dalam Sheet).
- **Harga:** kemas kini setiap pagi di halaman staf → Harga. Butang "Laras semua harga sekilo" menaikkan atau menurunkan semua harga produk kg sekali gus.
- **Jika ubah Code.gs selepas deploy:** Deploy → Manage deployments → ✏️ → Version: **New version** → Deploy. URL kekal sama.
- Sebelum `SCRIPT_URL` diisi, app berjalan dalam **mod demo**: data hanya dalam pelayar tersebut dan kod staf ialah 1234.
