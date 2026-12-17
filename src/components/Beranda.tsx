import { useState } from 'react'
import { ArrowRight, BookOpen, CircleCheck, Lightbulb, RotateCcw, ChevronRight, Activity, Target, Radio } from 'lucide-react'
import { latihanCepat } from '../data/latihanCepat'
import { bobot, judul, gelombang, grafik } from '../engine/uas'

const nama=['Konsep dasar',...judul]
const kode=(i:number)=>i?'B'+i:'A'
const poin=[30,...bobot]
const deskripsi=['Sinyal, kapasitas kanal, multiplexing dan CRC','Jarak, gangguan dan pilihan kabel','Enam cara menggambar sinyal digital','Substitusi B8ZS dan HDB3','Bentuk gelombang ASK, FSK dan BPSK','Cari kesalahan pada baris dan kolom','Hitung syndrome dan jarak Hamming']
export type Hasil=Record<string,string>
export function jumlahTepat(data:Hasil,i:number){
  return latihanCepat[i].filter((_,j)=>data['cepat'+i+j]==='1').length
}

export function KuisCepat({i,data,catat}:{i:number,data:Hasil,catat:(k:string,v:string)=>void}){
  const daftar=latihanCepat[i]
  const belum=daftar.findIndex((_,j)=>data['cepat'+i+j]!=='1')
  const [j,ganti]=useState(Math.max(0,belum))
  const [jawab,pilih]=useState(-1)
  const [hint,bantu]=useState(false)
  const [tanya,opsi,kunci,tips,bahas]=daftar[j]
  const tepat=jawab===kunci
  const total=jumlahTepat(data,i)
  const urutan=[0,1,2].map(x=>(x+i+j*2)%3)
  function lanjut(){
    ganti(belum>=0?belum:(j+1)%daftar.length)
    pilih(-1)
    bantu(false)
  }
  return <section className="cepat">
    <div className="baris-lab"><span className="label-lab"><Target size={16}/> Latihan cepat · {kode(i)}</span><b>{total}/3 tepat</b></div>
    <div className="strip">{daftar.map((_,k)=><span key={k} className={data['cepat'+i+k]==='1'?'ok':k===j?'aktif':''}/>)}</div>
    <h3>{tanya}</h3>
    {urutan.map((v,k)=><button key={v} disabled={jawab>=0} className={'jawab '+(jawab<0?'':v===kunci?'ok':v===jawab?'meleset':'')} onClick={()=>{
      pilih(v);catat('cepat'+i+j,v===kunci?'1':'0')
    }}><b>{'ABC'[k]}</b>{opsi[v]}{jawab>=0&&v===kunci&&<CircleCheck size={18}/>}</button>)}
    {jawab<0?<button className="kiat" onClick={()=>bantu(!hint)}><Lightbulb size={17}/>{hint?tips:'Beri aku petunjuk'}</button>:
      <div aria-live="polite" className="mt-4">
        <strong>{tepat?'Tepat!': 'Belum tepat. Jawaban yang benar '+opsi[kunci]+'.'}</strong>
        <p>{bahas}</p>
        <button className="utama" onClick={lanjut}>{tepat?total===3?'Latih lagi':'Soal berikutnya':'Coba lagi'} <ArrowRight size={16}/></button>
      </div>}
  </section>
}

function Osiloskop(){
  const [bits,set]=useState('10110010')
  const data=gelombang({line:bits,modulasi:'',awal:'+',pulsa:'−'},false)
  const [id,pilih]=useState(1)
  const {kunci,aturan}=data[id]
  return <div className="scope">
    <div className="baris-lab">
      <span className="label-lab"><Activity size={15}/> Sinyal langsung</span>
      <select aria-label="Skema sinyal" value={id} onChange={e=>pilih(+e.target.value)}>
        {data.map((g,i)=><option key={i} value={i}>{g.nama}</option>)}
      </select>
    </div>
    <div className="scope-grid">
      {kunci.map((v,i)=><button key={i} aria-label={'Ubah bit '+(i+1)+' dari '+bits[i]} onClick={()=>set(bits.slice(0,i)+(bits[i]==='1'?0:1)+bits.slice(i+1))}>
        <svg viewBox="0 0 48 48" preserveAspectRatio="none">
          <path d={grafik(v,i?kunci[i-1]:id===1||id===5?'+':undefined)} stroke="currentColor" strokeWidth="2.4" vectorEffect="non-scaling-stroke" fill="none"/>
        </svg><span>{bits[i]}</span></button>)}
    </div>
    <p>Klik bit untuk mengubah sinyal. {aturan}</p>
  </div>
}

type Props={
  catat:(k:string,v:string)=>void
  data:Hasil
  skor:(number|null)[][]
  idx:number
  n:number
  materi:(i:number)=>void
  ujian:(i:number,p:number)=>void
}
export function Beranda({data,catat,skor,idx,n,materi,ujian}:Props){
  const selesai=skor.flat().filter(x=>x!==null).length
  const cepat=nama.map((_,i)=>jumlahTepat(data,i))
  const hilang=nama.map((_,i)=>skor.reduce((a,s)=>a+(s[i]===null?0:poin[i]-s[i]!),0))
  const fokus=hilang.indexOf(Math.max(...hilang))
  const salah=nama.findIndex((_,i)=>latihanCepat[i].some((_,j)=>data['cepat'+i+j]==='0'))
  const saran=hilang[fokus]?fokus:salah>=0?salah:cepat.findIndex(v=>v<3)
  const [aktif,set]=useState(saran<0?0:saran)
  return <section className="uas rumah">
    <div className="baris-lab kepala"><div><div className="label-lab">Komdat Jarkom / Gasal 2026–2027</div><h1>Ruang belajar</h1></div>
      <span className="lokal"><Radio size={16}/> Progres lokal</span></div>
    <div className="sampul">
      <div>
        <div className="label-lab">{saran<0?'Latihan cepat selesai':hilang[fokus]?'Prioritas ulasan':'Rekomendasi belajar'}</div>
        <h2>{saran<0?'Siap untuk simulasi?':kode(saran)+' · '+nama[saran]}</h2>
        <p>{saran<0?'Kamu sudah menjawab 21 latihan cepat dengan tepat. Uji lagi tanpa petunjuk.':hilang[fokus]?'Selisih terbesar dari nilai penuh ada di sini, '+hilang[fokus]+' poin dari bagian yang diperiksa. Cek juga nilai mandirimu.':deskripsi[saran]+'. Pelajari contoh, lalu jawab tiga soal singkat.'}</p>
        <div className="flex gap-2 flex-wrap"><button onClick={()=>saran<0?ujian(n,idx):materi(saran)}>{saran<0?'Buka simulasi':'Buka materi'} <ArrowRight size={17}/></button>
        <button onClick={()=>ujian(n,idx)}>{selesai?'Lanjutkan':'Simulasi'} · Paket {idx+1}</button></div>
      </div>
      <Osiloskop/>
    </div>
    <div className="ringkasan">
      <div><span>Latihan tepat</span><strong>{cepat.reduce((a,b)=>a+b,0)} <small>/ 21</small></strong></div>
      <div><span>Bagian diperiksa</span><strong>{selesai} <small>/ 21</small></strong></div>
      {skor.map((s,i)=><button key={i} onClick={()=>ujian(Number(data[i+'.hal']||0),i)}>
        <span>Paket {i+1} <ChevronRight size={15}/></span>
        <strong>{s.some(v=>v!==null)?s.reduce<number>((a,b)=>a+(b??0),0):'—'} <small>/ 100</small></strong>
      </button>)}
    </div>
    <div className="dua-kolom">
      <div>
        <h2>Peta belajar</h2>
        <p className="pengantar">Pilih topik untuk latihan cepat. Tiga garis menunjukkan jawaban terakhir tiap soal.</p>
        <div className="peta">
          {nama.map((v,i)=><button key={v} aria-pressed={aktif===i} onClick={()=>{
            set(i)
            if(window.innerWidth<850)document.getElementById('latihan-cepat')?.scrollIntoView({block:'start'})
          }}><span>{kode(i)}</span><b>{v}<small>{poin[i]} poin</small></b>
          <span className="strip" aria-label={cepat[i]+' tepat'}>{latihanCepat[i].map((_,j)=><span key={j} className={data['cepat'+i+j]==='1'?'ok':data['cepat'+i+j]==='0'?'miss':''}/>)}</span>
          <ChevronRight size={16}/></button>)}
        </div>
      </div>
      <div id="latihan-cepat">
        <KuisCepat key={aktif} i={aktif} data={data} catat={catat}/>
        <div className="aksi-lab"><button onClick={()=>materi(aktif)}><BookOpen size={17}/> Materi {kode(aktif)}</button>
          <button onClick={()=>ujian(aktif,idx)}><RotateCcw size={16}/> Simulasi {kode(aktif)}</button></div>
        <p className="pengantar">Skor paket mencakup nilai mandiri. Latihan cepat tidak mengubah skor simulasi.</p>
      </div>
    </div>
  </section>
}
