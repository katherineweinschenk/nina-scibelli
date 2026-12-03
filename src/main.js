import './style.css'
import './cursor.js'

const marqueePhrase = 'slow down' + '\u00a0'.repeat(8)
document.querySelector('.marquee-track').textContent = marqueePhrase.repeat(32)

// Hide the arrow after scrolling and on the desktop About page.
const scrollArrow = document.querySelector('.scroll-arrow')
const scrollContainer = document.querySelector('.site-content-area')
if (scrollArrow && scrollContainer) {
  const isAbout = window.location.pathname.includes('/about')
  const isMobile = window.matchMedia('(max-width: 700px)').matches
  if (isAbout && !isMobile) {
    scrollArrow.classList.add('hidden')
  } else {
    // Reset scroll position on fresh load so the arrow stays visible
    scrollContainer.scrollTop = 0

    let userHasScrolled = false
    scrollContainer.addEventListener('scroll', () => {
      userHasScrolled = true
      scrollArrow.classList.toggle('hidden', scrollContainer.scrollTop > 40)
    }, { passive: true })

    // Ignore any scroll shifts from fonts/images loading in the first second
    setTimeout(() => {
      if (!userHasScrolled) {
        scrollContainer.scrollTop = 0
        scrollArrow.classList.remove('hidden')
      }
    }, 1000)
  }
}
