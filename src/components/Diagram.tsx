import { useRef, useState, type PointerEvent } from 'react'
import { Pencil, Undo2, Trash2 } from 'lucide-react'

type Props = {
  nama:string
  bits:string[]
  awal?:string
  contoh:string[]
  isi:string
  simpan:(value:string)=>void
  cek:boolean
  klik?:{nilai:string[], bentuk:string[], benar:boolean[], pilih:(i:number)=>void}
}

export function Diagram({nama,bits,awal,contoh,isi,simpan,cek,klik}:Props) {
  const [lihat,tampilkan]=useState(true)
  const [draf,ubah]=useState('')
  const aktif=useRef<number|null>(null)
  const garis=useRef('')
  const w=48*bits.length
  const riwayat=isi?isi.split('|'):[]
  function tambah(e:PointerEvent<SVGSVGElement>){
    if(aktif.current!==e.pointerId)return
    const r=e.currentTarget.getBoundingClientRect()
    const x=Math.max(0,Math.min(w,w*(e.clientX-r.left)/r.width))
    const y=Math.max(0,Math.min(48,48*(e.clientY-r.top)/r.height))
    garis.current+=(garis.current?' L':'M')+x.toFixed(1)+' '+y.toFixed(1)
    ubah(garis.current)
  }
  function selesai(e:PointerEvent<SVGSVGElement>){
    if(aktif.current!==e.pointerId)return
    tambah(e)
    aktif.current=null
    simpan([...riwayat,garis.current].join('|'))
    garis.current=''
    ubah('')
  }
  return <div className="mt-3 border border-slate-300 bg-white">
    <div className="flex flex-wrap gap-2 items-center justify-between bg-slate-50 px-3 py-2 text-sm">
      <span className="flex items-center gap-2 text-blue-700"><Pencil size={15}/>Gambar kamu</span>
      {cek?<button className="text-teal-800 font-bold" onClick={()=>tampilkan(!lihat)}>{lihat?'Sembunyikan':'Tampilkan'} kunci hijau</button>:
      klik?<span>{klik.nilai.filter(Boolean).length} / {bits.length} bit terisi</span>:
      <div className="flex gap-4">
        <button disabled={!isi} className="flex gap-1 items-center disabled:opacity-40" onClick={()=>simpan(riwayat.slice(0,-1).join('|'))}><Undo2 size={15}/>Urungkan</button>
        <button disabled={!isi} className="flex gap-1 items-center disabled:opacity-40" onClick={()=>{if(confirm('Hapus gambar '+nama+'?'))simpan('')}}><Trash2 size={15}/>Hapus</button>
      </div>}
    </div>
    <div className="overflow-x-auto">
      <div className="pl-10 pr-4 py-2" style={{minWidth:bits.length*68+56}}>
        <div className="flex font-mono text-sm font-bold">{bits.map((b,i)=><span className="flex-1 text-center" key={i}>{b}</span>)}</div>
        <div className="relative">
          {['+V','0','−V'].map((v,i)=><span key={v} className="absolute -left-8 -translate-y-1/2 font-mono text-xs" style={{top:((7+i*17)/48*100)+'%'}}>{v}</span>)}
          <svg aria-label={'Kanvas '+nama} viewBox={'0 0 '+w+' 48'} preserveAspectRatio="none"
            className={'w-full h-40 block select-none '+(cek||klik?'':'touch-none cursor-crosshair')}
            onPointerDown={e=>{
              if(klik||cek||e.button!==0||aktif.current!==null)return
              e.currentTarget.setPointerCapture(e.pointerId)
              aktif.current=e.pointerId
              tambah(e)
            }}
            onPointerMove={tambah} onPointerUp={selesai} onPointerCancel={selesai} onLostPointerCapture={selesai}>
            {bits.map((_,i)=><g key={i} transform={'translate('+i*48+',0)'}>
              <rect width="48" height="48" fill={cek&&klik&&!klik.benar[i]?"#ffe4e6":i%2?'#f8fafc':'#fff'}/>
              <path d="M0 0V48 M48 0V48" stroke="#94a3b8" vectorEffect="non-scaling-stroke"/>
              <path d="M24 0V48 M0 7H48 M0 41H48" stroke="#cbd5e1" strokeDasharray="4 3" vectorEffect="non-scaling-stroke"/>
            </g>)}
            <path d={'M0 24H'+w} stroke="#64748b" vectorEffect="non-scaling-stroke"/>
            {awal&&<circle cx="1" cy={awal==='+'?7:41} r="1" fill="#334155"/>}
            <g stroke="#1d4ed8" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {klik?klik.bentuk.map((d,i)=><path key={i} transform={'translate('+i*48+',0)'} d={d} vectorEffect="non-scaling-stroke"/>):riwayat.map((d,i)=><path key={i} d={d} vectorEffect="non-scaling-stroke"/>)}
              <path d={draf} vectorEffect="non-scaling-stroke"/>
            </g>
            {cek&&lihat&&contoh.map((d,i)=><path key={i} transform={'translate('+i*48+',0)'} d={d} fill="none" stroke="#00845b" strokeWidth="3" strokeDasharray="8 3" vectorEffect="non-scaling-stroke"/>)}
          </svg>
          {klik&&<div className="absolute inset-0 flex">
            {klik.nilai.map((v,i)=><button className="sel" key={i} disabled={cek}
              aria-label={nama+' bit '+(i+1)+' '+(v||'kosong')}
              onClick={()=>klik.pilih(i)}>
              <span>{v==='1T'?'1 siklus':v==='2T'?'2 siklus':v||'?'}</span>
            </button>)}
          </div>}
          <div className={'flex justify-between font-mono text-xs text-slate-500 '+(klik?'mt-5':'')}><span>0</span><span>waktu →</span><span>{bits.length} Tᵦ</span></div>
        </div>
      </div>
    </div>
  </div>
}
