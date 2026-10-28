import { useMemo, useState } from 'react'
import {
  BarChart3, BedDouble, CalendarDays, ChevronDown, LayoutDashboard, LogOut,
  Menu, Search, SlidersHorizontal, UserRound, UsersRound, X,
} from 'lucide-react'
import { rooms as sourceRooms } from '../data/rooms.js'
import { endAdminDemoSession, getAdminDemoSession } from '../utils/demoSession.js'
import './AdminDashboard.css'

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'rooms', label: 'Room Management', icon: BedDouble },
  { id: 'reservations', label: 'Reservations', icon: CalendarDays },
  { id: 'staff', label: 'Staff Management', icon: UsersRound },
  { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
]

const initialRooms = sourceRooms.map((room, index) => ({
  ...room,
  status: ['Available', 'Occupied', 'Cleaning', 'Maintenance'][index % 4],
}))

const reservations = [
  { ref: 'AH-1048', guest: 'Mara Villanueva', room: 'Deluxe Ocean View', checkIn: '28 Oct 2026', checkOut: '31 Oct 2026', guests: 2, total: 27600, status: 'Confirmed' },
  { ref: 'AH-1051', guest: 'Theo Alcaraz', room: 'Family Comfort Suite', checkIn: '29 Oct 2026', checkOut: '02 Nov 2026', guests: 4, total: 55200, status: 'Pending' },
  { ref: 'AH-1055', guest: 'Julia Santos', room: 'Premium Balcony Room', checkIn: '27 Oct 2026', checkOut: '30 Oct 2026', guests: 2, total: 31500, status: 'Checked In' },
  { ref: 'AH-1059', guest: 'Noah Reyes', room: 'Executive Suite', checkIn: '25 Oct 2026', checkOut: '28 Oct 2026', guests: 3, total: 48600, status: 'Checked Out' },
  { ref: 'AH-1064', guest: 'Lena Garcia', room: 'Standard Garden Room', checkIn: '30 Oct 2026', checkOut: '01 Nov 2026', guests: 2, total: 10400, status: 'Confirmed' },
  { ref: 'AH-1068', guest: 'Daniel Lim', room: 'Amihan Signature Suite', checkIn: '31 Oct 2026', checkOut: '04 Nov 2026', guests: 2, total: 114400, status: 'Pending' },
  { ref: 'AH-1072', guest: 'Sofia Mendoza', room: 'Superior King Room', checkIn: '26 Oct 2026', checkOut: '29 Oct 2026', guests: 2, total: 22800, status: 'Checked Out' },
  { ref: 'AH-1079', guest: 'Mateo Cruz', room: 'Private Villa', checkIn: '02 Nov 2026', checkOut: '06 Nov 2026', guests: 4, total: 89600, status: 'Confirmed' },
]

const initialStaff = [
  { id: 'AH-101', name: 'Isabel Navarro', department: 'Reception', role: 'Front Desk Lead', email: 'isabel.navarro@demo.amihan', status: 'Active' },
  { id: 'AH-114', name: 'Carlos Flores', department: 'Reception', role: 'Guest Relations', email: 'carlos.flores@demo.amihan', status: 'Active' },
  { id: 'AH-126', name: 'Mina Dela Cruz', department: 'Reception', role: 'Reservation Associate', email: 'mina.delacruz@demo.amihan', status: 'On Leave' },
  { id: 'AH-203', name: 'Paolo Mercado', department: 'Kitchen Staff', role: 'Sous Chef', email: 'paolo.mercado@demo.amihan', status: 'Active' },
  { id: 'AH-218', name: 'Ana Robles', department: 'Kitchen Staff', role: 'Pastry Chef', email: 'ana.robles@demo.amihan', status: 'Active' },
  { id: 'AH-231', name: 'Marco Bautista', department: 'Kitchen Staff', role: 'Kitchen Assistant', email: 'marco.bautista@demo.amihan', status: 'On Leave' },
]

const peso = (value) => `₱${Number(value).toLocaleString('en-PH')}`
const statusClass = (status) => status.toLowerCase().replaceAll(' ', '-')

function Modal({ title, onClose, children }) {
  return (
    <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
        <header className="admin-modal__header">
          <h2 id="admin-modal-title">{title}</h2>
          <button className="admin-icon-button" type="button" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>
        {children}
      </section>
    </div>
  )
}

export default function AdminDashboard() {
  const session = getAdminDemoSession()
  const [activeTab, setActiveTab] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [rooms, setRooms] = useState(initialRooms)
  const [staff, setStaff] = useState(initialStaff)
  const [roomQuery, setRoomQuery] = useState('')
  const [roomStatus, setRoomStatus] = useState('All')
  const [reservationQuery, setReservationQuery] = useState('')
  const [reservationStatus, setReservationStatus] = useState('All')
  const [staffQuery, setStaffQuery] = useState('')
  const [staffDepartment, setStaffDepartment] = useState('All')
  const [staffStatus, setStaffStatus] = useState('All')
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [selectedReservation, setSelectedReservation] = useState(null)
  const [selectedStaff, setSelectedStaff] = useState(null)
  const [showAddStaff, setShowAddStaff] = useState(false)
  const [feedback, setFeedback] = useState('')

  const activeLabel = tabs.find((tab) => tab.id === activeTab)?.label
  const filteredRooms = useMemo(() => rooms.filter((room) =>
    room.name.toLowerCase().includes(roomQuery.toLowerCase()) &&
    (roomStatus === 'All' || room.status === roomStatus)), [rooms, roomQuery, roomStatus])
  const filteredReservations = useMemo(() => reservations.filter((item) =>
    `${item.guest} ${item.ref}`.toLowerCase().includes(reservationQuery.toLowerCase()) &&
    (reservationStatus === 'All' || item.status === reservationStatus)), [reservationQuery, reservationStatus])
  const filteredStaff = useMemo(() => staff.filter((item) =>
    item.name.toLowerCase().includes(staffQuery.toLowerCase()) &&
    (staffDepartment === 'All' || item.department === staffDepartment) &&
    (staffStatus === 'All' || item.status === staffStatus)), [staff, staffQuery, staffDepartment, staffStatus])

  const navigate = (tab) => { setActiveTab(tab); setMenuOpen(false); setFeedback('') }
  const saveRoom = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setRooms((current) => current.map((room) => room.id === selectedRoom.id ? {
      ...room,
      price: Number(data.get('price')),
      guests: String(data.get('guests')),
      status: data.get('status'),
    } : room))
    setSelectedRoom(null)
    setFeedback('Demo room details saved.')
  }
  const toggleStaffStatus = (id) => {
    setStaff((current) => current.map((person) => person.id === id
      ? { ...person, status: person.status === 'Active' ? 'On Leave' : 'Active' }
      : person))
    setSelectedStaff((person) => person ? { ...person, status: person.status === 'Active' ? 'On Leave' : 'Active' } : person)
    setFeedback('Demo staff status updated.')
  }
  const addStaff = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setStaff((current) => [...current, {
      id: `AH-${300 + current.length}`,
      name: data.get('name'),
      department: data.get('department'),
      role: data.get('role'),
      email: data.get('email'),
      status: data.get('status'),
    }])
    setShowAddStaff(false)
    setFeedback('Demo staff record added.')
  }
  const logout = () => { endAdminDemoSession(); window.location.assign('/') }

  return (
    <div className="admin-page">
      <aside className={`admin-sidebar${menuOpen ? ' admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__brand">
          <a className="wordmark" href="/" aria-label="Amihan House home"><span className="wordmark__symbol">A</span><span className="wordmark__text">AMIHAN <span>HOUSE</span></span></a>
          <p>Administration Portal</p>
        </div>
        <nav className="admin-nav" aria-label="Admin sections">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" className={activeTab === id ? 'active' : ''} onClick={() => navigate(id)} aria-current={activeTab === id ? 'page' : undefined}><Icon size={18} /><span>{label}</span></button>
          ))}
        </nav>
        <div className="admin-sidebar__foot"><span>Demo environment</span><button type="button" onClick={logout}><LogOut size={16} /> Log out</button></div>
      </aside>
      {menuOpen && <button className="admin-scrim" type="button" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}

      <main className="admin-main">
        <header className="admin-header">
          <button className="admin-menu-button" type="button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={20} /></button>
          <div><p>AMIHAN HOUSE · {session?.email}</p><h1>{activeLabel}</h1></div>
          <div className="admin-profile"><span className="admin-profile__avatar"><UserRound size={18} /></span><span><small>Signed in as</small>Admin</span><ChevronDown size={15} /></div>
        </header>

        <div className="admin-content">
          {feedback && <p className="admin-feedback" role="status">{feedback}<button type="button" onClick={() => setFeedback('')} aria-label="Dismiss"><X size={14} /></button></p>}

          {activeTab === 'overview' && <Overview navigate={navigate} />}
          {activeTab === 'rooms' && <section>
            <div className="admin-section-heading"><div><p className="eyebrow">ROOM INVENTORY · DEMO</p><h2>Manage rooms</h2></div><span>{filteredRooms.length} of {rooms.length} rooms</span></div>
            <div className="admin-toolbar"><label className="admin-search"><Search size={17} /><input value={roomQuery} onChange={(event) => setRoomQuery(event.target.value)} placeholder="Search room name" /></label><label className="admin-select"><SlidersHorizontal size={16} /><select value={roomStatus} onChange={(event) => setRoomStatus(event.target.value)}><option>All</option>{['Available','Occupied','Cleaning','Maintenance'].map((status) => <option key={status}>{status}</option>)}</select></label></div>
            <div className="admin-room-grid">
              {filteredRooms.map((room) => <article className="admin-room-card" key={room.id}><img src={room.image} alt={room.alt} /><div className="admin-room-card__body"><div className="admin-room-card__title"><h3>{room.name}</h3><span className={`admin-status admin-status--${statusClass(room.status)}`}>{room.status}</span></div><p>{room.tag}</p><dl><div><dt>Nightly rate</dt><dd>{peso(room.price)}</dd></div><div><dt>Capacity</dt><dd>{room.guests} guests</dd></div></dl><button type="button" className="admin-secondary-button" onClick={() => setSelectedRoom(room)}>Edit room</button></div></article>)}
            </div>
            {!filteredRooms.length && <EmptyState text="No rooms match these filters." />}
          </section>}

          {activeTab === 'reservations' && <section>
            <div className="admin-section-heading"><div><p className="eyebrow">ILLUSTRATIVE BOOKINGS</p><h2>Reservation desk</h2></div></div>
            <div className="admin-toolbar"><label className="admin-search"><Search size={17} /><input value={reservationQuery} onChange={(event) => setReservationQuery(event.target.value)} placeholder="Guest or reference" /></label><label className="admin-select"><SlidersHorizontal size={16} /><select value={reservationStatus} onChange={(event) => setReservationStatus(event.target.value)}>{['All','Pending','Confirmed','Checked In','Checked Out'].map((status) => <option key={status}>{status}</option>)}</select></label></div>
            <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>Guest</th><th>Room</th><th>Dates</th><th>Guests</th><th>Total</th><th>Status</th><th><span className="admin-visually-hidden">Actions</span></th></tr></thead><tbody>{filteredReservations.map((item) => <tr key={item.ref}><td data-label="Reference">{item.ref}</td><td data-label="Guest"><strong>{item.guest}</strong></td><td data-label="Room">{item.room}</td><td data-label="Dates">{item.checkIn}<small>{item.checkOut}</small></td><td data-label="Guests">{item.guests}</td><td data-label="Total">{peso(item.total)}</td><td data-label="Status"><span className={`admin-status admin-status--${statusClass(item.status)}`}>{item.status}</span></td><td><button className="admin-link-button" type="button" onClick={() => setSelectedReservation(item)}>View</button></td></tr>)}</tbody></table></div>
            {!filteredReservations.length && <EmptyState text="No reservations match this search." />}
          </section>}

          {activeTab === 'staff' && <section>
            <div className="admin-section-heading"><div><p className="eyebrow">RECEPTION &amp; KITCHEN</p><h2>Staff directory</h2></div><button type="button" className="admin-primary-button" onClick={() => setShowAddStaff(true)}>Add staff</button></div>
            <div className="admin-toolbar admin-toolbar--staff"><label className="admin-search"><Search size={17} /><input value={staffQuery} onChange={(event) => setStaffQuery(event.target.value)} placeholder="Search staff name" /></label><label className="admin-select"><SlidersHorizontal size={16} /><select value={staffDepartment} onChange={(event) => setStaffDepartment(event.target.value)}><option>All</option><option>Reception</option><option>Kitchen Staff</option></select></label><label className="admin-select"><select value={staffStatus} onChange={(event) => setStaffStatus(event.target.value)}><option>All</option><option>Active</option><option>On Leave</option></select></label></div>
            <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Employee</th><th>Name</th><th>Department / role</th><th>Contact</th><th>Status</th><th><span className="admin-visually-hidden">Actions</span></th></tr></thead><tbody>{filteredStaff.map((person) => <tr key={person.id}><td data-label="Employee">{person.id}</td><td data-label="Name"><strong>{person.name}</strong></td><td data-label="Department / role">{person.department}<small>{person.role}</small></td><td data-label="Contact">{person.email}</td><td data-label="Status"><span className={`admin-status admin-status--${statusClass(person.status)}`}>{person.status}</span></td><td><button className="admin-link-button" type="button" onClick={() => setSelectedStaff(person)}>View</button></td></tr>)}</tbody></table></div>
            {!filteredStaff.length && <EmptyState text="No staff records match these filters." />}
          </section>}

          {activeTab === 'reports' && <Reports />}
        </div>
      </main>

      {selectedRoom && <Modal title="Edit room" onClose={() => setSelectedRoom(null)}><form className="admin-form" onSubmit={saveRoom}><p>{selectedRoom.name}</p><label>Nightly rate<input name="price" type="number" min="1" defaultValue={selectedRoom.price} required /></label><label>Guest capacity<input name="guests" type="number" min="1" max="8" defaultValue={selectedRoom.guests} required /></label><label>Status<select name="status" defaultValue={selectedRoom.status}>{['Available','Occupied','Cleaning','Maintenance'].map((status) => <option key={status}>{status}</option>)}</select></label><div className="admin-modal__actions"><button type="button" className="admin-secondary-button" onClick={() => setSelectedRoom(null)}>Cancel</button><button type="submit" className="admin-primary-button">Save changes</button></div></form></Modal>}
      {selectedReservation && <Modal title="Reservation details" onClose={() => setSelectedReservation(null)}><div className="admin-detail-grid"><div><span>Reference</span><strong>{selectedReservation.ref}</strong></div><div><span>Guest</span><strong>{selectedReservation.guest}</strong></div><div><span>Room type</span><strong>{selectedReservation.room}</strong></div><div><span>Stay</span><strong>{selectedReservation.checkIn} – {selectedReservation.checkOut}</strong></div><div><span>Guests</span><strong>{selectedReservation.guests}</strong></div><div><span>Total</span><strong>{peso(selectedReservation.total)}</strong></div></div><p className="admin-modal__note">Illustrative reservation record only. No real booking or payment exists.</p></Modal>}
      {selectedStaff && <Modal title="Staff details" onClose={() => setSelectedStaff(null)}><div className="admin-detail-grid"><div><span>Employee ID</span><strong>{selectedStaff.id}</strong></div><div><span>Name</span><strong>{selectedStaff.name}</strong></div><div><span>Department</span><strong>{selectedStaff.department}</strong></div><div><span>Role</span><strong>{selectedStaff.role}</strong></div><div><span>Email</span><strong>{selectedStaff.email}</strong></div><div><span>Status</span><strong>{selectedStaff.status}</strong></div></div><div className="admin-modal__actions"><button type="button" className="admin-secondary-button" onClick={() => setSelectedStaff(null)}>Close</button><button type="button" className="admin-primary-button" onClick={() => toggleStaffStatus(selectedStaff.id)}>{selectedStaff.status === 'Active' ? 'Set on leave' : 'Set active'}</button></div></Modal>}
      {showAddStaff && <Modal title="Add demo staff" onClose={() => setShowAddStaff(false)}><form className="admin-form" onSubmit={addStaff}><label>Name<input name="name" required /></label><label>Department<select name="department"><option>Reception</option><option>Kitchen Staff</option></select></label><label>Role<input name="role" required /></label><label>Demo email<input name="email" type="email" required placeholder="name@demo.amihan" /></label><label>Status<select name="status"><option>Active</option><option>On Leave</option></select></label><div className="admin-modal__actions"><button type="button" className="admin-secondary-button" onClick={() => setShowAddStaff(false)}>Cancel</button><button type="submit" className="admin-primary-button">Add staff</button></div></form></Modal>}
    </div>
  )
}

function EmptyState({ text }) { return <div className="admin-empty"><Search size={22} /><p>{text}</p></div> }

function Overview({ navigate }) {
  const metrics = [{ label: 'Total Rooms', value: '30' }, { label: 'Occupied Rooms', value: '18' }, { label: "Today's Reservations", value: '12' }, { label: 'Estimated Revenue', value: '₱48,500' }]
  const activity = [{ title: 'New reservation', detail: 'AH-1079 · Mateo Cruz', time: '12 min' }, { title: 'Room checked in', detail: 'Premium Balcony · Julia Santos', time: '38 min' }, { title: 'Room set for cleaning', detail: 'Superior King · Room 204', time: '1 hr' }, { title: 'Maintenance completed', detail: 'Standard Garden · Room 106', time: '2 hr' }]
  return <section>
    <div className="admin-overview-intro"><div><p className="eyebrow">ILLUSTRATIVE DEMO DATA</p><h2>Good evening, Admin.</h2><p>Here is today’s hotel activity.</p></div><span>28 October 2026</span></div>
    <div className="admin-metrics">{metrics.map((metric) => <article key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong><small>Illustrative demo figure</small></article>)}</div>
    <div className="admin-overview-grid"><article className="admin-panel admin-chart-panel"><header><div><p>Weekly demand</p><h3>Reservations</h3></div><span>Last 7 days</span></header><div className="admin-bar-chart" aria-label="Weekly reservations chart">{[8,12,10,16,14,18,12].map((value, index) => <div key={index}><span style={{ height: `${value * 4}%` }} /><small>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][index]}</small></div>)}</div></article>
      <article className="admin-panel admin-activity"><header><p>Latest updates</p><h3>Recent activity</h3></header>{activity.map((item) => <div key={item.title}><span /><p><strong>{item.title}</strong><small>{item.detail}</small></p><time>{item.time}</time></div>)}</article></div>
    <div className="admin-overview-bottom"><article className="admin-panel admin-occupancy"><header><p>At a glance</p><h3>Room occupancy</h3></header><div className="admin-donut"><div><strong>60%</strong><span>occupied</span></div></div><dl><div><dt><i className="occupied" />Occupied</dt><dd>18</dd></div><div><dt><i className="available" />Available</dt><dd>8</dd></div><div><dt><i />Other</dt><dd>4</dd></div></dl></article><article className="admin-panel admin-actions"><header><p>Quick actions</p><h3>Manage hotel</h3></header><button type="button" onClick={() => navigate('rooms')}><BedDouble size={19} /><span><strong>Room Management</strong><small>Update rates and availability</small></span><span>→</span></button><button type="button" onClick={() => navigate('reservations')}><CalendarDays size={19} /><span><strong>Reservations</strong><small>Review today’s bookings</small></span><span>→</span></button></article></div>
  </section>
}

function Reports() {
  const revenue = [32000,41000,38500,46200,48500,55800]
  const reservationCounts = [22,28,25,31,29,36]
  return <section>
    <div className="admin-section-heading"><div><p className="eyebrow">ILLUSTRATIVE DEMO ANALYTICS</p><h2>Reports &amp; Analytics</h2></div><span>Jan – Jun 2026</span></div>
    <div className="admin-report-grid"><article className="admin-panel"><header><p>Revenue trend</p><h3>Weekly revenue</h3></header><div className="admin-line-chart">{revenue.map((value, index) => <div key={index}><span style={{ height: `${value / 700}%` }}><em>{peso(value)}</em></span><small>W{index + 1}</small></div>)}</div></article><article className="admin-panel"><header><p>Booking volume</p><h3>Reservations over time</h3></header><div className="admin-reservation-bars">{reservationCounts.map((value, index) => <div key={index}><span style={{ width: `${value * 2.2}%` }}><strong>{value}</strong></span><small>{['Jan','Feb','Mar','Apr','May','Jun'][index]}</small></div>)}</div></article></div>
    <div className="admin-report-grid admin-report-grid--lower"><article className="admin-panel"><header><p>June performance</p><h3>Occupancy</h3></header><div className="admin-big-number">64%<span>Illustrative occupied room nights</span></div><div className="admin-progress"><span /></div></article><article className="admin-panel"><header><p>Current sample</p><h3>Reservation status</h3></header><div className="admin-status-chart"><div><span className="confirmed" /><p><strong>48%</strong>Confirmed</p></div><div><span className="pending" /><p><strong>21%</strong>Pending</p></div><div><span className="checked-in" /><p><strong>18%</strong>Checked in</p></div><div><span className="checked-out" /><p><strong>13%</strong>Checked out</p></div></div></article></div>
  </section>
}
