# PAR 103 Geografi dan Tata Ruang Pariwisata

Prototipe simulasi pembelajaran untuk mata kuliah PAR 103 Geografi dan Tata Ruang Pariwisata, Universitas Katolik Indonesia Atma Jaya. Setiap pertemuan memiliki satu simulasi peta interaktif yang dapat dibuka tanpa login.

Situs: https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/

| Pertemuan | Simulasi | Tautan |
| --- | --- | --- |
| 1 | Lokasi absolut, lokasi relatif, dan tempat | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p01) |
| 2 | Simpul, jaringan, dan hierarki kawasan | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p02) |
| 3 | Ketinggian, kelerengan, dan kelayakan jalur | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p03) |
| 4 | Sebaran kunjungan dan manfaat antardesa | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p04) |
| 5 | Zonasi dan kesesuaian pemanfaatan ruang | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p05) |
| 6 | Skala peta dan pengukuran jarak | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p06) |
| 7 | Lapisan data dan kueri atribut dalam SIG | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p07) |
| 9 | Buffer jarak dan jangkauan jaringan | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p09) |
| 10 | Tumpang susun berbobot untuk lokasi homestay | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p10) |
| 11 | Tekanan kunjungan, kapasitas, dan risiko | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p11) |
| 12 | Tujuan, audiens, variabel, dan klasifikasi | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p12) |
| 13 | Simbol, warna, dan keterbacaan | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p13) |
| 14 | Kelengkapan elemen peta tematik | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p14) |
| 15 | Dari peta ke bukti dan rekomendasi | [Buka simulasi](https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/#p15) |

Pertemuan 8 adalah Ujian Tengah Semester sehingga tidak memiliki simulasi.

## Dua mode simulasi

Pertemuan 1 dan 2 menampilkan dua simulasi dalam satu halaman:

- **Simulasi 1 (atas), sesuai materi**: kawasan contoh sintetis Lembah Puspa.
- **Simulasi 2 (bawah), peta nyata**: peta OpenStreetMap Jakarta atau Yogyakarta. Jarak jalan dihitung oleh layanan OSRM; bila layanan itu tidak terjangkau, jarak diperkirakan 1,3 × garis lurus dan halaman menyebutkannya.

Tautan yang langsung menggulir ke Simulasi 2: tambahkan `?peta=nyata`, misalnya https://yeriksinggalen.github.io/par103geografidantataruangpariwisata/?peta=nyata#p02

## Batas penggunaan

Semua simulasi memakai kawasan contoh sintetis bernama Lembah Puspa. Angka, batas zona, kapasitas, dan ambang hanya bahan latihan, bukan data lokasi nyata dan bukan hasil penelitian yang dirujuk. Rujukan penelitian pada tiap halaman menunjukkan topik bacaan pertemuan.

## Struktur

Situs statis di folder `docs` dan diterbitkan melalui GitHub Pages. Tidak ada server, basis data, atau pengumpulan data pengguna. Leaflet 1.9.4 disimpan di `docs/vendor/leaflet` dan hanya dimuat di halaman yang memiliki Simulasi 2. Titik daya tarik kota ada di `docs/nyata.js`.

Pengampu: Dr. Yerik Afrianto Singgalen, M.Si., M.Kom
