type Soal = [tanya:string, opsi:string[], benar:number, petunjuk:string, alasan:string]

// Urutan topik mengikuti bagian A, B1–B6. Contoh terpisah dari paket ujian.
export const latihanCepat:Soal[][]=[
 [
  ['Kanal ideal 5 kHz punya 8 level. Berapa batas Nyquist?', ['15 kbps','30 kbps','80 kbps'],1,'Delapan level bisa mewakili berapa bit per simbol?', '8 = 2³, jadi satu simbol memuat 3 bit. Kanal ideal mengirim hingga 2 × 5.000 simbol per detik. Kalikan dengan 3 untuk memperoleh 30.000 bit/s.'],
  ['SNR 30 dB. Angka mana yang masuk ke log₂(1 + S/N)?',['30','100','1.000'],2,'dB menyatakan perbandingan daya dalam skala logaritmik.','Balik persamaan 30 = 10 log₁₀(S/N). Rasio linear S/N = 10³ = 1.000, sehingga faktor Shannon adalah log₂(1.001).'],
  ['Empat pemancar bergiliran. Ketika satu diam, slotnya tetap kosong. Ini contoh apa?',['TDM sinkron','WDM','FDM'],0,'Perhatikan apa yang dibagi dan apakah jatahnya tetap.','TDM sinkron membagi waktu menjadi slot tetap. FDM membagi pita frekuensi dan WDM membagi panjang gelombang cahaya.']
 ],
 [
  ['Kabel tetap 88 m, patch cord 5 m di tiap ujung. Apa kesimpulan dari panjang saja?',['Terlalu panjang','Sesuai 90 + 10 m','Bebas interferensi'],1,'Periksa kabel tetap dan kedua patch cord secara terpisah.','88 ≤ 90 dan 5 + 5 = 10. Totalnya 98 m. Panjang yang sesuai belum membuktikan bebas interferensi.'],
  ['Dua segmen UTP, 60 m dan 65 m, disatukan coupler pasif. Apa perbaikan untuk jarak ini?',['Ganti konektor','Pakai STP 125 m','Pasang switch di tengah'],2,'Perangkat mana yang menerima dan mengirim ulang sinyal?', 'Coupler hanya menyambungkan kabel. Switch aktif membentuk dua kanal terpisah yang masing-masing kurang dari 100 m. Perisai STP tidak memulihkan sinyal yang melemah.'],
  ['Error FCS melonjak hanya saat mesin las menyala. Uji mana paling informatif?',['Bandingkan saat mesin hidup dan mati','Ganti IP','Ubah ukuran subnet'],0,'Ubah satu faktor fisik sambil menjaga beban lalu lintas tetap sama.','Bandingkan laju error FCS pada beban dan durasi setara. Jika hasilnya konsisten, periksa rute kabel dan kemungkinan EMI. FCS sendiri tidak mengungkap penyebabnya.']
 ],
 [
  ['NRZI mulai −V. Untuk data 110, urutan levelnya apa?',['− − +','+ − −','+ + −'],1,'Balik level setiap bertemu 1, termasuk bit pertama.','Dari −V, angka 1 pertama beralih ke +V. Angka 1 kedua kembali ke −V. Angka 0 menahan −V.'],
  ['Differential Manchester mulai +V. Bagaimana dua paruh untuk bit 0 pertama?',['+ −','− −','− +'],2,'Lakukan keputusan di awal bit, baru lakukan transisi tengah.','Bit 0 membalik level awal + menjadi −. Di tengah selalu berbalik lagi ke +. Untuk bit 1 dari awal yang sama, hasilnya + −.'],
  ['AMI dengan pulsa terakhir positif menerima 1001. Pilih keluarannya.',['− 0 0 +','+ 0 0 −','− 0 0 −'],0,'Nol tidak menghapus ingatan pulsa terakhir.','Pulsa pertama harus negatif. Dua nol tetap di garis tengah. Bit 1 terakhir berganti tanda menjadi positif.']
 ],
 [
  ['Ada tujuh nol di antara dua bit 1. Berapa blok yang diganti HDB3 dan B8ZS?',['1 dan 1','1 dan 0','2 dan 0'],1,'Hitung blok lengkap yang tidak tumpang tindih.','HDB3 mengambil empat nol pertama dan menyisakan tiga. B8ZS membutuhkan delapan sehingga tidak mengganti apa pun.'],
  ['Pulsa terakhir +V dan ada tiga pulsa normal sejak V terakhir. Apa hasil HDB3 untuk 0000?',['−00−','000−','000+'],2,'Tentukan ganjil atau genap sebelum memilih tanda.','Tiga itu ganjil, sehingga polanya 000V. V mengulangi tanda pulsa terakhir, yaitu positif.'],
  ['B8ZS menerima delapan nol setelah pulsa negatif. Apa sinyal penggantinya?',['000−+0+−','000+−0−+','000−−0++'],0,'Dalam 000VB0VB, V sama dengan pulsa sebelumnya dan B berlawanan.','V pertama negatif. B sesudahnya positif. Lewati nol, ulangi positif untuk V kedua, lalu akhiri dengan B negatif.']
 ],
 [
  ['Pada ASK di lab, bit 0 digambar bagaimana?',['Sinus terbalik','Datar di 0 V','Dua siklus'],1,'Lab menggunakan on-off keying.','Amplitudo pembawa dibuat nol. Membalik sinus adalah perubahan fase, sementara mengubah jumlah siklus adalah perubahan frekuensi.'],
  ['Satu bit berdurasi 1 ms. Berapa frekuensi untuk dua siklus per bit?',['500 Hz','1 kHz','2 kHz'],2,'Frekuensi adalah banyaknya siklus dibagi durasi dalam detik.','Dua siklus dalam 0,001 s memberi 2/0,001 = 2.000 Hz. Pada FSK lab, bentuk ini mewakili bit 1.'],
  ['BPSK lab memakai sinus. Ke mana kurva bit 1 bergerak sesaat setelah melewati nol di awal bit?',['Turun','Naik','Tetap nol'],0,'Geser sinus dasar setengah putaran.','Fase 180° membuat sin(x + π) = −sin(x). Kurva mulai turun, tetap satu siklus per bit dengan amplitudo yang sama.']
 ],
 [
  ['Berapa VRC genap untuk 1101011?',['0','1','Tidak perlu VRC'],1,'Hitung banyaknya angka 1.','Ada lima angka 1. Tambahkan 1 untuk membuat totalnya enam. Parity genap berarti jumlah satu genap, bukan nilai bit parity selalu 0.'],
  ['Baris lengkap 1010 dan 0110 sudah memuat VRC. Apa LRC genapnya?',['1110','0011','1100'],2,'XOR dua angka yang sama menghasilkan nol.','Kerjakan per kolom. 1⊕0 = 1, 0⊕1 = 1, 1⊕1 = 0, 0⊕0 = 0. Hasilnya 1100.'],
  ['Empat bit di sudut persegi panjang dibalik. Mengapa bisa lolos parity dua dimensi?',['Tiap baris dan kolom terkait berubah dua kali','LRC hanya memeriksa satu bit','Semua perubahan pasti lolos'],0,'Lihat jumlah perubahan pada satu baris saja.','Dua perubahan menjaga parity. Ini terjadi di kedua baris dan kedua kolom, sehingga semua XOR masih nol.']
 ],
 [
  ['Hamming (7,4) menerima s1 = 0, s2 = 1, s4 = 1. Jika satu bit salah, mana yang dibalik?',['Posisi 3','Posisi 6','Posisi 4'],1,'Nama pemeriksa sekaligus menunjukkan bobotnya.','Tulis s4 s2 s1 = 110₂. Jumlah bobot yang aktif adalah 4 + 2 = 6. Posisi 6 adalah data d6.'],
  ['Kode dengan d_min = 4 menjamin koreksi berapa bit?',['3 bit','2 bit','1 bit'],2,'Bulatkan ke bawah setelah membagi d_min − 1 dengan dua.','⌊(4 − 1)/2⌋ = 1. Dua kesalahan dapat membawa kata terima ke titik sama jauh dari dua codeword. Untuk deteksi saja batasnya tiga.'],
  ['Kelompok mana yang harus dihitung untuk s2?',['2, 3, 6, 7','1, 3, 5, 7','4, 5, 6, 7'],0,'Tulis nomor posisi 1 sampai 7 sebagai biner tiga digit.','Ambil posisi dengan bit bobot dua aktif, yaitu 010, 011, 110 dan 111. Sertakan bit pemeriksa posisi 2 dalam XOR penerima.']
 ]
]
