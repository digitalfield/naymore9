from pathlib import Path
js=Path('index.html').read_text().split('<script>')[1].split('</script>')[0]
test=Path('test.py').read_text().split('"""')[1]
Path('/tmp/test.js').write_text("""
class Element{
 constructor(){this.style={};this.dataset={};this.children=[];this.nodes={};this.clientWidth=1200;this.clientHeight=800}
 querySelector(k){return this.nodes[k]??=new Element()}
 querySelectorAll(k){return k==='#choices button'?this.querySelector('#choices').children:[]}
 createElement(){return new Element()}
 replaceChildren(){this.children=[]}
 append(e){this.children.push(e)}
 prepend(){}
 click(){this.onclick()}
 getContext(){return new Proxy({},{get:()=>()=>({addColorStop(){}})})}
}
const document=new Element(),window={addEventListener(){}},innerWidth=1200,innerHeight=800,requestAnimationFrame=()=>1,cancelAnimationFrame=()=>{}
document.body=new Element()
"""+js+"\ncinematic.querySelector('button').click();draw(10);console.log(("+test+")());process.exit()")
