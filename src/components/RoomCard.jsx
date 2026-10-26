import { ArrowUpRight, Users } from 'lucide-react'

export default function RoomCard({ room }) {
  return (
    <article className="room-card">
      <div className="room-card__image-wrap">
        <img className="room-card__image" src={room.image} alt={room.alt} loading="lazy" />
        <span className="room-card__tag">{room.tag}</span>
      </div>
      <div className="room-card__body">
        <div className="room-card__title-row">
          <h3>{room.name}</h3>
          <span className="room-card__price">
            ₱{room.price.toLocaleString('en-PH')} <small>/ night</small>
          </span>
        </div>
        <p className="room-card__description">{room.description}</p>
        <div className="room-card__details">
          <span><Users size={15} /> {room.guests} guests</span>
          <span className="room-card__bed">{room.bed}</span>
        </div>
        <a className="text-link" href="#contact">
          View room <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  )
}
