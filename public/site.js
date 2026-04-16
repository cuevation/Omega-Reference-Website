document.addEventListener('DOMContentLoaded', () => {
  const mobileButton = document.querySelector('[data-mobile-toggle]')
  const mobileMenu = document.querySelector('#mobile-menu')

  if (mobileButton && mobileMenu) {
    mobileButton.addEventListener('click', () => {
      const expanded = mobileButton.getAttribute('aria-expanded') === 'true'
      mobileButton.setAttribute('aria-expanded', String(!expanded))
      mobileMenu.classList.toggle('hidden')
    })
  }

  document.querySelectorAll('[data-formspree]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault()

      const message = form.querySelector('.form-message')
      const action = form.getAttribute('action')
      if (!action) {
        return
      }

      try {
        const response = await fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: {
            Accept: 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error('Form submit failed')
        }

        form.reset()
        if (message) {
          message.classList.remove('hidden')
        }
      } catch {
        if (message) {
          message.classList.remove('hidden')
          message.textContent = 'Submission could not be completed right now. Please call (555) 274-6604.'
        }
      }
    })
  })
})
