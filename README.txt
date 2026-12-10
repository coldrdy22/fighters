RPL Fighters
Buka index.html di browser (Chrome disarankan).

index.html  - halaman game
style.css   - tampilan
game.js     - kode game + data karakter + data frame (HFS = sprite baru, SH = sprite lama)
assets/old/     - sprite sheet lama (7 karakter, grid 3x2)
assets/atlas/   - atlas sprite baru (Haafidh, Ahmad, Epan)
assets/frames/  - frame satu per satu dari atlas baru (nama: aksi_nomor.png)
  idle,run,pn=X,zs=Z,sl=Y,fn=finisher,ul=ultimate,blk=block,dash,air

Mengganti sprite: timpa PNG di assets/atlas atau assets/old dengan ukuran yang sama.
Menambah sprite baru: tambahkan atlas dan data frame-nya di HFS pada game.js.

assets/skills/ - gambar skill per karakter (lihat README di dalam folder). Sementara masih bola bulat.

--- Update v3 ---
assets/atlas/        : atlas sprite baru untuk Bagaz, Randi, Radika, Zidan, Raihan, Fauzan, Arvyan (dipotong dari sprite sheet, ukuran asli, tidak diperkecil)
sprites_data.js      : data frame atlas karakter baru (dimuat sebelum game.js)
assets/effects/      : efek status (burn.png) - timpa dengan gambarmu
assets/maps/         : taruh background map di sini (lihat README di dalam folder)
assets/skills/       : gambar proyektil/efek skill (beberapa sudah diambil dari sprite sheet)
Pilih peta lewat dropdown "Peta" di menu.

Haafidh HD: assets/atlas/haafidh_hd.png (jalan, lari, dash, skill 1-3). Idle, basic, finisher, ultimate Haafidh masih sprite lama sampai sheet barunya dikirim.

Update: Haafidh HD (idle, jalan, lari, dash, skill 1-3, ultimate) dan Ahmad HD (idle, jalan, lari, basic, skill 1-3) di assets/atlas/*_hd.png.
Hit stop 0.1 detik tiap pukulan kena. Saat ultimate: penyerang kebal dan lawan tidak bisa bergerak/menyerang.

Epan HD: assets/atlas/epan_hd.png (idle, jalan, lari, basic, skill 1-3, ultimate). Skill 3 Epan = Art Barrier (perisai).

Update: semua frame sekarang file terpisah di assets/frames_hd/<karakter>/ (lihat README di dalamnya). Animasi 16 fps.

Bagaz HD: assets/frames_hd/bagaz. Skill 3 = Maintenance Zone (lingkaran 3 detik, HP naik + ATK naik saat berdiri di dalamnya). Ultimate = kereta meluncur (gambar kereta: assets/skills/bagaz_ult.png, lingkaran opsional: assets/skills/bagaz_s3.png).

Radika HD: assets/frames_hd/radika. Skill 1 = Charm Shot (musuh kena terify: kontrol kiri-kanan terbalik 4 detik). Skill 3 = Harem Defense (5 detik: heal 4%/detik + pantul 50% damage). Ultimate = menerjang bersama para cewek ke depan musuh.

Fauzan HD: assets/frames_hd/fauzan. Basic = lempar sandal/ayam/meme besar. Skill 1 = What If?! (lempar benda acak). Skill 2 = clone menerjang & membuat musuh tidak bisa pakai skill 3,5 detik. Skill 3 = Joke Dimension (musuh jadi licin/terpeleset). Ultimate = arena berubah jadi dunia imajinasi 10 detik. Tombol "Menu" / Esc di dalam game untuk kembali ke menu.

--- Update efek skill & basic attack: Bagaz, Ahmad, Haafidh, Arvyan ---
Efek diambil dari 4 sprite sheet baru (latar hitam dibuat transparan), disimpan sebagai strip di assets/zr/<karakter>_<aksi>.png.
Ukuran frame ada di zr_data.js, penempatan/ukuran tampil di game.js (objek PZ = proyektil, QZ = efek diam/hantaman).
  Basic X/Y   : bagaz_x/y, haafidh_x/y, arvyan_x/y (hantaman jarak dekat), ahmad_x/y (proyektil kertas/panah)
  Skill 1/2/3 : <karakter>_s1 / _s2 / _s3  (Bagaz: S1 Repair Shot, S2 Toolbox Deployment, S3 Maintenance Zone beranimasi)
  Ultimate    : <karakter>_ult (Bagaz = kereta meluncur + ledakan _ult_i)
  Hit / Finisher: <karakter>_hit dan <karakter>_fin
Mengganti efek: timpa PNG strip dengan nama sama (frame berjajar horizontal, ukuran tiap frame sama sesuai zr_data.js).
