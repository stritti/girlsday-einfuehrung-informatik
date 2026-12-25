/*!
 * Ersetzt <code class="js-blocks"> durch die Blöcke, die der MakeCode-Renderer
 * (verstecktes iframe, Kommunikation per postMessage) als Bild liefert.
 */
const ORIGIN = 'https://makecode.microbit.org'

export default function renderBlocks () {
  const renderer = document.createElement('iframe')

  window.addEventListener('message', ({ origin, source, data: msg }) => {
    if (origin !== ORIGIN || source !== renderer.contentWindow || msg?.source !== 'makecode') return

    if (msg.type === 'renderready') {
      for (const code of document.querySelectorAll('code.js-blocks')) {
        renderer.contentWindow.postMessage({
          type: 'renderblocks',
          id: code.id,
          code: code.textContent,
          options: { snippetMode: code.dataset.snippet !== 'false' }
        }, ORIGIN)
      }
    } else if (msg.type === 'renderblocks' && msg.uri?.startsWith('data:image/')) {
      const img = document.createElement('img')
      img.src = msg.uri
      img.alt = 'MakeCode-Blöcke'
      img.width = msg.width
      img.height = msg.height
      // Seitenverhältnis behalten (die allgemeine img-Regel würde verzerren),
      // für den Beamer vergrößern, aber nicht über die Folie hinaus
      const scale = Math.min(1.4, 900 / msg.width, 500 / msg.height)
      img.style.width = `${msg.width * scale}px`
      img.style.height = 'auto'
      document.getElementById(msg.id)?.replaceWith(img)
    }
  })

  renderer.id = 'makecoderenderer'
  Object.assign(renderer.style, { position: 'absolute', left: 0, bottom: 0, width: '1px', height: '1px' })
  renderer.src = `${ORIGIN}/--docs?render=1&lang=de`
  document.body.appendChild(renderer)
}
