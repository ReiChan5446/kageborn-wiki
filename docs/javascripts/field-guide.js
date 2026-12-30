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
    const [element, pool] = tools.querySelectorAll('select')
    const list = document.querySelector('.kb-jutsu-list')
    if (!list) return
    const groups = [...list.querySelectorAll('details')]
    const cards = [...list.querySelectorAll('.kb-jutsu')]
    let previous = null
    function update() {
      const q = search.value.trim().toLowerCase()
      const filtering = q || element.value !== 'All' || pool.value !== 'All'
      if (filtering && !previous) previous = new Set(groups.filter(g=>g.open))
      for (const card of cards) {
        const text = card.querySelector('strong').textContent+' '+card.querySelector('p').textContent
        card.hidden = !text.toLowerCase().includes(q) ||
          (element.value !== 'All' && element.value !== card.dataset.element) ||
          (pool.value !== 'All' && pool.value !== card.dataset.pool)
      }
      for (const group of groups) {
        const n = group.querySelectorAll('article:not([hidden])').length
        group.hidden = !n
        group.querySelector('summary small').textContent = n+' jutsu'
        if (filtering) group.open = !!n
        else if (previous) group.open = previous.has(group)
      }
      if (!filtering) previous = null
      const n = cards.filter(c=>!c.hidden).length
      tools.querySelector('[data-count]').textContent = n ? n+' of '+cards.length+' jutsu' : 'No matches. Try another name or reset.'
    }
    function reveal() {
      const target = document.getElementById(location.hash.slice(1))
      if (!groups.includes(target)) return
      const parent = target.closest('.kb-style')
      if (parent) parent.open = true
      target.open = true
      target.scrollIntoView({block:'start'})
    }
    search.addEventListener('input',update)
    for (const select of [element,pool]) select.addEventListener('change',update)
    tools.querySelector('[data-reset]').addEventListener('click',()=>{
      search.value=''
      element.value=pool.value='All'
      update()
    })
    tools.querySelector('[data-fold]').addEventListener('click',()=>{
      for (const group of groups) group.open=false
      previous=null
    })
    tools.hidden=false
    update()
    window.addEventListener('hashchange',reveal)
    if (location.hash) reveal()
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
