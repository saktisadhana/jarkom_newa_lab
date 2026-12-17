type Statement = [string, boolean, string]
export interface Paket {
  nama: string
  fokus: string
  soal: Statement[]
  kasus: string
  solusi: string[]
  line: string
  awal: string
  pulsa: string
  modulasi: string
  scramble: string
  sebelumnya: string
  jumlah: number
  blok: string[]
  kata: string
  jarak: number
}

export const paket: Paket[] = [
{
  nama: 'Paket 1', fokus: 'Dua gangguan pada satu jalur',
  soal: [
    ['Suara yang sudah disimpan sebagai deret bit tetap merupakan data digital saat dikirim lewat pembawa sinusoidal termodulasi.', true, 'Jenis data ditentukan oleh representasinya. Pembawa analog dapat mewakili bit digital.'],
    ['Sinyal dengan komponen 300, 900 dan 1.500 Hz memiliki lebar pita 1.500 Hz.', false, 'Lebar pita adalah frekuensi tertinggi dikurangi yang terendah, yaitu 1.500 − 300 = 1.200 Hz.'],
    ['Menurut Nyquist, kanal ideal 3 kHz dengan empat level dapat membawa hingga 12 kbps.', true, '2B log₂ M = 2 × 3.000 × 2 = 12.000 bit/s. Empat level membawa dua bit per simbol.'],
    ['Untuk menghitung kapasitas Shannon pada SNR 20 dB, faktor logaritmanya adalah log₂(1 + 20).', false, 'Ubah ke rasio daya dulu. S/N = 10^(20/10) = 100, sehingga C = B log₂(101).'],
    ['Jika daya sinyal turun menjadi seperempat dan daya derau tetap, SNR turun sekitar 6 dB.', true, 'Perubahan rasio daya = 10 log₁₀(1/4) ≈ −6,02 dB.'],
    ['Lilitan pasangan kawat pada UTP membantu mengurangi gangguan walau tanpa pelindung logam.', true, 'Kedua kawat menerima gangguan yang mirip. Penerima diferensial menekan komponen yang sama.'],
    ['Mengganti konektor RJ-45 biasa dengan konektor berpelindung sudah membuat seluruh kabel UTP setara STP.', false, 'STP memiliki pelindung di sepanjang kabel. Konektor berpelindung hanya bagian dari sistem terminasi.'],
    ['Dalam NRZI dengan transisi untuk 1, urutan 1111 mempertahankan level awal selama empat bit.', false, 'Level berbalik di awal setiap 1. Justru 0000 yang mempertahankan level.'],
    ['Pada pseudoternary, bit 1 berada di level nol dan pulsa untuk bit 0 berganti tanda.', true, 'Pseudoternary menukar peran 0 dan 1 pada AMI.'],
    ['B8ZS menambahkan delapan slot baru setelah delapan nol agar penerima dapat menyinkronkan jam.', false, 'Pola 000VB0VB menggantikan delapan nol pada delapan slot yang sama.'],
    ['Dua stasiun FDM dapat aktif bersamaan jika pita frekuensinya terpisah.', true, 'FDM membagi spektrum. Pita penjaga membantu mengurangi tumpang tindih.'],
    ['Pada sambungan Ethernet titik ke titik full-duplex, dua ujung dapat mengirim bersamaan tanpa CSMA/CD.', true, 'Jalur kirim dan terima independen sehingga tidak terjadi tabrakan antara kedua arah.'],
    ['FCS Ethernet yang tidak cocok menunjukkan secara langsung nomor bit yang harus dibalik.', false, 'FCS memakai CRC untuk mendeteksi kerusakan. Frame rusak umumnya dibuang.'],
    ['Dua bit yang terbalik dalam satu kata dapat lolos dari satu pemeriksaan parity genap.', true, 'Dua perubahan menjaga jumlah satu tetap genap jika semula genap.'],
    ['Kode dengan jarak minimum 3 menjamin koreksi dua bit yang salah dalam satu codeword.', false, 'Koreksi terjamin hanya ⌊(3−1)/2⌋ = 1 bit. Jika hanya mendeteksi, batasnya 2 bit.']
  ],
  kasus: 'PC gudang terhubung ke switch lewat UTP Cat 5e sepanjang 96 m ditambah dua patch cord masing-masing 7 m. Sepanjang 25 m kabel sejajar dengan suplai motor. Link kadang putus saat motor mati dan penghitung FCS naik tajam saat motor menyala.',
  solusi: [
    'Total 96 + 7 + 7 = 110 m, melewati batas kanal 100 m. Kabel tetap juga melebihi 90 m. Atenuasi mengurangi margin sinyal meski motor mati.',
    'Kenaikan error saat motor aktif konsisten dengan interferensi elektromagnetik (EMI). FCS mendeteksi kerusakan, tetapi tidak membuktikan penyebabnya.',
    'Pindahkan switch agar jalur tetap ≤90 m dan kanal ≤100 m, atau bagi jalur dengan switch aktif. Jauhkan dari kabel daya. Serat optik juga mengatasi EMI dan jarak ini.',
    'UTP lebih murah dan tanpa perisai. STP lebih mahal, membantu menekan EMI dengan terminasi RJ-45 berpelindung dan pembumian yang tepat. Uji panjang serta bandingkan error saat motor hidup dan mati.'
  ],
  line:'10110001', awal:'+', pulsa:'−', modulasi:'10110',
  scramble:'100000000110000', sebelumnya:'−', jumlah:0,
  blok:['10110010','01111001','11001010','00101101','00111100'],
  kata:'0110111', jarak:3
},
{
  nama:'Paket 2', fokus:'Diagnosis dan bit pemeriksa',
  soal:[
    ['Sinyal digital dua level selalu hanya memiliki dua komponen frekuensi.', false, 'Level menyatakan amplitudo. Gelombang persegi periodik ideal bahkan memuat tak hingga harmonik ganjil untuk duty cycle 50%.'],
    ['Sinyal periodik yang hanya tersusun dari 400, 800 dan 1.200 Hz memiliki periode dasar 2,5 ms.', true, 'FPB frekuensinya 400 Hz, sehingga T = 1/400 s.'],
    ['Jika level dinaikkan dari 4 menjadi 8 pada bandwidth tetap, batas bit rate Nyquist menjadi dua kali lipat.', false, 'log₂ M berubah dari 2 ke 3. Batas naik menjadi 3/2 kali semula.'],
    ['Untuk B = 4 kHz dan rasio daya S/N = 15, kapasitas Shannon adalah 16 kbps.', true, '4.000 log₂(1 + 15) = 4.000 × 4 = 16.000 bit/s.'],
    ['Penguat ideal yang menggandakan daya sinyal dan daya noise sekaligus menaikkan SNR sebesar 3 dB.', false, '2S/2N = S/N. Kedua daya naik sekitar 3 dB, tetapi rasionya tetap.'],
    ['Gangguan dari pasangan kawat tetangga yang membawa sinyal disebut crosstalk.', true, 'Kopling antarpasangan dapat memasukkan sebagian sinyal lain ke pasangan penerima.'],
    ['Karena bentuk colokannya cocok, konektor RJ-45 tanpa perisai pasti menjaga kontinuitas perisai STP.', false, 'Kontinuitas perisai memerlukan terminasi berpelindung yang kompatibel di sepanjang jalur.'],
    ['Dalam Polar RZ, bit 0 maupun 1 kembali ke level nol pada paruh kedua interval bit.', true, 'Tanda pulsa paruh pertama membedakan kedua bit.'],
    ['Pada Differential Manchester, arah transisi tengah saja cukup untuk menentukan nilai bit tanpa mengetahui level sebelumnya.', false, 'Periksa ada atau tidaknya transisi awal. Transisi tengah selalu ada untuk sinkronisasi.'],
    ['Pada HDB3, jika jumlah pulsa normal sejak V terakhir ganjil, empat nol berikutnya menjadi 000V.', true, 'Jika genap gunakan B00V. Setelah V, hitungan dimulai lagi dari nol.'],
    ['WDM memungkinkan beberapa panjang gelombang cahaya melewati serat yang sama secara serentak.', true, 'Setiap panjang gelombang dapat membawa kanal optik tersendiri.'],
    ['TDM sinkron dengan slot tetap otomatis memberikan slot sumber yang diam kepada sumber lain.', false, 'Slot tetap dapat kosong. Alokasi sesuai permintaan merupakan ciri TDM statistik.'],
    ['Ethernet full-duplex tetap memerlukan FCS karena gangguan fisik masih bisa merusak frame.', true, 'Full-duplex menghilangkan tabrakan antararah, sedangkan CRC tetap memeriksa integritas frame.'],
    ['Generator CRC 10011 membutuhkan lima bit sisa untuk ditempelkan pada data.', false, 'Derajat generator 4. Tambahkan empat nol sebelum pembagian modulo dua dan kirim empat bit sisa, termasuk nol di depan.'],
    ['Untuk satu kesalahan pada bit VRC sebuah baris, parity baris itu dan parity kolom VRC gagal jika bit sudut ikut diperiksa.', true, 'Bit pemeriksa juga dilindungi oleh pemeriksaan dua dimensi lengkap.']
  ],
  kasus:'Link 1000BASE-T di bengkel memakai UTP Cat 6 dengan jalur tetap 82 m dan dua patch cord 4 m. Kabel lewat dekat mesin las. Saat pengelasan, banyak frame dibuang. Teknisi ingin mengganti konektor saja dan menambah patch cord 15 m untuk memutari mesin.',
  solusi:[
    'Sekarang 82 + 8 = 90 m, masih dalam batas. Tambahan 15 m membuat kanal 105 m dan total patch cord 23 m, di luar rancangan standar 90 + 10 m.',
    'Lonjakan error saat pengelasan menunjukkan kemungkinan derau impuls akibat EMI. Panjang awal saja tidak menjelaskan hubungan waktu itu.',
    'Ubah rute dengan memindahkan switch agar total tetap ≤100 m dan patch cord sesuai anggaran, atau gunakan serat optik dengan transceiver yang cocok. Konektor saja tidak melindungi sepanjang jalur.',
    'UTP ekonomis tanpa perisai. STP lebih mahal dan butuh konektor RJ-45 berpelindung serta pembumian yang benar. Sertifikasi kanal dan bandingkan FCS selama beberapa siklus las.'
  ],
  line:'00101110', awal:'−', pulsa:'+', modulasi:'011001',
  scramble:'00001000000001', sebelumnya:'+', jumlah:1,
  blok:['11010110','10101010','01101100','10011001','10001000'],
  kata:'1100001', jarak:5
},
{
  nama:'Paket 3', fokus:'Batas kanal dan pola beruntun',
  soal:[
    ['Mengubah sampel suara menjadi kode biner menjamin suara asli dapat dipulihkan persis meski amplitudonya dibulatkan.', false, 'Kuantisasi membulatkan amplitudo. Beberapa nilai masukan dapat menghasilkan kode yang sama.'],
    ['Menggeser semua komponen spektrum positif dari rentang 2–6 kHz ke 12–16 kHz mempertahankan lebar pita.', true, 'Kedua rentang memiliki selisih batas atas dan bawah 4 kHz.'],
    ['Kanal 2 kHz dengan 16 level dan S/N linear 7 dapat mendukung 12 kbps karena batas Nyquist mencapai 16 kbps.', false, 'Shannon memberi 2.000 log₂(8) = 6 kbps. Laju harus memenuhi kedua batas.'],
    ['SNR 0 dB berarti daya sinyal sama dengan daya derau sehingga rumus Shannon menghasilkan C = B dalam bit/s jika B dalam Hz.', true, 'Rasio linear 10⁰ = 1 dan log₂(2) = 1.'],
    ['Jika dua segmen pasif berurutan masing-masing memiliki rugi daya 3 dB, sisa daya mendekati seperempat daya awal.', true, 'Rugi total 6 dB. Rasio daya keluar terhadap masuk = 10^(−6/10) ≈ 0,251.'],
    ['Pada Ethernet tembaga, membuka lilitan pasangan terlalu panjang dekat konektor RJ-45 dapat meningkatkan crosstalk.', true, 'Pertahankan lilitan sedekat mungkin dengan terminasi agar keseimbangan pasangan tetap baik.'],
    ['STP dengan perisai yang terpasang baik menggandakan batas panjang standar kanal 1000BASE-T menjadi 200 m.', false, 'Perisai menekan interferensi. Batas kanal tembaga standar ini tetap 100 m.'],
    ['Dalam AMI, dua pulsa untuk bit 1 yang dipisahkan tiga nol harus bertanda sama.', false, 'Nol tidak mengubah ingatan polaritas. Pulsa normal berikutnya berlawanan dengan pulsa sebelumnya.'],
    ['Pada Manchester, dua bit berurutan yang sama menimbulkan transisi tambahan di batas keduanya.', true, 'Kedua bit memiliki arah transisi tengah sama, sehingga harus kembali ke level awal pada batas bit.'],
    ['Deretan tujuh nol yang diapit bit 1 memicu satu substitusi B8ZS dan satu substitusi HDB3.', false, 'B8ZS perlu delapan nol. HDB3 mengganti empat nol pertama dan menyisakan tiga nol.'],
    ['Pada TDM sinkron dengan empat sumber aktif dan slot sama panjang, tiap sumber memperoleh rata-rata seperempat laju saluran jika overhead diabaikan.', true, 'Setiap sumber menggunakan satu dari empat slot per frame.'],
    ['Pada Ethernet 1 Gbps full-duplex, pengiriman 800 Mbps di satu arah menyisakan paling banyak 200 Mbps di arah sebaliknya.', false, 'Kapasitas nominal 1 Gbps tersedia secara independen di setiap arah.'],
    ['Jika data dan FCS diterima dengan sisa nol dalam model CRC sederhana, setiap kemungkinan error pasti sudah tersingkir.', false, 'Pola error yang habis dibagi generator dapat lolos. Sisa nol berarti tidak terdeteksi kesalahan.'],
    ['Empat bit yang dibalik pada keempat sudut persegi panjang dalam matriks data dapat lolos dari VRC dan LRC genap.', true, 'Setiap baris dan kolom yang terkena memiliki dua perubahan, sehingga parity tetap.'],
    ['Jarak Hamming antara 1011010 dan 1000111 adalah 3.', false, 'XOR menghasilkan 0011101. Posisi 3, 4, 5 dan 7 berbeda, sehingga jaraknya 4.']
  ],
  kasus:'Dua gedung dihubungkan oleh dua kabel UTP Cat 6 sepanjang 64 m dan 58 m yang disambung coupler pasif. Jalur melewati ruang inverter. Link sering kehilangan frame saat inverter aktif. Pengelola mengusulkan STP dengan panjang sama atau switch di titik sambung.',
  solusi:[
    'Coupler tidak meregenerasi sinyal. Total minimal 122 m melebihi batas kanal 100 m, sehingga atenuasi dapat terlalu besar.',
    'Inverter berpotensi menimbulkan EMI. Sambungan antargedung juga perlu mempertimbangkan beda potensial tanah.',
    'STP sepanjang 122 m tetap melampaui batas. Switch aktif membagi menjadi dua kanal 64 dan 58 m jika tersedia daya dan lokasi aman, tetapi EMI masih perlu ditangani. Pilihan kuat ialah serat optik dielektrik antargedung.',
    'UTP murah tanpa perisai. STP lebih mahal, perlu RJ-45 berpelindung dan pembumian yang benar. Uji tiap segmen dan bandingkan penghitung FCS dengan inverter aktif dan mati.'
  ],
  line:'1100001011', awal:'−', pulsa:'−', modulasi:'1100101',
  scramble:'000000000000000011', sebelumnya:'+', jumlah:2,
  blok:['10101010','11000011','00011110','11100111','10010010'],
  kata:'1110000', jarak:6
}
]
