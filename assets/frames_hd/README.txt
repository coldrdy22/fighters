FRAME KARAKTER (satu file PNG per frame). Timpa file untuk mengganti sprite.

assets/frames_hd/<karakter>/<aksi>_<nomor>.png
Karakter: haafidh ahmad epan bagaz randi radika zidan raihan fauzan arvyan

Nama aksi:
  idle  = diam            walk = jalan pelan         run = lari
  dash  = dodge           air  = di udara            blk = blok
  pn    = basic X         sl   = basic Y
  zs    = Skill 1 (L)     s2   = Skill 2 (U)         s3  = Skill 3 (O)
  ul    = Ultimate        fn   = finisher (kadang memakai file ul_xx yang sama)

Cara mengganti:
  1. Buka folder karakter, cari file aksi_nomor yang mau diganti (mis. zs_05.png).
  2. Timpa dengan gambar baru (PNG transparan) dengan NAMA YANG SAMA.
  3. Refresh browser (Ctrl+Shift+R).
Aturan gambar pengganti:
  - Rasio lebar:tinggi sebaiknya sama dengan file lama. Ukuran piksel boleh lebih besar
    (game menyesuaikan ukuran tampil), tapi kalau rasionya beda gambar akan melar.
  - Posisi kaki: bagian bawah gambar dianggap lantai, titik berdiri ada di tengah kaki.
  - Menambah/mengurangi jumlah frame: ubah daftar frame karakter itu di sprites_data.js.
Kecepatan animasi: semua animasi (kecuali idle) 16 frame per detik, diatur lewat
  const ANIM_FPS=16 di game.js. Idle diatur di sprites_data.js (fps -> idle).
