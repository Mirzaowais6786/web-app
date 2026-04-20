import './style.css'

// Use country code and number only, e.g. 919876543210
const WHATSAPP_OWNER_NUMBER = '917893211698'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<main class="page">
  <section class="hero">
    <p class="eyebrow">9 Flat Residential Building</p>
    <h1>Find your next home in a peaceful, modern community</h1>
    <p class="lead">
      Spacious apartments, secure entry, and a convenient location close to schools, shops,
      and public transport. Schedule your visit in a few clicks.
    </p>
  </section>

  <section class="details-grid" aria-label="Building details">
    <article class="card">
      <h2>Available Flats</h2>
      <p>9 flats in total across multiple floors with natural light and ventilation.</p>
    </article>
    <article class="card">
      <h2>Amenities</h2>
      <p>Dedicated parking, reliable water supply, and secure building access.</p>
    </article>
    <article class="card">
      <h2>Location</h2>
      <p>Well-connected neighborhood with easy access to daily essentials.</p>
    </article>
  </section>

  <section class="form-wrap" aria-labelledby="visit-form-title">
    <div>
      <h2 id="visit-form-title">Book a Site Visit</h2>
      <p class="form-intro">
        Fill in your contact details and choose your preferred date and time for the visit.
      </p>
    </div>
    <form id="visit-form" novalidate>
      <label for="phone">Phone Number</label>
      <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required />

      <label for="email">Email ID</label>
      <input id="email" name="email" type="email" placeholder="you@example.com" required />

      <label for="visitDateTime">Preferred Visit Date and Time</label>
      <input id="visitDateTime" name="visitDateTime" type="datetime-local" required />

      <button type="submit">Submit Request</button>
      <p id="form-status" role="status" aria-live="polite"></p>
    </form>
  </section>
</main>
`

const form = document.querySelector<HTMLFormElement>('#visit-form')
const status = document.querySelector<HTMLParagraphElement>('#form-status')

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()

    if (!form.checkValidity()) {
      status.textContent = 'Please complete all required fields with valid details.'
      status.className = 'status error'
      return
    }

    const formData = new FormData(form)
    const phone = String(formData.get('phone') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const visitDateTime = String(formData.get('visitDateTime') ?? '').trim()
    const visitText = visitDateTime.replace('T', ' ')

    const whatsappMessage = [
      'New flat visit request:',
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Preferred visit: ${visitText}`,
    ].join('\n')
    const whatsappUrl = `https://wa.me/${WHATSAPP_OWNER_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`
    const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    if (!whatsappWindow) {
      status.textContent = 'Request saved, but WhatsApp popup was blocked. Please allow popups and try again.'
      status.className = 'status error'
      return
    }

    status.textContent = `Thanks! Your visit request has been recorded for ${visitText}. WhatsApp has been opened to send the update.`
    status.className = 'status success'
    form.reset()
  })
}
