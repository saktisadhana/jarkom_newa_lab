import { KuisCepat, type Hasil } from './Beranda'
import { useState } from 'react'
import { bobot, gelombang, grafik, judul, periksa, substitusi } from '../engine/uas'

const topik = ['Benar atau salah', ...judul]
const kode = (i:number) => i ? 'B'+i : 'A'
const cekDiri = [
  ['Kanal 2 kHz dengan empat level dan S/N linear 3 mampu membawa 8 kbps. Benar atau salah?',
   'Salah. Nyquist memberi 8 kbps, tetapi Shannon hanya 2.000 × log₂(4) = 4 kbps. Batas yang lebih kecil berlaku.'],
  ['Jalur tetap 94 m dengan dua patch cord 2 m. Apakah total 98 m cukup untuk menyatakan instalasi sesuai desain 90 + 10 m?',
   'Belum. Jalur tetap melewati 90 m. Pendekkan jalur tetap atau pindahkan switch, lalu uji kembali kanal.'],
  ['Level awal +V. Apa hasil NRZI untuk 0110? Bagaimana jika level awal dibalik?',
   'Hasilnya + − + +. Dengan awal −V hasilnya − + − −. Posisi transisi tetap di awal bit kedua dan ketiga.'],
  ['Pulsa terakhir −V, hitungan genap. Bagaimana HDB3 mengganti empat nol berikutnya?',
   'B00V menghasilkan +00+. B berlawanan dengan pulsa terakhir dan V sama dengan B. Hitungan kembali ke nol.'],
  ['Dua interval berurutan masing-masing berisi dua siklus dan satu siklus dengan amplitudo sama. Pada FSK di lab, bit apa yang dikirim?',
   '10. Hitung siklus lengkap dalam setiap interval. Dua siklus berarti 1, satu siklus berarti 0.'],
  ['Jika XOR baris terakhir dan kolom 2 sama-sama 1, apakah bit data harus dibalik?',
   'Dengan asumsi satu error, balik bit kolom 2 pada baris LRC. Seluruh bit data tetap.'],
  ['Jika s1 = 1, s2 = 1, s4 = 0, posisi mana yang perlu dibalik?',
   'Urutkan s4 s2 s1 menjadi 011₂ = 3. Dengan asumsi satu error, balik d3 dan ulangi pemeriksaan.']
]

function Konsep(){
  return <>
    <h3>Bedakan data, sinyal, dan kanal</h3>
    <p>Data adalah informasi. Sinyal adalah besaran fisik yang membawanya. Suara kontinu bisa disampel, dikuantisasi, lalu dikodekan sebagai bit. Bit itu bisa dikirim memakai gelombang sinus. Pembulatan saat kuantisasi membuat amplitudo asli tidak selalu bisa dipulihkan persis.</p>
    <p>Frekuensi f menyatakan siklus per detik. Periode T = 1/f. Untuk sinyal periodik dengan komponen 500, 1.000 dan 2.000 Hz, frekuensi dasar adalah FPB ketiganya, yaitu 500 Hz. Periodenya 2 ms. Lebar pita B = 2.000 − 500 = 1.500 Hz.</p>
    <h3>Hitung dua batas laju bit</h3>
    <p>Misalkan B = 3 kHz, M = 8 level dan SNR = 10 dB. Ubah kHz ke Hz sebelum menghitung.</p>
    <ol>
      <li><b>Nyquist</b> untuk kanal ideal memberi 2B log₂ M = 2 × 3.000 × 3 = 18.000 bit/s. Delapan level membawa tiga bit per simbol.</li>
      <li><b>Shannon</b> memakai rasio daya linear S/N = 10^(SNR dB/10) = 10. Maka B log₂(1 + S/N) = 3.000 log₂(11) ≈ 10.378 bit/s.</li>
      <li>Dengan kedua batas tersebut, laju maksimum teoretis tidak melampaui 10,38 kbps. Menambah level saja tidak mengatasi derau.</li>
    </ol>
    <Kapasitas/>
    <h3>Istilah yang mudah tertukar</h3>
    <p><b>FDM</b> membagi pita frekuensi sehingga sumber dapat aktif bersamaan. Pita penjaga mengurangi tumpang tindih. <b>WDM</b> memisahkan panjang gelombang cahaya pada serat. <b>TDM</b> membagi waktu. Pada TDM sinkron, slot sumber yang diam tetap dialokasikan. Empat sumber dengan slot sama di kanal 12 Mbps mendapat rata-rata 3 Mbps per sumber tanpa overhead.</p>
    <p><b>Ethernet full-duplex</b> memungkinkan dua arah aktif bersamaan. Link 1 Gbps menyediakan 1 Gbps per arah dan tidak menggunakan CSMA/CD. Gangguan fisik masih bisa merusak frame. Penerima memeriksa FCS berbasis CRC dan biasanya membuang frame yang gagal.</p>
    <h3>CRC dengan pembagian XOR</h3>
    <p>Dalam model CRC sederhana, generator 1011 berderajat 3. Tambahkan tiga nol pada data 1101. Sejajarkan angka 1 terdepan generator dengan angka 1 terdepan sisa, lalu XOR tanpa meminjam.</p>
    <pre>{'1101000 ⊕ 1011000 = 0110000\n0110000 ⊕ 0101100 = 0011100\n0011100 ⊕ 0010110 = 0001010\n0001010 ⊕ 0001011 = 0000001'}</pre>
    <p>Sisanya 001. Kirim 1101001. Sisa nol saat diperiksa berarti tidak ada error yang terdeteksi. Pola error yang habis dibagi generator masih dapat lolos.</p>
    <p className="bahas tepat"><b>Contoh pembetulan</b> untuk klaim “FCS memperbaiki bit rusak” adalah “FCS membantu mendeteksi kerusakan frame. FCS tidak menunjukkan bit yang harus dibalik.”</p>
  </>
}

function Kabel(){
  return <>
    <h3>Mulai dari gejala dan panjang kanal</h3>
    <p>Sebuah kamera memakai UTP Cat 6 dengan jalur tetap 89 m dan dua patch cord masing-masing 6 m. Frame rusak makin sering ketika pompa air menyala. Apa yang harus diperbaiki?</p>
    <ol>
      <li><b>Hitung jarak.</b> Total 89 + 6 + 6 = 101 m. Jalur tetap memenuhi 90 m, tetapi patch cord berjumlah 12 m dan kanal melewati 100 m pada desain 1000BASE-T standar 90 + 10 m.</li>
      <li><b>Pisahkan penyebab.</b> Atenuasi melemahkan sinyal sepanjang jalur. Derau menambah komponen yang tidak diinginkan. Kenaikan error saat pompa aktif mengarah ke interferensi elektromagnetik (EMI). Crosstalk adalah gangguan dari pasangan kawat lain.</li>
      <li><b>Perbaiki keduanya.</b> Jika memungkinkan, gunakan dua patch cord 4 m agar total 97 m dan jauhkan kabel dari suplai pompa. Bila rute memanjang, pindahkan switch, bagi jalur dengan switch aktif, atau gunakan serat optik. Coupler pasif tidak meregenerasi sinyal.</li>
      <li><b>Verifikasi.</b> Uji panjang, susunan kawat dan kualitas kanal. Bandingkan pertambahan error FCS selama durasi dan beban yang sama saat pompa hidup dan mati.</li>
    </ol>
    <h3>Pilih media dan konektor</h3>
    <p><b>UTP</b> memakai pasangan terpilin tanpa perisai logam. Biayanya relatif rendah dan cocok untuk kantor. <b>STP</b> menambah perisai untuk membantu menekan EMI di area seperti bengkel. Biaya kabel dan terminasi biasanya lebih tinggi.</p>
    <p>Keduanya bisa memakai konektor Ethernet 8P8C yang lazim disebut RJ-45. Untuk STP, gunakan terminasi berpelindung dengan kontinuitas perisai dan pembumian yang sesuai. Perisai tidak menaikkan batas panjang kanal.</p>
    <p className="bahas tepat"><b>Jika ada angka daya</b>, perubahan daya dalam dB = 10 log₁₀(Pkeluar/Pmasuk). Dari 8 mW menjadi 2 mW hasilnya −6,02 dB, setara rugi daya 6,02 dB. Jika derau tetap, SNR ikut turun 6,02 dB.</p>
  </>
}

function Sinyal({modulasi}:{modulasi:boolean}){
  const [data,setData]=useState('100101')
  const [awal,setAwal]=useState('+')
  const [pulsa,setPulsa]=useState('−')
  const [step,langkah]=useState(0)
  const rows=gelombang({line:data,modulasi:data,awal,pulsa},modulasi)
  return <>
    <h3>{modulasi?'Apa yang berubah pada pembawa?':'Baca satu interval bit dari kiri ke kanan'}</h3>
    {modulasi?<p>ASK mengubah amplitudo. Lab ini memakai bentuk on-off keying. FSK mengubah frekuensi, jadi hitung siklus dalam satu bit. BPSK mengubah fase. Sinus fase 0° mulai naik dari nol, sedangkan fase 180° mulai turun. Durasi setiap bit tetap sama.</p>:
    <p>Untuk NRZ-L lihat nilai bit. Untuk NRZI ingat level akhir sebelumnya. Polar RZ kembali ke nol pada setengah bit. AMI hanya mengubah tanda antar pulsa 1. Manchester selalu bertransisi di tengah. Pada Differential Manchester, nilai bit ditentukan oleh transisi di awal.</p>}
    <div className="my-4 bg-slate-50 p-3">
      <b>Klik bit untuk mengubah semua diagram</b>
      <div className="my-2 flex gap-1">{[...data].map((b,i)=><button className="tab" key={i} aria-label={'Ubah bit '+(i+1)} aria-pressed={b==='1'} onClick={()=>setData(balik(data,i))}>{b}</button>)}</div>
      {!modulasi&&<div className="flex flex-wrap gap-2 text-sm">
        <button className="opsi" onClick={()=>setAwal(awal==='+'?'−':'+')}>Level awal {awal}V ↕</button>
        <button className="opsi" onClick={()=>setPulsa(pulsa==='+'?'−':'+')}>Pulsa AMI terakhir {pulsa}V ↕</button>
      </div>}
    </div>
    <div className="kanal">
      <div className="baris-lab">
        <button className="opsi" disabled={!step} onClick={()=>langkah(step-1)} aria-label="Bit sebelumnya">←</button>
        <strong>Bit {step+1} / {data.length} · data {data[step]}</strong>
        <button className="opsi" disabled={step===data.length-1} onClick={()=>langkah(step+1)} aria-label="Bit berikutnya">→</button>
      </div>
      <div aria-live="polite">
        {modulasi?<p>{data[step]==='1'?'ASK menyala satu siklus, FSK dua siklus. BPSK mulai turun karena fase 180°.':'ASK datar, FSK satu siklus. BPSK mulai naik karena fase 0°.'}</p>:<>
          <p><b>NRZI</b> · Dari {step?rows[1].kunci[step-1]:awal}V, {data[step]==='1'?'balik':'tahan'} level sehingga hasilnya {rows[1].kunci[step]}V.</p>
          <p><b>Differential Manchester</b> · Dari {step?rows[5].kunci[step-1][1]:awal}V, {data[step]==='0'?'balik':'tahan'} di awal menjadi {rows[5].kunci[step][0]}V. Balik lagi di tengah menjadi {rows[5].kunci[step][1]}V.</p>
          <p><b>AMI</b> · Pulsa nonnol terakhir {rows[3].kunci.slice(0,step).filter(v=>v!=='0').at(-1)||pulsa}V. {data[step]==='0'?'Gambar 0 V dan ingat tanda pulsa tadi.':'Gunakan tanda sebaliknya, yaitu '+rows[3].kunci[step]+'V.'}</p>
        </>}
      </div>
      <small>Klik kolom diagram untuk menelusuri bit lain.</small>
    </div>
    {rows.map(({nama,kunci,aturan})=>{
      const start=nama==='NRZI'||nama==='Differential Manchester'?awal:undefined
      return <div className="mb-5" key={nama}>
        <b>{nama}</b> · {aturan}
        <div className="flex text-center font-mono text-xs mt-2">{kunci.map((v,i)=>
          <button aria-label={nama+" langkah "+(i+1)} aria-pressed={step===i} onClick={()=>langkah(i)} className="jejak flex-1 min-w-0 border-l last:border-r border-slate-300 odd:bg-slate-50" key={i}>
            <b>{data[i]}</b>
            <svg className="w-full h-20 overflow-visible" viewBox="0 0 48 48" preserveAspectRatio="none">
              <path d="M0 24H48 M24 0V48" stroke="#94a3b8" strokeDasharray="3 3" vectorEffect="non-scaling-stroke"/>
              <path d={grafik(v,i?kunci[i-1]:start)} fill="none" stroke="#1d4ed8" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
            </svg>
            {v==='1T'?'1×':v==='2T'?'2×':v}
          </button>)}</div>
      </div>
    })}
    {modulasi?<p>1× dan 2× berarti jumlah siklus per bit. Garis datar pada ASK berarti pembawa mati. Pada BPSK, fase 0° tetap menghasilkan gelombang.</p>:
      <p><b>Contoh langkah awal.</b> Bit pertama {data[0]} dengan level awal {awal}V menghasilkan NRZI {rows[1].kunci[0]}V dan Differential Manchester {rows[5].kunci[0]} (paruh pertama lalu kedua). Gunakan level akhir masing-masing untuk bit berikutnya. Garis horizontal putus-putus adalah 0 V.</p>}
    {!modulasi&&<p><b>Pseudoternary</b> menukar peran bit pada AMI. Bit 1 berada di nol dan pulsa 0 bergantian tanda. Dengan pulsa sebelumnya positif, data 0010 menjadi − + 0 −.</p>}
  </>
}

function Scrambling(){
  const [jumlah,setJumlah]=useState(1)
  const [nol,setNol]=useState(8)
  const [sebelumnya,setTanda]=useState('+')
  const scramble='0'.repeat(nol)+'1'
  return <>
    <h3>Tandai nol beruntun sebelum menentukan polaritas</h3>
    <p>AMI tidak memberi transisi selama deretan nol. Scrambling mengganti blok nol dengan pulsa yang dikenali penerima tanpa menambah slot. B adalah pulsa normal yang berlawanan dengan pulsa nonnol terakhir. V adalah pelanggaran yang tandanya sama dengan pulsa nonnol terakhir. Perbarui tanda setiap kali muncul pulsa.</p>
    <p><b>B8ZS</b> mengganti delapan nol dengan 000VB0VB. <b>HDB3</b> mengganti empat nol dengan 000V bila hitungan pulsa normal sejak V terakhir ganjil, atau B00V bila genap. Setelah V, mulai lagi dari nol.</p>
    <h3>Uji satu deretan nol diikuti bit 1</h3>
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <label>Jumlah nol <select value={nol} onChange={e=>setNol(+e.target.value)}>{[3,4,6,7,8,9,12,16].map(i=><option key={i}>{i}</option>)}</select></label>
      <button className="opsi" onClick={()=>setTanda(sebelumnya==='+'?'−':'+')}>Pulsa terakhir {sebelumnya}V ↕</button>
      <button className="opsi" onClick={()=>setJumlah(1-jumlah)}>Hitungan {jumlah?'ganjil':'genap'} ↕</button>
    </div>
    {([8,4] as const).map(n=>{
      const x=substitusi({scramble,sebelumnya,jumlah},n)
      return <div key={n}><h3>{n===8?'B8ZS':'HDB3'}</h3>
        <pre>{'Data    '+scramble+'\nPola    '+x.pola+'\nSinyal  '+x.sinyal}</pre>
        {x.langkah.length?x.langkah.map(l=><p key={l}>{l}</p>):<p>Belum mencapai {n} nol. Gunakan AMI biasa.</p>}
      </div>
    })}
    <p>Bit 1 terakhir mengikuti aturan AMI. Tanda pulsa ini harus berlawanan dengan pulsa nonnol terakhir hasil substitusi.</p>
  </>
}

function balik(s:string,i:number){return s.slice(0,i)+(s[i]==='1'?'0':'1')+s.slice(i+1)}

function Koreksi({hamming}:{hamming:boolean}){
  const [pos,pilih]=useState(hamming?5:7)
  const asli=['10111','01100','11000','00011']
  const blok=asli.map((s,i)=>i===Math.floor(pos/5)?balik(s,pos%5):s)
  const kata=pos<0?'1011010':balik('1011010',pos)
  const hasil=periksa({blok,kata})
  const {baris,kolom,r,c,cek,syndrome,benar}=hasil
  if(hamming)return <>
    <h3>Bentuk codeword dari empat bit data</h3>
    <p>Nomori posisi dari kiri mulai 1. Letakkan parity di pangkat dua (1, 2, 4) dan data 1010 di posisi 3, 5, 6, 7. Setiap kelompok harus memiliki jumlah bit 1 genap.</p>
    <pre>{'Posisi   1  2  3  4  5  6  7\nPeran   p1 p2 d3 p4 d5 d6 d7\nData     ?  ?  1  ?  0  1  0\nKirim    1  0  1  1  0  1  0'}</pre>
    <p>p1 = d3 ⊕ d5 ⊕ d7 = 1. p2 = d3 ⊕ d6 ⊕ d7 = 0. p4 = d5 ⊕ d6 ⊕ d7 = 1. Saat menerima, ikutkan bit parity dalam XOR setiap kelompok.</p>
    <h3>Klik posisi yang berubah saat transmisi</h3>
    <div className="flex gap-1">{[...kata].map((b,i)=><button key={i} className="tab" aria-pressed={pos===i} aria-label={'Error posisi '+(i+1)} onClick={()=>pilih(i)}><small className="block">{i+1}</small>{b}</button>)}</div>
    <button className="opsi my-2 text-sm" onClick={()=>pilih(-1)}>Tanpa error</button>
    <pre>{cek.map((s,i)=>'s'+2**i+' ('+['1,3,5,7','2,3,6,7','4,5,6,7'][i]+') = '+[...s].join(' ⊕ ')+' = '+syndrome[2-i]).join('\n')}</pre>
    <p><b>Syndrome s4 s2 s1 = {syndrome}₂ = {hasil.pos}.</b> {hasil.pos?'Balik posisi '+hasil.pos+'.':'Tidak perlu membalik bit dengan asumsi maksimal satu error.'} Codeword sesudah pemeriksaan adalah {benar}. Ambil posisi 3, 5, 6, 7 untuk memperoleh 1010.</p>
    <h3>Bedakan jarak dan kemampuan kode</h3>
    <p>Jarak Hamming adalah jumlah posisi berbeda. Contoh 1010 ⊕ 0011 = 1001, jadi jaraknya 2. Jarak minimum d_min adalah jarak terkecil di antara semua pasangan codeword sah yang berbeda.</p>
    <p>Jika hanya mendeteksi, batasnya d_min − 1. Untuk koreksi, batasnya ⌊(d_min − 1)/2⌋. Hamming (7,4) memiliki d_min = 3, jadi bisa mengoreksi satu error atau mendeteksi hingga dua jika hanya memeriksa. Jika dua bit berubah, korektor satu bit bisa salah membalik bit ketiga.</p>
  </>
  return <>
    <h3>Bangun parity genap dua dimensi</h3>
    <p>XOR (⊕) bernilai 1 jika jumlah satu ganjil. Tambahkan VRC di kanan setiap baris agar jumlah satu genap. Untuk 1011, 0110 dan 1100, VRC masing-masing 1, 0 dan 0. XOR tiga baris lengkap menghasilkan LRC 00011 termasuk bit sudut.</p>
    <h3>Klik satu bit yang ingin kamu rusak</h3>
    <p>Kolom V dan baris L adalah VRC dan LRC. Kolom serta baris bertanda ⊕ menampilkan hasil pemeriksaan. Setiap klik memindahkan satu error.</p>
    <div className="grid grid-cols-7 gap-1 my-3 text-center items-center font-mono text-sm max-w-md">
      {['','1','2','3','4','V','⊕'].map(x=><b key={x}>{x}</b>)}
      {blok.map((s,i)=><div key={i} className="contents">
        <b>{i===3?'L':i+1}</b>
        {[...s].map((b,j)=><button key={j} className="tab" aria-label={'Baris '+(i+1)+' kolom '+(j+1)} aria-pressed={i===r&&j===c} onClick={()=>pilih(i*5+j)}>{b}</button>)}
        <b className={baris[i]?'salah':''}>{baris[i]}</b>
      </div>)}
      <b>⊕</b>{kolom.map((x,i)=><b key={i} className={x?'salah':''}>{x}</b>)}
    </div>
    <button className="opsi text-sm" onClick={()=>pilih(-1)}>Tanpa error</button>
    <p className="bahas tepat">{pos<0?'Semua XOR nol.':('XOR baris '+(r+1)+' dan kolom '+(c+1)+' bernilai 1. Balik bit '+(r===3&&c===4?'sudut':r===3?'LRC':c===4?'VRC':'data')+' di perpotongannya dari '+blok[r][c]+' menjadi '+hasil.asli[r][c]+'.')} Buang kolom V dan baris L untuk membaca data asli 1011 · 0110 · 1100.</p>
    <p>Satu parity mendeteksi perubahan berjumlah ganjil tanpa menunjukkan lokasinya. Koreksi di atas mengasumsikan tepat satu bit rusak saat ada kegagalan. Empat perubahan di sudut persegi panjang dapat lolos karena setiap baris dan kolom terkait berubah dua kali.</p>
  </>
}

export function MateriUas({awal,paket,kembali,latihan,topikAwal,data,catat}:{
  topikAwal:number,data:Hasil,catat:(k:string,v:string)=>void,
  awal:number, paket:string, kembali:()=>void, latihan:(i:number)=>void
}){
  const [i,pilih]=useState(topikAwal)
  function buka(j:number){pilih(j);window.scrollTo(0,0)}
  return <section className="uas">
    <div className="flex flex-wrap gap-3 justify-between items-center">
      <div><div className="font-mono text-xs font-bold text-blue-700">KOMDAT JARKOM / GASAL 2026–2027</div>
        <h1 className="text-3xl font-bold mt-1">Materi UAS</h1></div>
      <button className="opsi text-sm" onClick={kembali}>Kembali ke {paket} · {kode(awal)}</button>
    </div>
    <p className="my-3 text-sm text-slate-600">Pilih bagian sesuai kisi-kisi. Kamu bisa mengubah contoh di sini tanpa mengubah jawaban atau skor simulasi.</p>
    <nav className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4" aria-label="Bagian materi">
      {topik.map((v,j)=><button className="pilih text-left text-sm" key={v} aria-pressed={j===i} onClick={()=>buka(j)}>
        <span className="font-mono block text-xs">{kode(j)} · {[30,...bobot][j]} poin</span><b>{v}</b>
      </button>)}
    </nav>
    <article className="materi-uas bg-white border border-stone-300 p-4 sm:p-6" key={i}>
      <div className="tujuan">{[
        'Setelah belajar, coba jelaskan mengapa batas Shannon tetap berlaku ketika jumlah level ditambah.',
        'Tujuanmu adalah membedakan masalah jarak dan gangguan listrik, lalu menguji dugaanmu.',
        'Mulai dengan enam bit nol, lalu ubah satu bit menjadi 1. Perhatikan skema mana yang mengubah seluruh sisa sinyal.',
        'Bandingkan 3, 4, 7 dan 8 nol. Cari tahu kapan pelanggaran pertama muncul.',
        'Untuk bit yang sama, bandingkan tinggi, jumlah siklus, dan arah awal gelombang.',
        'Coba rusak satu bit data, satu VRC, dan satu LRC secara bergantian. Kapan isi data berubah?',
        'Coba balik posisi 4 lalu 5. Amati kelompok XOR mana yang berubah dan mengapa.'
      ][i]}</div>
      <h2 className="text-xl font-bold">{kode(i)} · {topik[i]}</h2>
      {i===0?<Konsep/>:i===1?<Kabel/>:i===3?<Scrambling/>:i===2||i===4?<Sinyal modulasi={i===4}/>:<Koreksi hamming={i===6}/>}
      <div className="mt-6 bg-blue-50 p-4">
        <b className="text-blue-800">Cek pemahaman</b>
        <p>{cekDiri[i][0]}</p>
        <details><summary className="cursor-pointer font-bold text-sm text-blue-800">Lihat pembahasan</summary><p>{cekDiri[i][1]}</p></details>
      </div>
      <KuisCepat key={i} i={i} data={data} catat={catat}/>
      <div className="flex flex-wrap gap-3 mt-5 justify-between">
        <button className="utama" onClick={()=>latihan(i)}>Kerjakan {kode(i)} di {paket} →</button>
        {i<6&&<button className="opsi" onClick={()=>buka(i+1)}>Lanjut materi {kode(i+1)}</button>}
      </div>
    </article>
  </section>
}
function Kapasitas(){
  const [b,lebar]=useState(3)
  const [m,level]=useState(8)
  const [d,derau]=useState(10)
  const rasio=10**(d/10)
  const n=2*b*Math.log2(m)
  const sh=b*Math.log2(1+rasio)
  const fmt=(x:number)=>x.toLocaleString('id-ID',{maximumFractionDigits:3})
  return <div className="kanal">
    <div className="label-lab">Eksperimen · Kapasitas kanal</div>
    <p>Coba naikkan M saja. Kapan penambahan level berhenti menaikkan batas laju bit?</p>
    <div className="grid sm:grid-cols-3 gap-4">
      <label>Lebar pita · {b} kHz<input type="range" min={1} max={12} value={b} onChange={e=>lebar(+e.target.value)}/></label>
      <label>Level · {m}<input type="range" min={1} max={6} value={Math.log2(m)} onChange={e=>level(2**Number(e.target.value))}/></label>
      <label>SNR · {d} dB<input type="range" min={-10} max={40} value={d} onChange={e=>derau(+e.target.value)}/></label>
    </div>
    <p>S/N = 10^({d}/10) ≈ {fmt(rasio)}. Karena B dalam kHz, hasilnya langsung dalam kbps.</p>
    {[n,sh].map((v,i)=><div className="mb-3" key={i}>
      <b>{i?'Shannon':'Nyquist'}</b> · {i?b+' × log₂(1 + '+fmt(rasio)+')':'2 × '+b+' × '+Math.log2(m)} ≈ {fmt(v)} kbps
      <div className="strip"><span style={{flex:'none',width:100*v/Math.max(n,sh)+'%',background:i?'#0b876d':'#315be4'}}/></div>
    </div>)}
    <strong aria-live="polite">Batas gabungan ≈ {fmt(Math.min(n,sh))} kbps.</strong> {n<sh?'Nyquist lebih rendah. Tambah level dan bandingkan lagi.':'Shannon lebih rendah. Coba tingkatkan SNR dengan lebar pita dan level tetap.'}
    <button className="opsi block mt-3" onClick={()=>{lebar(3);level(8);derau(10)}}>Kembali ke contoh awal</button>
  </div>
}
