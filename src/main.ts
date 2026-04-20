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

  <section class="address-card" aria-label="Building address">
    <h2>Building Address</h2>
    <p>Tolichowki, Salarjung Colony, Hyderabad - 500008</p>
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

  <section class="gallery" aria-label="Interior design previews">
    <article class="gallery-item">
      <img src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Modern living room interior with sofa and warm lighting" />
      <div class="gallery-copy">
        <h3>Elegant Living Areas</h3>
        <p>Bright living spaces designed for comfort and family time.</p>
      </div>
    </article>
    <article class="gallery-item">
      <img src="https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Contemporary modular kitchen interior" />
      <div class="gallery-copy">
        <h3>Contemporary Kitchens</h3>
        <p>Functional layouts with premium finishes and storage.</p>
      </div>
    </article>
    <article class="gallery-item">
      <img src="https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Cozy bedroom interior with modern decor" />
      <div class="gallery-copy">
        <h3>Cozy Bedrooms</h3>
        <p>Calm, private bedrooms with natural light and ventilation.</p>
      </div>
    </article>
  </section>

  <section class="form-wrap" aria-labelledby="visit-form-title">
    <div>
      <h2 id="visit-form-title">Book a Site Visit</h2>
      <p class="form-intro">
        Fill in your contact details and choose your visit date and time.
      </p>
    </div>
    <form id="visit-form" novalidate>
      <label for="phone">Phone Number</label>
      <div class="phone-wrap">
        <span class="phone-prefix" aria-hidden="true">🇮🇳 +91</span>
        <input id="phone" name="phone" type="tel" placeholder="9876543210" inputmode="numeric" pattern="[0-9]{10}" minlength="10" maxlength="10" required />
      </div>

      <label for="email">Email ID</label>
      <input id="email" name="email" type="email" placeholder="you@example.com" required />

      <label for="familyMembers">Number of Family Members</label>
      <input id="familyMembers" name="familyMembers" type="number" min="1" max="7" step="1" placeholder="4" required />

      <label for="vehicles">Number of Vehicles</label>
      <input id="vehicles" name="vehicles" type="number" min="0" max="1" step="1" placeholder="1" required />

      <label for="profession">Profession</label>
      <input id="profession" name="profession" type="text" placeholder="Software Engineer" required />

      <label for="visitDate">Schedule Visit Date</label>
      <input id="visitDate" name="visitDate" type="date" required />

      <label for="visitTime">Preferred Visit Time (12-hour format, 9:00 AM - 7:00 PM)</label>
      <input id="visitTime" name="visitTime" type="text" placeholder="07:30 PM" pattern="(0[1-9]|1[0-2]):[0-5][0-9]\\s?(AM|PM|am|pm)" required />

      <button type="submit">Submit Request</button>
      <p id="form-status" role="status" aria-live="polite"></p>
    </form>
  </section>
</main>
`

const form = document.querySelector<HTMLFormElement>('#visit-form')
const status = document.querySelector<HTMLParagraphElement>('#form-status')
const phoneInput = document.querySelector<HTMLInputElement>('#phone')
const visitDateInput = document.querySelector<HTMLInputElement>('#visitDate')

if (phoneInput) {
  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10)
  })
}

if (visitDateInput) {
  visitDateInput.min = new Date().toISOString().split('T')[0]
}

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()

    if (!form.checkValidity()) {
      status.textContent = 'Please complete all required fields with valid details.'
      status.className = 'status error'
      return
    }

    const formData = new FormData(form)
    const localPhone = String(formData.get('phone') ?? '').trim()
    const phone = `91${localPhone}`
    const email = String(formData.get('email') ?? '').trim()
    const familyMembers = String(formData.get('familyMembers') ?? '').trim()
    const vehicles = String(formData.get('vehicles') ?? '').trim()
    const profession = String(formData.get('profession') ?? '').trim()
    const visitDate = String(formData.get('visitDate') ?? '').trim()
    const visitTimeRaw = String(formData.get('visitTime') ?? '').trim()
    const timeMatch = visitTimeRaw.match(/^(0[1-9]|1[0-2]):([0-5][0-9])\s?(AM|PM|am|pm)$/)

    if (!/^\d{10}$/.test(localPhone)) {
      status.textContent = 'Please enter a valid 10-digit mobile number. Country code +91 is fixed.'
      status.className = 'status error'
      return
    }

    const familyMembersCount = Number(familyMembers)
    if (!Number.isInteger(familyMembersCount) || familyMembersCount < 1 || familyMembersCount > 7) {
      status.textContent = 'Number of family members must be between 1 and 7.'
      status.className = 'status error'
      return
    }

    const vehiclesCount = Number(vehicles)
    if (!Number.isInteger(vehiclesCount) || vehiclesCount < 0) {
      status.textContent = 'Please enter a valid number of vehicles.'
      status.className = 'status error'
      return
    }

    if (vehiclesCount > 1) {
      status.textContent = 'We can only accommodate one vehicle at present. Please enter 0 or 1.'
      status.className = 'status error'
      return
    }

    if (!timeMatch) {
      status.textContent = 'Please enter time in 12-hour format (example: 07:30 PM).'
      status.className = 'status error'
      return
    }

    const hour12 = Number(timeMatch[1])
    const minute = Number(timeMatch[2])
    const meridiem = timeMatch[3].toUpperCase()
    const hour24 = meridiem === 'AM' ? (hour12 % 12) : (hour12 % 12) + 12
    const totalMinutes = hour24 * 60 + minute

    if (totalMinutes < 9 * 60 || totalMinutes > 19 * 60) {
      status.textContent = 'Visit time must be between 9:00 AM and 7:00 PM.'
      status.className = 'status error'
      return
    }

    const visitTime = `${timeMatch[1]}:${timeMatch[2]} ${meridiem}`

    const whatsappMessage = [
      'New flat visit request:',
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Family members: ${familyMembers}`,
      `Vehicles: ${vehicles}`,
      `Profession: ${profession}`,
      `Scheduled visit date: ${visitDate}`,
      `Preferred visit time: ${visitTime}`,
    ].join('\n')
    const whatsappUrl = `https://wa.me/${WHATSAPP_OWNER_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`
    const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    if (!whatsappWindow) {
      status.textContent = 'Request saved, but WhatsApp popup was blocked. Please allow popups and try again.'
      status.className = 'status error'
      return
    }

    status.textContent = `Thanks! Your visit request has been recorded for ${visitDate} at ${visitTime}. WhatsApp has been opened to send the update.`
    status.className = 'status success'
    form.reset()
  })
}
