import { ArrowLeft, ArrowRight, Check, Users } from 'lucide-react'
import { useState } from 'react'
import { rooms } from '../data/rooms.js'
import './RoomDetails.css'

function localDateValue(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function nextDate(value) {
  if (!value) return localDateValue(new Date())
  const [year, month, day] = value.split('-').map(Number)
  return localDateValue(new Date(year, month - 1, day + 1))
}

function validDateValue(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

function getNights(checkIn, checkOut) {
  if (!validDateValue(checkIn) || !validDateValue(checkOut) || checkOut <= checkIn) return 0
  const start = Date.parse(`${checkIn}T00:00:00Z`)
  const end = Date.parse(`${checkOut}T00:00:00Z`)
  return (end - start) / 86_400_000
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en-PH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${value}T12:00:00`))
}

function formatPrice(amount) {
  return `₱${amount.toLocaleString('en-PH')}`
}

function BookingSummary({ room, checkIn, checkOut, guests, nights, total }) {
  return (
    <dl className="booking-summary__details">
      <div><dt>Room</dt><dd>{room.name}</dd></div>
      <div><dt>Check-in</dt><dd>{formatDate(checkIn)}</dd></div>
      <div><dt>Check-out</dt><dd>{formatDate(checkOut)}</dd></div>
      <div><dt>Length of stay</dt><dd>{nights} {nights === 1 ? 'night' : 'nights'}</dd></div>
      <div><dt>Guests</dt><dd>{guests} {Number(guests) === 1 ? 'guest' : 'guests'}</dd></div>
      <div className="booking-summary__total"><dt>Total room cost</dt><dd>{formatPrice(total)}</dd></div>
    </dl>
  )
}

export default function RoomDetails({ roomId }) {
  const room = rooms.find((item) => item.id === roomId)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('1')
  const [error, setError] = useState('')
  const [step, setStep] = useState('details')
  const today = localDateValue(new Date())
  const nights = getNights(checkIn, checkOut)
  const total = nights * (room?.price ?? 0)
  const fromDashboard = new URLSearchParams(window.location.search).get('from') === 'dashboard'
  const backHref = fromDashboard ? '/dashboard#rooms' : '/#rooms'

  if (!room) {
    return (
      <main className="room-page">
        <div className="page-container room-not-found">
          <a className="wordmark" href="/" aria-label="Amihan House home">
            <span className="wordmark__symbol" aria-hidden="true">A</span>
            <span className="wordmark__text">AMIHAN <span>HOUSE</span></span>
          </a>
          <p className="eyebrow">A PLACE OF YOUR OWN</p>
          <h1>This room could not be found.</h1>
          <a className="button button--dark" href={backHref}>Back to rooms <ArrowRight size={16} /></a>
        </div>
      </main>
    )
  }

  const validateBooking = () => {
    if (!checkIn || !checkOut) {
      setError('Choose both a check-in and check-out date to continue.')
      return false
    }
    if (!validDateValue(checkIn) || !validDateValue(checkOut)) {
      setError('Enter valid check-in and check-out dates.')
      return false
    }
    if (checkIn < today) {
      setError('Check-in cannot be in the past.')
      return false
    }
    if (checkOut <= checkIn) {
      setError('Check-out must be after check-in.')
      return false
    }
    if (!Number.isInteger(Number(guests)) || Number(guests) < 1 || Number(guests) > Number(room.guests)) {
      setError(`Choose between 1 and ${room.guests} guests for this room.`)
      return false
    }
    setError('')
    return true
  }

  const handleReview = (event) => {
    event.preventDefault()
    if (validateBooking()) setStep('review')
  }

  return (
    <div className="room-page">
      <header className="room-page__header">
        <div className="page-container room-page__header-inner">
          <a className="wordmark" href="/" aria-label="Amihan House home">
            <span className="wordmark__symbol" aria-hidden="true">A</span>
            <span className="wordmark__text">AMIHAN <span>HOUSE</span></span>
          </a>
          <a className="room-page__back" href={backHref}><ArrowLeft size={16} /> Back to rooms</a>
        </div>
      </header>

      <main className="room-page__main">
        <section className="room-detail page-container" aria-labelledby="room-title">
          <div className="room-detail__image-wrap">
            <img className="room-detail__image" src={room.image} alt={room.alt} />
          </div>
          <div className="room-detail__content">
            <p className="eyebrow">{room.tag}</p>
            <h1 id="room-title">{room.name}</h1>
            <p className="room-detail__description">{room.description}</p>
            <div className="room-detail__meta">
              <span><Users size={16} /> Up to {room.guests} guests</span>
              <span>{room.bed}</span>
            </div>
            <ul className="room-detail__amenities" aria-label={`${room.name} amenities`}>
              {room.amenities.map((amenity) => (
                <li key={amenity}><Check size={15} />{amenity}</li>
              ))}
            </ul>
            <div className="room-detail__rate">
              <span>Room rate</span>
              <strong>{formatPrice(room.price)} <small>/ night</small></strong>
            </div>
          </div>
        </section>

        <section className="booking-section page-container" aria-labelledby="booking-title">
          {step === 'details' && (
            <div className="booking-layout">
              <div className="booking-form-panel">
                <p className="eyebrow">MAKE IT YOURS</p>
                <h2 id="booking-title">Plan your <em>stay.</em></h2>
                <p className="booking-section__intro">Choose your dates and guest count to see your room total.</p>
                <form className="booking-form" onSubmit={handleReview} noValidate>
                  <div className="booking-form__dates">
                    <label>
                      <span>Check-in date</span>
                      <input
                        type="date"
                        value={checkIn}
                        min={today}
                        required
                        onChange={(event) => { setCheckIn(event.target.value); setError('') }}
                      />
                    </label>
                    <label>
                      <span>Check-out date</span>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn ? nextDate(checkIn) : nextDate(today)}
                        required
                        onChange={(event) => { setCheckOut(event.target.value); setError('') }}
                      />
                    </label>
                  </div>
                  <label className="booking-form__guests">
                    <span>Number of guests</span>
                    <input
                      type="number"
                      min="1"
                      max={room.guests}
                      step="1"
                      value={guests}
                      required
                      onChange={(event) => { setGuests(event.target.value); setError('') }}
                    />
                    <small>Up to {room.guests} guests for this room</small>
                  </label>
                  {error && <p className="booking-form__error" role="alert">{error}</p>}
                  <button className="button button--dark booking-form__submit" type="submit">
                    Confirm booking <ArrowRight size={16} />
                  </button>
                </form>
              </div>

              <aside className="price-card" aria-label="Price breakdown">
                <p className="eyebrow">YOUR PRICE</p>
                <h2>Room cost</h2>
                <dl>
                  <div><dt>Price per night</dt><dd>{formatPrice(room.price)}</dd></div>
                  <div><dt>Number of nights</dt><dd>{nights || '—'}</dd></div>
                  <div className="price-card__total"><dt>Total room cost</dt><dd>{nights ? formatPrice(total) : '—'}</dd></div>
                </dl>
                <p className="price-card__note">Total is based on the nightly room rate shown. This preview does not check availability or create a real reservation.</p>
              </aside>
            </div>
          )}

          {step === 'review' && (
            <div className="booking-step" aria-labelledby="booking-review-title">
              <p className="eyebrow">PLEASE REVIEW</p>
              <h2 id="booking-review-title">Your stay, <em>at a glance.</em></h2>
              <p className="booking-section__intro">Check the details below before continuing.</p>
              <BookingSummary room={room} checkIn={checkIn} checkOut={checkOut} guests={guests} nights={nights} total={total} />
              <div className="booking-step__actions">
                <button className="button button--outline-dark" type="button" onClick={() => setStep('details')}>Edit details</button>
                <button className="button button--dark" type="button" onClick={() => setStep('confirmed')}>
                  Confirm details <Check size={16} />
                </button>
              </div>
              <p className="booking-step__note">This is a frontend-only preview; no real reservation or payment is made.</p>
            </div>
          )}

          {step === 'confirmed' && (
            <div className="booking-confirmation" aria-labelledby="booking-confirmation-title" aria-live="polite">
              <span className="booking-confirmation__mark" aria-hidden="true"><Check size={23} /></span>
              <p className="eyebrow">A MOMENT TO LOOK FORWARD TO</p>
              <h2 id="booking-confirmation-title">Thank you for choosing Amihan House!</h2>
              <p className="booking-confirmation__message">Your demo booking has been recorded for this website preview. In a real booking, you would receive an email with your reservation details and further information.</p>
              <BookingSummary room={room} checkIn={checkIn} checkOut={checkOut} guests={guests} nights={nights} total={total} />
              <a className="button button--dark" href="/dashboard">Return to Dashboard <ArrowRight size={16} /></a>
            </div>
          )}
        </section>
      </main>

      <footer className="room-page__footer">
        <div className="page-container">
          <a href="/">← Back to Amihan House</a>
          <span>© {new Date().getFullYear()} Amihan House</span>
        </div>
      </footer>
    </div>
  )
}
