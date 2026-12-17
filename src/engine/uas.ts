import type { Paket } from '../data/uas'

export function grafik(v:string, prev?:string) {
  if(!v) return ''
  if(v.endsWith('T')||v.endsWith('°')) {
    const f=v==='2T'?2:1
    return Array.from({length:49},(_,i)=>(i?'L':'M')+i+' '+(24+(v==='180°'?17:-17)*Math.sin(i*Math.PI*f/24))).join(' ')
  }
  const y=(c:string)=>c==='+'?7:c==='−'?41:24
  return 'M0 '+y(prev?.at(-1)||v[0])+' V'+y(v[0])+' H24 V'+y(v.at(-1)!)+' H48'
}

const balik = (s:string) => s === '+' ? '−' : '+'
export function gelombang(p:Pick<Paket,'line'|'modulasi'|'awal'|'pulsa'>, modulasi:boolean) {
  const bits = [...(modulasi ? p.modulasi : p.line)]
  let nrzi = p.awal, ami = p.pulsa, diff = p.awal
  function baris(nama:string, poin:number, opsi:string[], kode:(b:string)=>string, aturan:string) {
    return {nama, poin, opsi, kunci:bits.map(kode), aturan}
  }
  if (modulasi) return [
    baris('ASK',3,['0','1T'],b=>b==='1'?'1T':'0','Bit 0 tanpa pembawa, bit 1 satu siklus.'),
    baris('FSK',3,['1T','2T'],b=>b==='1'?'2T':'1T','Bit 0 satu siklus, bit 1 dua siklus.'),
    baris('BPSK',4,['0°','180°'],b=>b==='1'?'180°':'0°','Bit 0 fase 0°, bit 1 fase 180°. Satu siklus per bit.')
  ]
  return [
    baris('NRZ-L',3,['+','−'],b=>b==='1'?'−':'+','0 positif, 1 negatif.'),
    baris('NRZI',3,['+','−'],b=>b==='1'?(nrzi=balik(nrzi)):nrzi,'Balik di awal 1. Level awal '+p.awal+'V.'),
    baris('Polar RZ',3,['+0','−0'],b=>b==='1'?'+0':'−0','1 positif, 0 negatif, lalu kembali ke nol di tengah.'),
    baris('Bipolar-AMI',3,['+','0','−'],b=>b==='1'?(ami=balik(ami)):'0','Pulsa 1 terakhir sebelum data '+p.pulsa+'V.'),
    baris('Manchester',3,['+−','−+'],b=>b==='1'?'−+':'+−','1 naik di tengah, 0 turun di tengah.'),
    baris('Differential Manchester',4,['+−','−+'],b=>{
      if(b==='0') diff=balik(diff)
      const awal=diff
      diff=balik(diff)
      return awal+diff
    },'Level awal '+p.awal+'V. Transisi awal untuk 0, selalu berbalik di tengah.')
  ]
}

export function substitusi(p:Pick<Paket,'scramble'|'jumlah'|'sebelumnya'>, n:4|8) {
  let tanda=p.sebelumnya, hitung=p.jumlah, pola='', sinyal=''
  const langkah:string[]=[]
  for(let i=0;i<p.scramble.length;) {
    if(p.scramble.startsWith('0'.repeat(n),i)) {
      const kode=n===8?'000VB0VB':hitung%2?'000V':'B00V'
      langkah.push('Bit '+(i+1)+'–'+(i+n)+' (sebelumnya '+tanda+(n===4?', hitungan '+hitung:'')+') → '+kode)
      pola+=kode
      for(const c of kode) {
        if(c==='B') tanda=balik(tanda)
        sinyal+=c==='0'?'0':tanda
      }
      hitung=0
      i+=n
    } else {
      const b=p.scramble[i++]
      pola+=b
      if(b==='1'){ tanda=balik(tanda); hitung++ }
      sinyal+=b==='0'?'0':tanda
    }
  }
  return {pola,sinyal,langkah}
}

const parity=(s:string)=>[...s].reduce((v,b)=>v^Number(b),0)
const flip=(s:string,i:number)=>s.slice(0,i)+(s[i]==='1'?'0':'1')+s.slice(i+1)
export function periksa(p:Pick<Paket,'blok'|'kata'>) {
  const baris=p.blok.map(parity)
  const kolom=[...p.blok[0]].map((_,i)=>parity(p.blok.map(r=>r[i]).join('')))
  const r=baris.indexOf(1), c=kolom.indexOf(1)
  const asli=p.blok.map((s,i)=>i===r?flip(s,c):s)
  const cek=[1,2,4].map(mask=>[...p.kata].filter((_,i)=>(i+1)&mask).join(''))
  const syndrome=cek.map(parity).reverse().join('')
  const pos=parseInt(syndrome,2)
  const benar=pos?flip(p.kata,pos-1):p.kata
  return {baris,kolom,r,c,asli,cek,syndrome,pos,benar}
}

export const judul=['Kabel UTP','Line coding','Scrambling','Modulasi digital','VRC dan LRC','Hamming (7,4)']
export const bobot=[13,19,10,10,10,8]
export function uraian(p:Paket,i:number):{soal:string, rubrik:[number,string][]} {
  const {baris,kolom,r,c,asli,cek,syndrome,pos,benar}=periksa(p)
  const d=p.jarak
  switch(i) {
    case 0: return {
      soal:p.kasus+'\n\nHitung panjang kanal dan evaluasi batas jaraknya. Bedakan dampak atenuasi dan interferensi berdasarkan gejala. Usulkan perbaikan beserta alasannya. Bandingkan struktur, biaya dan terminasi UTP dengan STP, lalu jelaskan cara menguji solusi.',
      rubrik:[[3,p.solusi[0]],[3,p.solusi[1]],[4,p.solusi[2]],[3,p.solusi[3]]]
    }
    case 2: {
      const b=substitusi(p,8), h=substitusi(p,4)
      const detail=(s:typeof b)=>s.langkah.join('. ')+'.\nPola   '+s.pola+'\nSinyal '+s.sinyal
      return {
        soal:'Data AMI = '+p.scramble+' ('+p.scramble.length+' bit). Pulsa terakhir sebelum data '+p.sebelumnya+'V. Pada HDB3 sudah ada '+p.jumlah+' pulsa normal sejak pelanggaran terakhir.\n\nSebagai pembanding, apakah 10000001 (enam nol) memicu B8ZS atau HDB3? Jelaskan. Lalu analisis data utama untuk kedua skema secara terpisah. Tandai posisi substitusi, tulis pola B/V dan seluruh level keluaran (+, −, 0). Jelaskan pilihan pola HDB3 di setiap blok.',
        rubrik:[[2,'Deretan nol AMI tidak memberi transisi untuk sinkronisasi. Enam nol hanya memicu HDB3 (ambang empat). Pada data utama kedua skema aktif karena ada minimal delapan nol berturut-turut. B berlawanan dengan pulsa terakhir, V sama.'],
        [4,'B8ZS memakai 000VB0VB. '+detail(b)],
        [4,'HDB3 memakai 000V jika ganjil dan B00V jika genap. Hitungan kembali nol setelah V. '+detail(h)]]
      }
    }
    case 4: return {
      soal:'Blok diterima dengan parity genap pada semua baris dan kolom, termasuk sudut kanan bawah. Tepat satu bit berubah. Empat baris pertama berisi 7 bit data dan 1 VRC. Baris ke-5 adalah LRC.\n\n'+p.blok.map((s,k)=>(k===4?'LRC':'D'+(k+1)+' ')+'   '+s.slice(0,7)+' | '+s[7]).join('\n')+'\n\nTuliskan hasil XOR tiap baris dan kolom. Tentukan koordinat error dari kiri atas mulai 1, koreksi blok, dan tulis empat kata data asli tanpa parity.',
      rubrik:[[2,'XOR baris dari atas = '+baris.join('')+'. Angka 1 menandai parity ganjil.'],[2,'XOR kolom dari kiri = '+kolom.join('')+'.'],[3,'Baris '+(r+1)+', kolom '+(c+1)+' ('+(r===4?'LRC':c===7?'VRC':'data')+'). Balik '+p.blok[r][c]+' menjadi '+asli[r][c]+'. Blok benar termasuk parity:\n'+asli.join('\n')],[3,'Buang kolom 8 dan baris 5. Data asli = '+asli.slice(0,4).map(s=>s.slice(0,7)).join(' · ')+'.']]
    }
    case 5: return {
      soal:'Terima '+p.kata+' dengan Hamming (7,4) parity genap. Urutan dari kiri p1 p2 d3 p4 d5 d6 d7. Paling banyak satu bit error.\n\nTunjukkan kelompok XOR dan syndrome s4 s2 s1. Tentukan posisi error jika ada, codeword benar dan data 4 bit. Secara terpisah, berapa maksimum error yang dijamin terdeteksi atau terkoreksi untuk kode dengan d_min = '+d+'?',
      rubrik:[[3,['1,3,5,7','2,3,6,7','4,5,6,7'].map((g,k)=>'s'+2**k+' ('+g+') = '+[...cek[k]].join(' ⊕ ')+' = '+parity(cek[k])).join('\n')],
      [1,'s4 s2 s1 = '+syndrome+' → '+(pos?'balik posisi '+pos:'tidak ada error dengan asumsi soal')+'.'],
      [2,'Codeword = '+benar+'. Ambil posisi 3, 5, 6, 7 → '+benar[2]+benar.slice(4)+'.'],
      [2,'Deteksi saja hingga d_min − 1 = '+(d-1)+' bit. Koreksi hingga ⌊(d_min − 1)/2⌋ = '+Math.floor((d-1)/2)+' bit.']]
    }
    default:return {soal:'Gambarkan setiap sinyal untuk data '+(i===1?p.line:p.modulasi)+'. '+(i===3?'Gunakan sinus beramplitudo satu. Setiap kotak berdurasi satu bit. ':''),rubrik:[]}
  }
}
