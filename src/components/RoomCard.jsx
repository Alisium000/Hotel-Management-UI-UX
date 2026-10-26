import { ArrowUpRight, Users } from 'lucide-react'

export default function RoomCard({ room, linkHref = `/rooms/${room.id}?from=home` }) {
  return (
    <a className="room-card room-card-link" href={linkHref} aria-label={`Explore ${room.name}`}>
      <div className="room-card__image-wrap">
        <img className="room-card__image" src={room.image} alt={room.alt} loading="lazy" />
        <span className="room-card__tag">{room.tag}</span>
      </div>
      <div className="room-card__body">
        <div className="room-card__title-row">
          <h3>{room.name}</h3>
          <span className="room-card__price">₱{room.price.toLocaleString('en-PH')} <small>/ night</small></span>
        </div>
        <p className="room-card__description">{room.description}</p>
        <div className="room-card__details">
          <span><Users size={15} /> {room.guests} guests</span>
          <span className="room-card__bed">{room.bed}</span>
        </div>
        <ul className="room-card__amenities" aria-label={`${room.name} amenities`}>
          {room.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}
        </ul>
        <span className="text-link">
          View room <ArrowUpRight size={16} />
        </span>
      </div>
    </a>
  )
}
