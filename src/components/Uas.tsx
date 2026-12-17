import { Beranda } from './Beranda'
import { Diagram } from './Diagram'
import { useState } from 'react'
import { paket, type Paket } from '../data/uas'
import { MateriUas } from './MateriUas'
import { grafik, bobot, gelombang, judul, uraian } from '../engine/uas'
import './uas.css'

type Isian = Record<string,string>
const key='komdat-uas-2627-v1'
const bagian=['A',...judul.map((_,i)=>'B'+(i+1))]
const maks=[30,...bobot]
function baca():Isian {
  try { return JSON.parse(localStorage.getItem(key) || '{}') ?? {} }
  catch { return {} }
}

function manual(p:Paket,s:Isian,n:number){
  if(s['mode'+n])return s['mode'+n]==='pena'
  return gelombang(p,n===4).some(g=>s['gambar'+g.nama])
}

function nilai(p:Paket,s:Isian,n:number) {
  if(!s['cek'+n]) return 0
  if(!n) return p.soal.reduce((sum,[,k],i)=>{
    if(s['a'+i]!==String(k)) return sum
    return sum+(k?2:1+Number(s['p'+i]||0))
  },0)
  if(n===2||n===4) return gelombang(p,n===4).reduce((sum,g)=>
    sum+(manual(p,s,n)?Number(s["nilai"+g.nama]||0):g.kunci.every((v,j)=>s[g.nama+j]===v)?g.poin:0),0)
  return uraian(p,n-1).rubrik.reduce((sum,_,j)=>sum+Number(s['r'+n+j]||0),0)
}

function Gelombang({p,n,s,set,cek}:{p:Paket,n:number,s:Isian,set:(k:string,v:string)=>void,cek:boolean}) {
  const bits=[...(n===2?p.line:p.modulasi)]
  const pena=manual(p,s,n)
  return <>
    {!cek&&<div className="flex mt-4 text-sm">
      <button className="opsi" aria-pressed={pena} onClick={()=>set('mode'+n,'pena')}>Gambar bebas</button>
      <button className="opsi" aria-pressed={!pena} onClick={()=>set('mode'+n,'bit')}>Klik diagram</button>
    </div>}
    <p className="text-sm text-slate-600 mt-2">{pena?
      cek?'Bandingkan goresan biru dengan kunci hijau putus-putus. Beri nilai sesuai ketepatan bentuk dan waktu transisi.':
      'Tekan dan geser di bidang diagram. Garis vertikal putus-putus menandai tengah bit. Di layar kecil, geser lewat deretan angka bit. Gambar dinilai mandiri setelah diperiksa.':
      cek?'Kolom merah menandai bit yang keliru atau kosong. Garis hijau menunjukkan kunci.':'Klik kolom bit langsung di diagram. Klik lagi untuk mengganti bentuk atau mengosongkannya. Setiap diagram dinilai otomatis jika semua bit tepat.'}</p>
    {gelombang(p,n===4).map(({nama,kunci,opsi,poin,aturan})=>{
    const isi=bits.map((_,i)=>s[nama+i])
    const awal=nama==='NRZI'||nama==='Differential Manchester'?p.awal:undefined
    return <div key={nama} className="my-5">
      <strong>{nama} · {poin} poin</strong> <span className="text-sm text-slate-600">{aturan}</span>
      <Diagram key={p.nama+nama} nama={nama} bits={bits} awal={awal} cek={cek}
        klik={pena?undefined:{
          nilai:isi, bentuk:isi.map((v,i)=>grafik(v,i?isi[i-1]:awal)),
          benar:isi.map((v,i)=>v===kunci[i]),
          pilih:i=>set(nama+i,opsi[opsi.indexOf(isi[i])+1]||'')
        }}
        isi={s['gambar'+nama]||''} simpan={v=>set('gambar'+nama,v)}
        contoh={kunci.map((v,i)=>grafik(v,i?kunci[i-1]:awal))}/>
        {cek&&!pena&&<div className={'bahas '+(isi.every((v,j)=>v===kunci[j])?'tepat':'salah')}>
          {isi.every((v,j)=>v===kunci[j])?'Semua interval tepat.':kunci.map((v,j)=>v===isi[j]?null:
            <div key={j}>Bit {j+1} (data {bits[j]}) · {isi[j]||'kosong'} → {v}{nama==='NRZI'?' · '+(bits[j]==='1'?'Balik':'Tahan')+' level '+(j?kunci[j-1]:awal)+'V.':nama==='Differential Manchester'?' · '+(bits[j]==='0'?'Balik di awal.':'Tahan di awal.')+' Selalu balik di tengah.':''}</div>)}
        </div>}
        {cek&&pena&&(s['gambar'+nama]?<label className="block mt-2 text-sm">Nilai mandiri <select value={s['nilai'+nama]||'0'} onChange={e=>set('nilai'+nama,e.target.value)}>
          {Array.from({length:poin+1},(_,j)=><option key={j} value={j}>{j} / {poin}</option>)}
        </select></label>:<p>Gambar kosong · 0 poin</p>)}
    </div>
  })}</>
}

export function Uas({beranda,belajar,buka}:{beranda:boolean,belajar:boolean,buka:(v:boolean)=>void}){
  const [data,ubah]=useState(baca)
  const [gagal,warn]=useState(false)
  const idx=Number(data.paket||0)
  const p=paket[idx]
  const state=(index:number)=>Object.fromEntries(Object.entries(data).filter(([k])=>k.startsWith(index+'.')).map(([k,v])=>[k.slice(2),v]))
  const s=state(idx)
  const [topik,pilihTopik]=useState<number|null>(null)
  const n=Number(s.hal||0)
  const cek=!!s['cek'+n]
  const q=uraian(p,n-1)
  const skor=bagian.map((_,i)=>nilai(p,s,i))
  const jumlah=skor.reduce((a,b)=>a+b,0)
  function simpan(next:Isian){
    ubah(next)
    try {localStorage.setItem(key,JSON.stringify(next));warn(false)} catch {warn(true)}
  }
  function set(k:string,v:string){simpan({...data,[idx+'.'+k]:v})}
  function pindah(i:number){set('hal',String(i));window.scrollTo(0,0)}
  function beri(k:string,max:number) {
    return <label className="block mt-2 text-sm font-semibold">Nilai mandiri <select value={s[k]||'0'} onChange={e=>set(k,e.target.value)}>
      {Array.from({length:max+1},(_,a)=><option key={a} value={a}>{a} / {max}</option>)}
    </select></label>
  }
  function catatan(k:string,label:string){
    return <textarea aria-label={label} rows={n?7:2} placeholder={label} readOnly={cek} value={s[k]||''} onChange={e=>set(k,e.target.value)}/>
  }
  function catat(k:string,v:string){simpan({...data,[k]:v})}
  function ulang(){
    if(!confirm('Hapus jawaban dan nilai bagian '+bagian[n]+' di '+p.nama+' saja?'))return
    const reset=['cek'+n,'b'+n,'mode'+n]
    if(n===0)p.soal.forEach((_,j)=>reset.push('a'+j,'c'+j,'p'+j))
    if(n===2||n===4)gelombang(p,n===4).forEach(g=>reset.push('gambar'+g.nama,'nilai'+g.nama,...g.kunci.map((_,i)=>g.nama+i)))
    else q.rubrik.forEach((_,j)=>reset.push('r'+n+j))
    const next={...data}
    reset.forEach(k=>delete next[idx+'.'+k])
    simpan(next)
    window.scrollTo(0,0)
  }
  if(beranda){
    const nilaiPaket=paket.map((x,index)=>{
      const st=state(index)
      return bagian.map((_,i)=>st['cek'+i]?nilai(x,st,i):null)
    })
    return <>{gagal&&<p role="alert">Progres gagal disimpan. Jangan tutup halaman.</p>}
      <Beranda data={data} catat={catat} skor={nilaiPaket} idx={idx} n={n}
        materi={i=>{pilihTopik(i);buka(true)}}
        ujian={(i,index)=>{simpan({...data,paket:String(index),[index+'.hal']:String(i)});pilihTopik(null);buka(false)}}/></>
  }
  if(belajar)return <MateriUas awal={n} topikAwal={topik??n} data={data} catat={catat} paket={p.nama} kembali={()=>{pilihTopik(null);buka(false)}}
    latihan={i=>{pilihTopik(null);pindah(i);buka(false)}}/>
  return <section className="uas">
    <div className="flex items-center justify-between gap-3">
      <div><div className="font-mono text-xs font-bold text-blue-700">KOMDAT JARKOM / GASAL 2026–2027</div>
        <h1 className="text-3xl font-bold tracking-tight mt-1">Simulasi UAS</h1></div>
      <div className="text-right"><small>Skor {p.nama}</small><div className="font-mono text-2xl font-bold">{jumlah}<span className="text-slate-500 text-base"> / 100</span></div></div>
    </div>
    <p className="my-3 text-sm text-slate-600">Kerjakan tanpa buku. Kalkulator ilmiah diperbolehkan. Kunci dan pembahasan dibuka per bagian setelah kamu memeriksa jawaban.</p>
    <div className="grid grid-cols-3 gap-2">
      {paket.map((x,i)=><button key={i} className="pilih text-left" aria-pressed={idx===i} onClick={()=>simpan({...data,paket:String(i)})}>
        <b>{x.nama}</b><span className="hidden sm:block text-sm">{x.fokus}</span>
      </button>)}
    </div>
    <div className="flex gap-1 my-4">
      {bagian.map((v,i)=><button key={v} aria-pressed={i===n} title={judul[i-1]||'Benar atau salah'} className="tab" onClick={()=>pindah(i)}>
        {v}<small className="block font-normal">{s['cek'+i]?skor[i]:'–'}/{maks[i]}</small>
      </button>)}
    </div>
    <div className="flex flex-wrap gap-3 mb-3 text-sm text-blue-700 font-semibold">
      <button onClick={()=>{pilihTopik(n);buka(true)}} className="underline underline-offset-4">Materi UAS · {bagian[n]}</button>
      <button onClick={()=>pindah(2)}>✎ Gambar diagram B2 · Line coding</button>
      <button onClick={()=>pindah(4)}>✎ Gambar diagram B4 · Modulasi</button>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 mb-3">
      <span>{gagal?'Penyimpanan gagal. Jangan tutup halaman.':'Tersimpan di peramban ini'} · {bagian.filter((_,i)=>s['cek'+i]).length}/7 bagian diperiksa</span>
      <button className="underline" onClick={()=>{
        if(window.confirm('Hapus semua jawaban dan nilai '+p.nama+' saja?')) simpan(Object.fromEntries(Object.entries(data).filter(([k])=>!k.startsWith(idx+'.'))))
      }}>Ulangi {p.nama}</button>
    </div>
    <article className="bg-white border border-[#dfddd4] p-4 sm:p-6">
      {cek&&<div className="baris-lab mb-4"><strong>Skor {bagian[n]} · {skor[n]} / {maks[n]}</strong><button className="opsi text-sm" onClick={ulang}>Ulangi bagian {bagian[n]}</button></div>}
      <h2 className="text-xl font-bold">{bagian[n]} · {judul[n-1]||'Benar atau salah'} <span className="text-sm text-blue-700">/ {maks[n]} poin</span></h2>
      {!n?<>
        <p className="mt-2 text-sm text-slate-600">Pilih satu jawaban per pernyataan. Jika salah, tulis kalimat yang benar. Dalam latihan ini, pernyataan salah bernilai 1 poin untuk pilihan dan 1 poin untuk pembetulan. Pernyataan benar bernilai 2 poin.</p>
        {p.soal.map(([t,k,alasan],i)=>{
          const a=s['a'+i], cocok=a===String(k)
          return <div key={i} className="border-t border-stone-200 mt-5 pt-5">
            <div className="flex flex-wrap gap-3 items-start">
              <span className="font-mono text-sm text-blue-700 font-bold">{String(i+1).padStart(2,'0')}</span>
              <p className="flex-1 min-w-[min(100%,14rem)]">{t}</p>
              <div className="flex gap-1 ml-auto">{[true,false].map(v=><button className="opsi" disabled={cek} key={String(v)} aria-pressed={a===String(v)} onClick={()=>set('a'+i,String(v))}>{v?'Benar':'Salah'}</button>)}</div>
            </div>
            {a==='false'&&catatan('c'+i,'Pembetulan nomor '+(i+1))}
            {cek&&<div className={'bahas '+(cocok?'tepat':'salah')}><b>{!a?'Kosong':cocok?'Tepat':'Keliru'} · Kunci {k?'Benar':'Salah'}</b> — {alasan}
              {!k&&cocok&&(s['c'+i]?.trim()?beri('p'+i,1):<p>Pembetulan kosong, 0 poin tambahan.</p>)}
            </div>}
          </div>
        })}
      </>:<>
        <p className={'whitespace-pre-wrap mt-3 '+(n===5?'font-mono text-sm':'')}>{q.soal}</p>
        {n===2||n===4?<Gelombang {...{p,n,s,set,cek}}/>:<>
          {catatan('b'+n,'Tulis jawaban dan langkah pengerjaan')}
          {cek&&<><h3 className="font-bold mt-4">Pembahasan dan rubrik</h3>
            <p className="text-sm">Beri poin sesuai bagian yang berhasil kamu jelaskan. Skor langsung diperbarui.</p>
            {q.rubrik.map(([max,teks],j)=><div className="bahas tepat whitespace-pre-wrap" key={j}>{teks}{s['b'+n]?.trim()?beri('r'+n+j,max):<p>Jawaban kosong · 0/{max}</p>}</div>)}
          </>}
        </>}
      </>}
      <div className="flex flex-wrap justify-between items-center gap-3 mt-6 pt-4 border-t border-stone-200">
        {cek?<b>Skor {bagian[n]} · {skor[n]}/{maks[n]}</b>:<button className="utama" onClick={()=>{
          if(window.confirm('Lihat pembahasan dan akhiri pengerjaan bagian '+bagian[n]+'? Isian kosong bernilai nol.')) {
            set('cek'+n,'1');window.scrollTo(0,0)
          }
        }}>Periksa bagian {bagian[n]}</button>}
        <button className="opsi" onClick={()=>pindah((n+1)%7)}>{n===6?'Kembali ke A':'Lanjut ke B'+(n+1)} →</button>
      </div>
    </article>
  </section>
}
