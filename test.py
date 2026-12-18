from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as q:
 b=q.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page()
 p.on('pageerror',lambda e:print('ERROR',e));p.goto(Path('index.html').resolve().as_uri());p.wait_for_timeout(300)
 p.click('#sound');p.keyboard.press('Escape');p.click('#save');p.click('#load')
 print(p.evaluate("""()=>{
 let log=[],seen=new Set()
 function choose(n){let el=[...document.querySelectorAll('#choices button')].find((b,i)=>!b.disabled&&current.choices[i].next===n);if(!el)throw Error(room()+' '+n);el.click();current=DATA.conversations[room()].nodes[n]}
 let current
 for(let i=0;i<order.length;i++){
 if(world.index!==i)throw Error('door '+i)
 for(let o of objects){if(!pathfind(pos,o,walk))throw Error('path '+room()+o.name);if(['inspect','oddity'].includes(o.kind)){o.action();seen.add(session);closeDialogue()}}
 objects[0].action();current=DATA.conversations[room()].nodes.intro
 if(room()==='escape')break
 if(room()==='memory'){choose('mimi');choose('intro')}
 if(!current.choices.some(c=>c.next==='done'))choose('verified')
 choose('done');choose(null);objects.find(o=>o.name==='Next sector').action()
 }
 for(let end of ['hope','life','last','came_back','ascension','isolation','forgotten']){
 dialogue('escape');current=DATA.conversations.escape.nodes.intro;choose(end);choose(null);if(!cineActive||ending!==end)throw Error(end);log.push(ending);cinematic.querySelector('button').click()
 }
 return [seen.size,log,order.length]
}"""))
