import json,pathlib
def read(f):return pathlib.Path(f).read_text()
js=''.join('const '+k+'='+read(v+'.json')+';\n' for k,v in zip(['DATA','ROOMS','PORTRAITS','CINEMATICS'],['dialogue','rooms','portraits','cinematics']))+'\n'.join(read('src/'+v+'.js') for v in ['world','navigation','dialogue','game','film','cinematics'])
pathlib.Path('index.html').write_text(read('template.html').replace('<!-- SCRIPTS -->','<script>'+js.replace('</script','<\\/script')+'</script>'))
