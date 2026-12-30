(() => {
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
    for(const [selector,start] of [['[data-tech-tools]',catalogue]]) {
      const root=document.querySelector(selector)
      if(root && !root.dataset.active){start(root);root.dataset.active='1'}
    }
  }
  if(typeof document$!=='undefined') document$.subscribe(init)
  else if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init)
  else init()
})()
