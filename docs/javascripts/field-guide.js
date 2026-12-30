(() => {
  const villages = [['Kazan',103,102],['Mizumi',144,111],['Kazehara',106,135],['Iwayama',137,144]]
  function locator(root) {
    const [x,y] = root.querySelectorAll('input')
    const mark = root.querySelector('.kb-crosshair')
    const board = root.querySelector('.kb-compass')
    const output = root.querySelector('output')
    function update() {
      const a = x.valueAsNumber, b = y.valueAsNumber
      const valid = [a,b].every(n => Number.isInteger(n) && n>=0 && n<=249)
      mark.hidden = !valid
      if (!valid) {
        output.textContent = 'Enter X and Y from 0 to 249.'
        return
      }
      mark.style.left = (a+.5)*.4+'%'
      mark.style.top = (b+.5)*.4+'%'
      const quarter = (b<125?'North':'South')+(a<125?'west':'east')
      const gate = villages.find(([,vx,vy])=>a>=vx && a<=vx+1 && b>=vy && b<=vy+1)
      output.textContent = quarter+' · '+a+', '+b+(gate?' · '+gate[0]+' entrance':'')
    }
    for (const [name,a,b] of villages) {
      const button = document.createElement('button')
      button.type = 'button'
      const icon = document.createElement('img')
      icon.alt = ''
      icon.src = '../assets/maps/'+name.toLowerCase()+'-color.png'
      button.append(icon,name)
      button.addEventListener('click',()=>{x.value=a;y.value=b;update()})
      root.querySelector('.kb-village-buttons').append(button)
      const point = document.createElement('i')
      point.style.left = (a+1)*.4+'%'
      point.style.top = (b+1)*.4+'%'
      point.title = name
      board.append(point)
    }
    root.addEventListener('input',update)
    update()
    root.classList.add('is-ready')
  }
  function catalogue(tools) {
    const search = tools.querySelector('input')
    const selectors = Array.from(tools.querySelectorAll('select'))
    const paths = Array.from(document.querySelectorAll('.kb-pathbox'))
    const entries = Array.from(document.querySelectorAll('.kb-technique'))
    function update() {
      const q = search.value.trim().toLowerCase()
      entries.forEach(card=>{
        card.hidden = !card.textContent.toLowerCase().includes(q) ||
          selectors.some((s,i)=>s.value!=='All' && card.dataset[['element','rank','pool'][i]]!==s.value)
      })
      for (const path of paths) {
        path.querySelectorAll('.kb-elementbox').forEach(box=>{box.hidden=!box.querySelector('article:not([hidden])')})
        const n = path.querySelectorAll('article:not([hidden])').length
        path.hidden = n===0
        path.querySelector('small').textContent = n+(n===1?' technique':' techniques')
        document.querySelector('.kb-pathnav a[href="#'+path.id+'"]').hidden = path.hidden
      }
      const n = entries.filter(c=>!c.hidden).length
      tools.querySelector('[data-count]').textContent = n?n+' of '+entries.length+' techniques':'No matches. Reset the filters to see all techniques.'
    }
    tools.addEventListener('input',update)
    tools.addEventListener('change',update)
    tools.querySelector('button').addEventListener('click',()=>{
      search.value=''
      selectors.forEach(s=>s.value='All')
      update()
    })
    update()
    tools.hidden=false
  }
  function init() {
    for(const [selector,start] of [['[data-locator]',locator],['[data-tech-tools]',catalogue]]) {
      const root=document.querySelector(selector)
      if(root && !root.dataset.active){start(root);root.dataset.active='1'}
    }
  }
  if(typeof document$!=='undefined') document$.subscribe(init)
  else if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init)
  else init()
})()
