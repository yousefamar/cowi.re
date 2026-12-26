// Footprints from the first cow to the woman, then from the man to the second cow.
// The email covers the middle, so the walk pauses there.
for (const route of document.querySelectorAll('.route')) {
  const steps = document.createElementNS('http://www.w3.org/2000/svg', 'g')
  const tall = route.closest('.tall')
  const start = route === route.parentNode.querySelector('.route') ? 0 : 12
  const stride = tall ? 22 : 19, apart = tall ? 7.5 : 7, size = tall ? 1.05 : .95
  const length = route.getTotalLength(), count = Math.floor(length / stride)
  for (let i = 0; i <= count; i++) {
    const at = i * length / count
    const p = route.getPointAtLength(at), q = route.getPointAtLength(Math.min(at + 1, length)), o = route.getPointAtLength(Math.max(at - 1, 0))
    const angle = Math.atan2(q.y - o.y, q.x - o.x), side = i % 2 ? apart : -apart
    const shoe = document.createElementNS('http://www.w3.org/2000/svg', 'use')
    shoe.setAttribute('href', '#shoe')
    shoe.setAttribute('class', 'shoe')
    shoe.setAttribute('transform', `translate(${(p.x - Math.sin(angle) * side).toFixed(1)} ${(p.y + Math.cos(angle) * side).toFixed(1)}) rotate(${(angle * 180 / Math.PI).toFixed(1)}) scale(${size} ${side < 0 ? size : -size})`)
    shoe.style.animationDelay = `${(start + 8 * i / count - 24).toFixed(2)}s`
    steps.append(shoe)
  }
  route.after(steps)
}
document.documentElement.classList.add('walked')

const button = document.getElementById('copy'), line = document.getElementById('line')
// Opened from an invitation: the line to copy carries it. Browsers never send the part after the # to us.
if (/^#[\w-]{54}(\.[^\s#]*)?$/.test(location.hash)) {
  const code = document.createElement('span')
  code.className = 'code'
  code.textContent = 'cowi.re/' + location.hash
  line.replaceChildren('Read ', code, ' and set yourself up')
}
let reset
button.addEventListener('click', async () => {
  let ok = true
  try { await navigator.clipboard.writeText(line.textContent) } catch {
    const range = document.createRange()
    range.selectNodeContents(line)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    ok = document.execCommand('copy')
  }
  button.textContent = ok ? 'Copied' : 'Press Ctrl+C'
  clearTimeout(reset)
  reset = setTimeout(() => { button.textContent = 'Copy' }, 1800)
})
