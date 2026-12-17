import { readFileSync, writeFileSync } from 'node:fs'
import { basename } from 'node:path'

const read = path => readFileSync(path,'utf8')
const html = read('dist/index.html')
function asset(ext) {
  const name = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].find(m=>m[1].endsWith(ext))
  if (!name) throw new Error('Aset tidak ditemukan '+ext)
  return read('dist/assets/'+basename(name[1]))
}
const page = html.replace(/<link\b[\s\S]*?<\/head>/,()=>'<style>'+asset('.css')+'</style></head>')
  .replace('</body>',()=>'<script type="module">'+asset('.js').replaceAll('</script>','<\/script>')+'</script></body>')
writeFileSync('UAS-Jarkom.html',page)
