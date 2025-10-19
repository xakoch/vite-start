// Main application JavaScript

// Mobile menu toggle
const initMobileMenu = () => {
  const menuToggle = document.querySelector('.header__toggle')
  const mobileNav = document.querySelector('.mobile-nav')

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('is-open')
    })

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('is-open')
      }
    })
  }
}

// Form validation
const initFormValidation = () => {
  const forms = document.querySelectorAll('form[data-validate]')

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault()

      const inputs = form.querySelectorAll('input[required], textarea[required]')
      let isValid = true

      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false
          input.classList.add('is-invalid')
        } else {
          input.classList.remove('is-invalid')
        }
      })

      if (isValid) {
        console.log('Form is valid, submitting...')
        // Add your form submission logic here
      }
    })
  })
}

// Smooth scroll for anchor links
const initSmoothScroll = () => {
  const links = document.querySelectorAll('a[href^="#"]')

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href')
      if (href === '#') return

      e.preventDefault()
      const target = document.querySelector(href)

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    })
  })
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu()
  initFormValidation()
  initSmoothScroll()

  console.log('App initialized')
})

export { initMobileMenu, initFormValidation, initSmoothScroll }
