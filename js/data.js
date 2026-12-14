/* =========================================================
   Arvind Interior Works — business info & spaces
   Edit this file to change phone numbers, text and rooms.
   ========================================================= */
window.AIW = {
  name: 'Arvind Interior Works',
  tagline: 'Design Your Home With Passion',
  phones: ['9840094098', '9940038673'],
  whatsapp: '919840094098',          // WhatsApp number with country code
  website: 'www.arvindpaintingworks.in',
  cities: ['Chennai', 'Bangalore'],

  services: [
    { icon: 'roller', title: 'Interior Painting', text: 'Beautiful colours for every room – premium, texture & designer finishes.' },
    { icon: 'sofa', title: 'Home Renovation', text: 'Stylish & comfortable living spaces, upgraded without the stress.' },
    { icon: 'wardrobe', title: 'Wardrobe & Storage', text: 'Custom designs & better organisation for every inch of space.' },
    { icon: 'home', title: 'Complete Home Makeovers', text: 'Turn your house into a home you love – from concept to keys.' },
    { icon: 'kitchen', title: 'Modular Kitchens', text: 'Smart, easy-to-clean kitchens with soft-close fittings.' },
    { icon: 'ceiling', title: 'False Ceiling & Lighting', text: 'Gypsum & POP ceilings with warm, layered lighting.' },
    { icon: 'office', title: 'Office & Commercial Fit-outs', text: 'Workspaces, showrooms and clinics that work as hard as you do.' },
    { icon: 'tools', title: 'Carpentry & Civil Works', text: 'Furniture, partitions, flooring, tiling and repairs.' }
  ],

  categories: [
    {
      id: 'home', name: 'Independent Homes & Villas', short: 'Homes', door: 'wood', plate: 'Home Sweet Home',
      color: '#7a4a2a', intro: 'Warm, family-first interiors for every corner of your house – made for more moments that matter.',
      rooms: [
        { name: 'Living Room', img: 'home-living', scene: 'living', text: 'The heart of your home – cosy seating, a feature wall and warm lighting for family time.', items: ['TV unit & feature wall', 'Wall panelling & paint', 'False ceiling with cove lights', 'Sofa layout & décor'] },
        { name: 'Modular Kitchen', img: 'home-kitchen', scene: 'kitchen', text: 'Smart storage, easy-clean finishes and a layout built around how you cook.', items: ['L / U / parallel layouts', 'Soft-close drawers & tall units', 'Quartz / granite counters', 'Chimney & hob planning'] },
        { name: 'Master Bedroom', img: 'home-master', scene: 'master', text: 'A calm, hotel-style retreat with a statement headboard and smart wardrobes.', items: ['Upholstered headboard', 'Sliding / hinged wardrobes', 'Dresser & side tables', 'Soft mood lighting'] },
        { name: 'Kids Room', img: 'home-kids', scene: 'kids', text: 'Playful, safe and smart – space to sleep, study and grow.', items: ['Study table & bookshelves', 'Bright themed walls', 'Rounded safe edges', 'Toy storage'] },
        { name: 'Dining Area', img: 'home-dining', scene: 'dining', text: 'Meals together, styled beautifully with crockery units and pendant lights.', items: ['Crockery unit', 'Pendant lighting', 'Wall art & mirrors', 'Dining set selection'] },
        { name: 'Pooja Room', img: 'home-pooja', scene: 'pooja', text: 'A peaceful, traditional space with carved details and divine lighting.', items: ['CNC jaali / carved panels', 'Marble & wood mandir', 'Bell & diya lighting', 'Storage for pooja items'] },
        { name: 'Bathroom', img: 'home-bathroom', scene: 'washroom', text: 'Spa-like washrooms with glass partitions, vanity and anti-skid tiles.', items: ['Glass shower partition', 'Vanity with mirror', 'Wall & floor tiling', 'Fittings upgrade'] },
        { name: 'Balcony', img: 'home-balcony', scene: 'balcony', text: 'Turn your balcony into a green, relaxing sit-out with a swing.', items: ['Swing & seating', 'Vertical garden', 'Deck flooring', 'Weather-proof paint'] },
        { name: 'Home Theatre', img: 'home-theatre', scene: 'theatre', text: 'Movie nights made premium – acoustic panels and recliner seating.', items: ['Acoustic wall panels', 'Projector / big screen wall', 'Recliner seating', 'Ambient lights'] }
      ]
    },
    {
      id: 'flat', name: 'Flats & Apartments', short: 'Flats', door: 'teak', plate: 'A-402',
      color: '#8b5a2b', intro: 'Space-smart interiors for 1, 2, 3 & 4 BHK flats – every square foot working for you.',
      rooms: [
        { name: 'Living Room', img: 'flat-living', scene: 'living', text: 'A compact living room that feels big, bright and welcoming.', items: ['Space-saving TV unit', 'Shoe rack at entrance', 'Textured feature wall', 'Ceiling & lights'] },
        { name: 'Modular Kitchen', img: 'flat-kitchen', scene: 'kitchen2', text: 'A beautiful kitchen with breakfast counter, made for busy mornings.', items: ['Breakfast counter', 'Tall pantry unit', 'Loft storage', 'Easy-clean backsplash'] },
        { name: 'Bedroom', img: 'flat-bedroom', scene: 'bedroom', text: 'Restful bedrooms with storage beds and full-height wardrobes.', items: ['Hydraulic storage bed', 'Wardrobe with loft', 'Study corner', 'Curtains & blinds'] },
        { name: 'Entrance Foyer', img: 'flat-foyer', scene: 'living', text: 'A welcoming entrance with a console, mirror and warm lighting – your home’s first impression.', items: ['Console & mirror unit', 'Wall panelling', 'Shoe storage', 'Accent lights'] },
        { name: 'Dining Area', img: 'flat-dining', scene: 'dining', text: 'A compact, elegant dining corner with a crockery unit and pendant lights.', items: ['4 / 6 seater dining', 'Crockery unit', 'Pendant lighting', 'Feature art wall'] },
        { name: 'Wardrobe & Walk-in', img: 'flat-wardrobe', scene: 'wardrobe', text: 'Custom wardrobes with glass shutters, drawers and dresser.', items: ['Sliding or hinged shutters', 'Glass & profile doors', 'Internal drawers & hangers', 'Dresser with mirror'] },
        { name: 'Study / Work From Home', img: 'flat-study', scene: 'study', text: 'A focused home office with good light and smart shelving.', items: ['Ergonomic desk', 'Book & file shelves', 'Cable management', 'Task lighting'] },
        { name: 'Kids Room', img: 'home-kids', scene: 'kids', text: 'Colourful, safe and clever rooms that grow with your child.', items: ['Bunk / single beds', 'Themed wall painting', 'Study & toy storage', 'Soft flooring'] },
        { name: 'Bathroom', img: 'home-bathroom', scene: 'washroom', text: 'Fresh, modern bathrooms with clever storage.', items: ['Shower partition', 'Mirror cabinet', 'Tiles & fittings', 'Waterproofing'] },
        { name: 'Balcony', img: 'flat-balcony', scene: 'balcony', text: 'A little green escape right outside your living room.', items: ['Planters & garden', 'Swing chair', 'Deck tiles', 'Utility storage'] }
      ]
    },
    {
      id: 'office', name: 'Corporate Offices', short: 'Office', door: 'glass', plate: 'OFFICE',
      color: '#1d3e6e', intro: 'Productive, professional workplaces that impress clients and keep teams happy.',
      rooms: [
        { name: 'Reception', img: 'office-reception', scene: 'reception', text: 'A first impression that says “we mean business”.', items: ['Branded reception desk', 'Logo feature wall', 'Waiting lounge', 'Accent lighting'] },
        { name: 'Open Workstations', img: 'office-workstations', scene: 'workstation', text: 'Efficient, ergonomic desks with clean cable management.', items: ['Modular workstations', 'Acoustic partitions', 'Carpet tiles', 'Task lighting'] },
        { name: 'Manager Cabin', img: 'office-cabin', scene: 'cabin', text: 'A premium cabin with wood finishes and smart storage.', items: ['Executive desk', 'Wall panelling', 'File storage', 'Glass partitions'] },
        { name: 'Conference Room', img: 'office-conference', scene: 'conference', text: 'Meeting rooms with AV-ready walls and great acoustics.', items: ['Conference table', 'Display / screen wall', 'Acoustic treatment', 'Glass walls with film'] },
        { name: 'Pantry & Cafeteria', img: 'office-pantry', scene: 'pantry', text: 'A bright pantry where teams recharge.', items: ['Pantry counter', 'Seating', 'Easy-clean surfaces', 'Storage'] },
        { name: 'Breakout Lounge', img: 'office-lounge', scene: 'lounge', text: 'Relaxed lounges for informal chats and fresh ideas.', items: ['Lounge seating', 'Green walls', 'Feature lights', 'Graphics & branding'] }
      ]
    },
    {
      id: 'govt', name: 'Government Offices', short: 'Government', door: 'double', plate: 'GOVT. OFFICE',
      color: '#5b3a1e', intro: 'Durable, dignified and well-organised interiors for public offices and departments.',
      rooms: [
        { name: 'Public Service Hall', img: 'govt-hall', scene: 'hall', text: 'Clear counters, token display and comfortable waiting for citizens.', items: ['Service counters', 'Queue & token area', 'Waiting seating', 'Signage'] },
        { name: 'Officer Chamber', img: 'govt-chamber', scene: 'chamber', text: 'A dignified chamber with solid wood furniture and storage.', items: ['Executive table', 'Visitor seating', 'Wall clock & display', 'Book & file shelves'] },
        { name: 'Meeting Hall', img: 'office-conference', scene: 'conference', text: 'Meeting halls with AV setup and durable finishes.', items: ['Large meeting table', 'Projector wall', 'Acoustics', 'Lighting'] },
        { name: 'Records Room', img: 'govt-records', scene: 'records', text: 'Safe, organised record storage with compactors and racks.', items: ['Steel compactors', 'Labelled racks', 'Fire-safe finishes', 'Ventilation'] },
        { name: 'Staff Work Area', img: 'office-workstations', scene: 'workstation', text: 'Practical workstations built to last for years.', items: ['Workstations', 'Partitions', 'Durable flooring', 'Electrical & data'] }
      ]
    },
    {
      id: 'industrial', name: 'Industrial & Factories', short: 'Industrial', door: 'shutter', plate: 'UNIT-1',
      color: '#3d4a55', intro: 'Safe, functional and tough interiors for factories, warehouses and plants.',
      rooms: [
        { name: 'Production Floor', img: 'industrial-production', scene: 'factory', text: 'Epoxy floors, safety marking and bright, efficient layouts.', items: ['Epoxy flooring', 'Safety line marking', 'Industrial painting', 'High-bay lighting'] },
        { name: 'Warehouse & Storage', img: 'industrial-warehouse', scene: 'warehouse', text: 'Racking and storage designed for fast, safe movement.', items: ['Pallet racking', 'Floor marking', 'Loading area', 'Wall & roof painting'] },
        { name: 'Admin Office', img: 'industrial-admin', scene: 'cabin', text: 'A neat admin block for management and visitors.', items: ['Cabins & workstations', 'Partitions', 'False ceiling', 'Air-conditioning ready'] },
        { name: 'Canteen', img: 'office-pantry', scene: 'canteen', text: 'Hygienic, easy-to-clean canteens for your workforce.', items: ['Serving counter', 'Washable wall finishes', 'Seating', 'Anti-skid tiles'] },
        { name: 'Control Room', img: 'industrial-control', scene: 'control', text: 'Monitoring rooms with screens, consoles and cable trays.', items: ['Video wall', 'Operator consoles', 'Raised floor', 'Cable management'] }
      ]
    },
    {
      id: 'commercial', name: 'Showrooms & Retail', short: 'Retail', door: 'slide', plate: 'OPEN',
      color: '#0f5c63', intro: 'Spaces that sell – showrooms, shops, salons and cafés that customers remember.',
      rooms: [
        { name: 'Showroom', img: 'retail-showroom', scene: 'showroom', text: 'Display your products like a premium brand.', items: ['Display podiums', 'Glass façade', 'Track lighting', 'Brand wall'] },
        { name: 'Retail Store', img: 'retail-store', scene: 'retail', text: 'Smart racks, a billing counter and easy customer flow.', items: ['Wall racks & hangers', 'Billing counter', 'Trial room', 'Signage'] },
        { name: 'Salon & Spa', img: 'retail-salon', scene: 'salon', text: 'Glamorous salons with mirrors, stations and soft lighting.', items: ['Styling stations', 'Mirrors with lights', 'Wash area', 'Waiting lounge'] },
        { name: 'Café', img: 'retail-cafe', scene: 'cafe', text: 'Cosy cafés with character that customers love to post.', items: ['Coffee counter', 'Menu board wall', 'Seating mix', 'Pendant lights'] }
      ]
    },
    {
      id: 'hospitality', name: 'Hotels & Restaurants', short: 'Hotels', door: 'gold', plate: 'WELCOME',
      color: '#6b1e24', intro: 'Luxurious lobbies, rooms and dining spaces that guests remember.',
      rooms: [
        { name: 'Hotel Lobby', img: 'hotel-lobby', scene: 'lobby', text: 'A grand arrival with a stunning reception and chandelier.', items: ['Reception desk', 'Feature wall', 'Chandelier lighting', 'Lounge seating'] },
        { name: 'Guest Room', img: 'hotel-room', scene: 'hotelroom', text: 'Comfortable, premium rooms that earn 5-star reviews.', items: ['Bed back panel', 'Wardrobe & luggage rack', 'Curtains', 'Mood lighting'] },
        { name: 'Restaurant', img: 'hotel-restaurant', scene: 'cafe', text: 'Dining spaces with great ambience and smart layout.', items: ['Seating layout', 'Bar / counter', 'Feature ceiling', 'Lighting design'] },
        { name: 'Banquet Hall', img: 'hotel-banquet', scene: 'banquet', text: 'Elegant halls for weddings, parties and events.', items: ['Stage backdrop', 'Drapes & ceiling', 'Chandeliers', 'Durable flooring'] }
      ]
    },
    {
      id: 'health', name: 'Clinics & Hospitals', short: 'Clinics', door: 'white', plate: 'CLINIC',
      color: '#2b9aa8', intro: 'Clean, calming and hygienic interiors for clinics, labs and hospitals.',
      rooms: [
        { name: 'Reception & Waiting', img: 'health-reception', scene: 'clinic', text: 'A calm, welcoming waiting area for patients.', items: ['Reception counter', 'Waiting seating', 'Anti-bacterial paint', 'Signage'] },
        { name: 'Doctor Cabin', img: 'health-doctor', scene: 'doctor', text: 'A practical consultation room with exam bed and storage.', items: ['Consultation desk', 'Exam bed area', 'Storage', 'Partition'] },
        { name: 'Patient Room', img: 'health-patient', scene: 'ward', text: 'Comfortable, easy-to-clean patient rooms.', items: ['Vinyl flooring', 'Washable walls', 'Bedside units', 'Soft lighting'] }
      ]
    },
    {
      id: 'education', name: 'Schools & Institutes', short: 'Schools', door: 'green', plate: 'SCHOOL',
      color: '#2f5d46', intro: 'Bright, safe and inspiring learning spaces for schools, colleges and coaching centres.',
      rooms: [
        { name: 'Classroom', img: 'school-classroom', scene: 'classroom', text: 'Bright classrooms that help children focus and learn.', items: ['Green / smart board wall', 'Student desks', 'Bright colours', 'Safe finishes'] },
        { name: 'Library', img: 'school-library', scene: 'library', text: 'Quiet, cosy libraries with plenty of shelving.', items: ['Book shelving', 'Reading tables', 'Reading nooks', 'Lighting'] },
        { name: 'Staff Room', img: 'school-staffroom', scene: 'staffroom', text: 'Comfortable staff rooms with storage for every teacher.', items: ['Meeting table', 'Lockers & shelves', 'Notice board', 'Pantry corner'] }
      ]
    }
  ],

  steps: [
    { t: 'Free Site Visit', d: 'Call or WhatsApp us. We visit your home or office, take measurements and understand your needs.' },
    { t: 'Design & Quote', d: 'We share design ideas, colours and materials with a clear, itemised quotation.' },
    { t: 'Execution', d: 'Our skilled team handles painting, carpentry, ceilings and more – with regular updates.' },
    { t: 'Happy Handover', d: 'Final check, deep cleaning and handover of your beautiful new space.' }
  ]
};
