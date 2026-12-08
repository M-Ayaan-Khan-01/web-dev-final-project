/* ==========================================================================
   Rajput Fitness — Interactive Club Data & UI Logic (Vanilla JavaScript)
   ========================================================================== */

const FACILITY_ZONES = [
  {
    id: 'training-floor',
    index: '01',
    name: 'Strength & Free-Weight Floor',
    tagline: 'Commercial iron powered by Fitnesswala',
    description:
      'Expansive main training floor outfitted with Olympic barbells, heavy-duty power racks, plate-loaded leverage machines, and biomechanical strength stations engineered for serious progression.',
    highlights: ['Fitnesswala commercial racks', 'Olympic lifting platforms', 'Dedicated dumbbell & cable lanes'],
    availability: 'All 4 Branches',
    image: './images/training-floor-hero.jpg',
    featured: true,
  },
  {
    id: 'swimming-pool',
    index: '02',
    name: 'Indoor Swimming Pool',
    tagline: 'Central India athletic club with dedicated lap & aqua pool',
    description:
      'Purpose-built club swimming pool supporting lap conditioning, beginner swim coaching, joint-friendly Aqua Zumba sessions, and post-training active recovery.',
    highlights: ['Dedicated swim coaching batches', 'Aqua Zumba sessions', 'Private changing & shower suites'],
    availability: 'Kamalvihar Flagship',
    image: './images/swimming-pool.jpg',
    featured: true,
  },
  {
    id: 'boxing-ring',
    index: '03',
    name: 'Professional Boxing Ring',
    tagline: 'Full-size canvas ring for combat conditioning',
    description:
      'Competition-grade boxing ring and heavy-bag bay for footwork drills, pad work, kickboxing classes, and controlled sparring under experienced combat coaches.',
    highlights: ['Elevated canvas ring', 'Heavy bag & speed bag stations', '1-month & 3-month boxing tracks'],
    availability: 'Kamalvihar Flagship',
    image: './images/boxing-ring.jpg',
  },
  {
    id: 'pilates-studio',
    index: '04',
    name: 'Reformer Pilates Studio',
    tagline: 'Precision, spinal alignment, and deep core control',
    description:
      'Dedicated studio equipped with commercial Pilates reformers focused on mobility, postural correction, athletic core stability, and injury rehabilitation.',
    highlights: ['Commercial Pilates reformers', 'Postural & core alignment', 'Small-group guided sessions'],
    availability: 'Kamalvihar Flagship',
    image: './images/pilates-studio.jpg',
  },
  {
    id: 'cardio-zone',
    index: '05',
    name: 'TOPPRO Cardio Arena',
    tagline: 'Endurance machines calibrated for every heart-rate zone',
    description:
      'Full row of imported TOPPRO treadmills, stair climbers, ellipticals, and ergometers arranged in an airy, climate-controlled floor for uninterrupted aerobic conditioning.',
    highlights: ['TOPPRO commercial cardio fleet', 'Heart-rate & incline telemetry', 'Zero-wait peak capacity'],
    availability: 'All 4 Branches',
    image: './images/cardio-zone.jpg',
  },
  {
    id: 'spinning-studio',
    index: '06',
    name: 'Indoor Spinning Studio',
    tagline: 'High-cadence group cycling sessions',
    description:
      'Acoustic cycling room designed for rhythm-driven interval rides that build lower-body power and sustained aerobic output with zero joint impact.',
    highlights: ['Precision flywheel spin bikes', 'Interval & climb programming', 'Morning & evening batches'],
    availability: 'Kamalvihar Flagship',
    image: './images/spinning-studio.jpg',
  },
  {
    id: 'recovery-center',
    index: '07',
    name: 'Recovery & Jacuzzi Suite',
    tagline: 'Restore circulation between heavy training blocks',
    description:
      'Hydrotherapy jacuzzi and structured recovery spaces crafted to reduce post-workout soreness, speed tissue repair, and keep members training consistently year-round.',
    highlights: ['Hydrotherapy jacuzzi suite', 'Post-session muscle decompression', 'Dedicated hygienic locker access'],
    availability: 'Kamalvihar Flagship',
    image: './images/recovery-jacuzzi.jpg',
  },
  {
    id: 'crossfit-zone',
    index: '08',
    name: 'Functional & CrossFit Rig',
    tagline: 'Explosive conditioning, sleds, and traditional Mudgal work',
    description:
      'Open turf and functional training rig built for HIIT circuits, Tabata protocols, core stability drills, kettlebell complexes, and traditional Indian Mudgal strength training.',
    highlights: ['Open conditioning turf', 'Kettlebells, battle ropes & rigs', 'Mudgal rotational power zone'],
    availability: 'Kamalvihar & Major Branches',
    image: './images/crossfit-zone.jpg',
  },
];

const GROUP_CLASSES = [
  { id: 'yoga', name: 'Classic Hatha Yoga', category: 'Yoga & Flexibility', duration: '60 min', level: 'All Levels', description: 'Structured pranayama breathwork, foundational asanas, and guided relaxation for joint mobility and mind-body balance.', batchSlots: ['7:15 AM', '6:15 PM'] },
  { id: 'pilates', name: 'Reformer Pilates', category: 'Yoga & Flexibility', duration: '50 min', level: 'All Levels', description: 'Controlled resistance work on commercial Pilates reformers that builds deep trunk stability and corrects everyday posture.', batchSlots: ['8:15 AM', '6:15 PM'] },
  { id: 'zumba', name: 'Zumba Fitness', category: 'Dance-Based', duration: '60 min', level: 'All Levels', description: 'Latin-inspired dance choreography blending salsa, merengue, and cumbia intervals for sustained calorie burn.', batchSlots: ['8:15 AM', '7:15 PM'] },
  { id: 'aerobics', name: 'Classic Aerobics', category: 'Dance-Based', duration: '45 min', level: 'All Levels', description: 'Continuous choreographed floor routines designed to elevate heart rate, improve coordination, and build aerobic endurance.', batchSlots: ['7:15 AM', '6:15 PM'] },
  { id: 'bollyaerobics', name: 'BollyAerobics', category: 'Dance-Based', duration: '60 min', level: 'All Levels', description: 'High-energy Hindi choreography fused with classic aerobic conditioning for a dynamic full-body group session.', batchSlots: ['8:15 AM', '7:15 PM'] },
  { id: 'aqua-zumba', name: 'Aqua Zumba', category: 'Dance-Based', duration: '45 min', level: 'All Levels', description: 'Pool-based resistance dance class delivering low-impact joint protection with natural water drag for all age groups.', batchSlots: ['7:15 AM', '6:15 PM'] },
  { id: 'spinning', name: 'Indoor Spinning', category: 'Cardio', duration: '45 min', level: 'All Levels', description: 'Coach-led indoor cycling sprints and hill climbs engineered to strengthen legs and build metabolic capacity.', batchSlots: ['7:15 AM', '7:15 PM'] },
  { id: 'stepper', name: 'Step Platform Aerobics', category: 'Cardio', duration: '45 min', level: 'Beginner–Intermediate', description: 'Rhythmic step-platform combinations targeting glutes, quads, and calves while maintaining an elevated fat-burn zone.', batchSlots: ['8:15 AM', '6:15 PM'] },
  { id: 'tabata', name: 'Tabata Protocol', category: 'Cardio', duration: '30 min', level: 'Intermediate–Advanced', description: 'Strict 20-seconds-on, 10-seconds-off maximal effort rounds built for time-efficient anaerobic conditioning.', batchSlots: ['7:15 AM', '7:15 PM'] },
  { id: 'hiit', name: 'HIIT Conditioning', category: 'Strength', duration: '45 min', level: 'Intermediate–Advanced', description: 'Explosive compound circuits pairing loaded movements and conditioning bursts to build lean strength and stamina.', batchSlots: ['8:15 AM', '7:15 PM'] },
  { id: 'mudgal', name: 'Traditional Mudgal', category: 'Strength', duration: '60 min', level: 'All Levels', description: 'Authentic Indian club training using weighted Mudgals to forge shoulder stability, grip strength, and rotational torque.', batchSlots: ['7:15 AM', '6:15 PM'] },
  { id: 'core-balance', name: 'Core & Balance', category: 'Strength', duration: '45 min', level: 'All Levels', description: 'Focused trunk stability, anti-rotation planks, and functional balance progressions supporting heavier barbell lifts.', batchSlots: ['8:15 AM', '6:15 PM'] },
];

const MEMBERSHIP_TIERS = [
  { durationLabel: '1 Month', title: 'Monthly Membership', note: 'Flexible commitment — zero joining fee', perks: ['Unlimited Kamalvihar flagship floor & pool access', 'All 12 daily group classes included', 'Personalised diet guidance & monthly body composition', 'Priority class booking & secure locker access'] },
  { durationLabel: '3 Months', title: 'Quarterly Block', note: 'Structured 90-day transformation cycle', perks: ['Unlimited flagship gym, boxing ring & pool access', 'All 12 daily group classes included', '3 monthly body composition checkpoints', 'Exclusive member pricing at Protein World'] },
  { durationLabel: '6 Months', title: 'Half-Yearly Plan', note: 'Most selected by consistent lifters', highlighted: true, perks: ['Unlimited flagship gym, boxing ring & pool access', 'All 12 group classes + priority batch reservations', 'Tailored nutrition updates across training phases', 'Exclusive member pricing at Protein World'] },
  { durationLabel: '12 Months', title: 'Annual Club Pass', note: 'Best per-month rate for year-round athletes', perks: ['Full year unlimited access — Kamalvihar Flagship', 'All equipment, swimming pool, boxing & group classes', '12 monthly body composition & diet reviews', 'Zero joining fee + priority club booking'] },
];

const DAY_PASSES = [
  { title: 'Gym Floor Day Pass', subtitle: 'Single-day training access', price: '₹1,500', unit: 'per day', perks: ['Full strength & TOPPRO cardio floor access', 'Boxing ring & functional CrossFit zone', 'Secure locker and changing suite'] },
  { title: 'All-Access Day Pass', subtitle: 'Gym floor + swimming pool', price: '₹2,000', unit: 'per day', recommended: true, perks: ['Everything in the Gym Floor Day Pass', 'Full Kamalvihar swimming pool access', 'Boxing ring, functional turf & secure lockers'] },
  { title: 'Swimming Pool Session', subtitle: 'Single lap or recovery entry', price: '₹600', unit: 'per session', perks: ['One-time dedicated swimming pool entry', 'Locker and shower room access', 'Subject to Kamalvihar pool operating hours'] },
];

const SPECIAL_TRACKS = [
  { id: 'sp-zumba', name: 'Zumba Track', durations: ['1 Month', '3 Months', '12 Months'], summary: 'Dedicated dance cardio batches', selected: '3 Months' },
  { id: 'sp-yoga', name: 'Yoga Track', durations: ['1 Month', '3 Months', '12 Months'], summary: 'Morning & evening Hatha yoga', selected: '3 Months' },
  { id: 'sp-yoga-zumba', name: 'Yoga + Zumba Combo', durations: ['1 Month', '3 Months', '12 Months'], summary: 'Balanced flexibility & endurance', selected: '3 Months' },
  { id: 'sp-swim', name: 'Swimming Coaching', durations: ['1 Month', '3 Months', '12 Months'], summary: 'Guided pool batches at Kamalvihar', selected: '1 Month' },
  { id: 'sp-pilates', name: 'Reformer Pilates', durations: ['1 Month'], summary: 'Dedicated reformer studio sessions', selected: '1 Month' },
  { id: 'sp-boxing', name: 'Boxing Coaching', durations: ['1 Month', '3 Months'], summary: 'Combat footwork, bags & ring drills', selected: '3 Months' },
];

const FAQS = [
  { q: 'Is there any joining or registration fee?', a: 'No. There is zero joining fee — you only pay for the membership plan or day pass you select.' },
  { q: 'Can I take a free trial workout before joining?', a: 'Yes. New visitors receive a complimentary trial session at the Kamalvihar flagship branch by carrying a valid government photo ID.' },
  { q: 'Is one-on-one personal training included in standard memberships?', a: 'Personal training is offered as an optional add-on rather than bundled into standard floor memberships, though floor coaches always assist beginners with proper form and programming.' },
  { q: 'Do memberships include diet and nutrition planning?', a: 'Yes. Certified trainers provide personalised nutrition and diet guidance aligned to fat loss, lean muscle gain, or athletic conditioning.' },
  { q: 'Is Rajput Fitness beginner-friendly?', a: 'Completely. From first-time gym members to competitive athletes, our floor trainers guide exercise technique, machine setup, and safe progression step by step.' },
  { q: 'What are the operating hours across branches?', a: 'Kamalvihar runs Mon–Sat 6:00 AM–11:00 PM and Sun 6:00 AM–1:00 PM. Katora Talab runs split morning (6–11 AM) and evening (5–10 PM) shifts Mon–Sat. Dhamtari runs 6:00 AM–11:00 PM Mon–Sat, and Gariyaband opens at 5:30 AM.' },
];

const BRANCHES = [
  { id: 'kamalvihar', label: 'Flagship Club', name: 'Rajput Fitness — Kamalvihar', shortName: 'Kamalvihar', city: 'Kamalvihar, Raipur, Chhattisgarh', type: 'Gym Branch', hours: ['Mon–Sat: 6:00 AM – 11:00 PM', 'Sunday: 6:00 AM – 1:00 PM'], phone: '+91 73899 13053', phoneRaw: '917389913053', highlights: ['Indoor Swimming Pool', 'Professional Boxing Ring', 'Pilates Reformers', 'Spinning Studio', 'Jacuzzi & Recovery', 'Full Strength & Cardio'], image: './images/training-floor-wide.jpg', note: 'Free trial sessions available with valid photo ID. Flagship membership plans apply here.' },
  { id: 'katora-talab', label: 'Heritage Branch', name: 'Rajput Fitness — Katora Talab', shortName: 'Katora Talab', city: 'Katora Talab, Raipur, Chhattisgarh', type: 'Gym Branch', hours: ['Mon–Sat Morning: 6:00 AM – 11:00 AM', 'Mon–Sat Evening: 5:00 PM – 10:00 PM', 'Sunday: Closed'], phone: '+91 94252 13053', phoneRaw: '919425213053', highlights: ['Full Strength Floor', 'Cardio Zone', 'Personal Training', 'Diet Guidance', 'Secure Locker Room'], image: './images/branch-katora.jpg', note: 'Contact the Katora Talab front desk directly for local branch fee structures.' },
  { id: 'dhamtari', label: 'Regional Branch', name: 'Rajput Fitness — Dhamtari', shortName: 'Dhamtari', city: 'Dhamtari, Chhattisgarh', type: 'Gym Branch', hours: ['Mon–Sat: 6:00 AM – 11:00 PM', 'Sunday: Closed'], phone: '+91 96918 08612', phoneRaw: '919691808612', highlights: ['Commercial Strength Equipment', 'Group Classes', 'Cardio Floor', 'Certified Coaches', 'Locker Facilities'], image: './images/branch-dhamtari.jpg', note: 'Serving Dhamtari athletes with full-day Mon–Sat operating hours.' },
  { id: 'gariyaband', label: 'Regional Branch', name: 'Rajput Fitness — Gariyaband', shortName: 'Gariyaband', city: 'Gariyaband, Chhattisgarh', type: 'Gym Branch', hours: ['Mon–Sat Morning: 5:30 AM – 11:00 AM', 'Mon–Sat Evening: 4:30 PM – 11:00 PM', 'Sunday: Closed'], phone: '+91 87198 35255', phoneRaw: '918719835255', highlights: ['Early 5:30 AM Opening', 'Strength & Free Weights', 'Cardio Zone', 'Coach Guidance', 'Lockers'], image: './images/branch-gariyaband.jpg', note: 'Extended morning and evening slots tailored for Gariyaband residents.' },
  { id: 'protein-world', label: 'Official Store', name: 'Protein World — Raipur', shortName: 'Protein World', city: 'Raipur, Chhattisgarh', type: 'Supplement Store', hours: ['Mon–Sat: 10:30 AM – 9:00 PM', 'Sunday: Closed'], phone: '+91 93009 09075', phoneRaw: '919300909075', highlights: ['Lab-Tested Whey Proteins', 'Creatine & Pre-Workouts', 'Mass Gainers & Vitamins', 'Exclusive Rajput Member Pricing'], image: './images/club-interior.jpg', note: 'Official nutrition partner offering authentic, lab-tested sports supplements.' },
];

const MILESTONES = [
  { year: '2001', title: 'Founded in Raipur', detail: 'Mr. Bhupendra Singh Thakur (5-time National Hockey Player) and Mr. Prakash Singh Thakur open Rajput Fitness to pioneer disciplined training culture in Chhattisgarh.' },
  { year: '2005', title: 'Dedicated Strength Floor', detail: 'First major facility expansion adding heavy-duty free-weight zones and welcoming hundreds of regular Raipur lifters.' },
  { year: '2010', title: 'Raipur’s Trusted Athletic Name', detail: 'Thousands of documented member transformations across structured strength coaching, group fitness, and nutrition guidance.' },
  { year: '2015', title: 'Multi-Branch Expansion', detail: 'Launch of additional branch infrastructure across Raipur to bring commercial-grade equipment closer to neighborhood communities.' },
  { year: '2020', title: 'Flagship Infrastructure Upgrade', detail: 'Introduction of TOPPRO cardio fleets, Pilates reformers, indoor Spinning studio, and Aqua fitness programming.' },
  { year: 'Today', title: 'Central India’s Premier Club', detail: '4 gym branches across Chhattisgarh, indoor swimming pool, professional boxing ring, 12 daily group classes, and Protein World nutrition store.' },
];

let currentCategory = 'All';
let currentSearch = '';
let currentBillingMode = 'memberships';
let currentBranchId = 'kamalvihar';
let openFaqIndex = 0;
let submittedCount = 0;

function jumpToBooking(interest, branchId) {
  const interestInput = document.getElementById('inquiry-interest');
  const branchSelect = document.getElementById('inquiry-branch');
  if (interestInput && interest) interestInput.value = interest;
  if (branchSelect && branchId) branchSelect.value = branchId;
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderFacilities() {
  const featuredEl = document.getElementById('facilities-featured');
  const secondaryEl = document.getElementById('facilities-secondary');
  if (!featuredEl || !secondaryEl) return;

  featuredEl.innerHTML = FACILITY_ZONES.slice(0, 2)
    .map(
      (z) => `
      <button type="button" class="facility-featured-card" data-zone-id="${z.id}">
        <div class="facility-media"><img src="${z.image}" alt="${z.name}" /></div>
        <div class="facility-body">
          <div>
            <p class="mono-meta">${z.index} &middot; ${z.availability}</p>
            <h3 class="card-title">${z.name}</h3>
            <p class="card-copy">${z.description}</p>
          </div>
          <div class="card-footer-link"><span>Inspect Zone &amp; Equipment</span><span>&nearr;</span></div>
        </div>
      </button>`
    )
    .join('');

  secondaryEl.innerHTML = FACILITY_ZONES.slice(2)
    .map(
      (z) => `
      <button type="button" class="facility-card" data-zone-id="${z.id}">
        <div class="facility-media"><img src="${z.image}" alt="${z.name}" /></div>
        <div class="facility-body">
          <div>
            <p class="mono-meta">${z.index} &middot; ${z.availability}</p>
            <h3 class="card-title">${z.name}</h3>
            <p class="card-copy">${z.tagline}</p>
          </div>
          <div class="card-footer-link"><span>View Details</span><span>&nearr;</span></div>
        </div>
      </button>`
    )
    .join('');

  document.querySelectorAll('[data-zone-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const zone = FACILITY_ZONES.find((z) => z.id === btn.dataset.zoneId);
      if (zone) openFacilityModal(zone);
    });
  });
}

function openFacilityModal(zone) {
  const modal = document.getElementById('facility-modal');
  document.getElementById('facility-modal-img').src = zone.image;
  document.getElementById('facility-modal-img').alt = zone.name;
  document.getElementById('facility-modal-meta').textContent = `Zone ${zone.index} · ${zone.availability}`;
  document.getElementById('facility-modal-title').textContent = zone.name;
  document.getElementById('facility-modal-desc').textContent = zone.description;
  document.getElementById('facility-modal-highlights').innerHTML = zone.highlights
    .map((h) => `<li>${h}</li>`)
    .join('');

  const cta = document.getElementById('facility-modal-cta');
  cta.onclick = () => {
    modal.hidden = true;
    jumpToBooking(`Trial Session — ${zone.name}`, 'kamalvihar');
  };
  modal.hidden = false;
}

function renderClassFilters() {
  const categories = ['All', 'Yoga & Flexibility', 'Dance-Based', 'Cardio', 'Strength'];
  const container = document.getElementById('class-filter-tabs');
  container.innerHTML = categories
    .map((cat) => {
      const count = cat === 'All' ? GROUP_CLASSES.length : GROUP_CLASSES.filter((c) => c.category === cat).length;
      const active = currentCategory === cat;
      return `<button type="button" role="tab" class="tab-btn ${active ? 'is-active' : ''}" aria-selected="${active}" data-cat="${cat}">${cat} (${count})</button>`;
    })
    .join('');

  container.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.cat;
      renderClassFilters();
      renderClassesGrid();
    });
  });
}

function renderClassesGrid() {
  const grid = document.getElementById('classes-grid');
  const empty = document.getElementById('classes-empty');
  const q = currentSearch.trim().toLowerCase();

  const list = GROUP_CLASSES.filter((c) => {
    const matchCat = currentCategory === 'All' || c.category === currentCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return `${c.name} ${c.category} ${c.description} ${c.level}`.toLowerCase().includes(q);
  });

  if (list.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = list
    .map(
      (c) => `
      <article class="class-card">
        <div>
          <div class="class-meta">
            <span class="cat">${c.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-inline">${c.duration}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${c.level}</span>
          </div>
          <h3 class="card-title">${c.name}</h3>
          <p class="card-copy">${c.description}</p>
        </div>
        <div class="class-card-footer">
          <span class="mono-meta">${c.batchSlots.join(' · ')}</span>
          <button type="button" class="text-action-btn" data-reserve-class="${c.name}">Reserve Spot &rarr;</button>
        </div>
      </article>`
    )
    .join('');

  grid.querySelectorAll('[data-reserve-class]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToBooking(`Group Class — ${btn.dataset.reserveClass}`, 'kamalvihar'));
  });
}

function renderPlans() {
  const container = document.getElementById('plans-container');
  if (currentBillingMode === 'memberships') {
    container.className = 'plans-grid-4';
    container.innerHTML = MEMBERSHIP_TIERS.map(
      (t) => `
      <div class="plan-card ${t.highlighted ? 'is-featured' : ''}">
        <div>
          <p class="plan-kicker">${t.durationLabel} &middot; Kamalvihar Flagship</p>
          <h3 class="plan-title">${t.title}</h3>
          <p class="plan-note">${t.note}</p>
          <ul class="check-list">${t.perks.map((p) => `<li>${p}</li>`).join('')}</ul>
        </div>
        <button type="button" class="btn ${t.highlighted ? 'btn-primary' : 'btn-stone'} full-width" data-plan-label="${t.title} (${t.durationLabel})">
          Request Current Rate
        </button>
      </div>`
    ).join('');
  } else {
    container.className = 'plans-grid-3';
    container.innerHTML = DAY_PASSES.map(
      (p) => `
      <div class="plan-card ${p.recommended ? 'is-featured' : ''}">
        <div>
          <p class="plan-kicker">${p.subtitle}</p>
          <h3 class="plan-title">${p.title}</h3>
          <div class="plan-price-row">
            <span class="plan-price">${p.price}</span>
            <span class="plan-unit">${p.unit}</span>
          </div>
          <ul class="check-list">${p.perks.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
        <button type="button" class="btn ${p.recommended ? 'btn-primary' : 'btn-stone'} full-width" data-plan-label="${p.title} (${p.price} ${p.unit})">
          Book This Pass
        </button>
      </div>`
    ).join('');
  }

  container.querySelectorAll('[data-plan-label]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToBooking(btn.dataset.planLabel, 'kamalvihar'));
  });
}

function renderSpecialTracks() {
  const container = document.getElementById('special-tracks-grid');
  container.innerHTML = SPECIAL_TRACKS.map(
    (t) => `
    <div class="track-card">
      <div>
        <h4 class="track-title">${t.name}</h4>
        <p class="track-summary">${t.summary}</p>
      </div>
      <div class="track-footer">
        <div class="duration-group">
          ${t.durations
            .map(
              (d) =>
                `<button type="button" class="dur-btn ${t.selected === d ? 'is-active' : ''}" data-track-id="${t.id}" data-dur="${d}">${d}</button>`
            )
            .join('')}
        </div>
        <button type="button" class="text-action-btn" data-track-enquire="${t.id}">Enquire &rarr;</button>
      </div>
    </div>`
  ).join('');

  container.querySelectorAll('[data-track-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const track = SPECIAL_TRACKS.find((item) => item.id === btn.dataset.trackId);
      if (track) {
        track.selected = btn.dataset.dur;
        renderSpecialTracks();
      }
    });
  });

  container.querySelectorAll('[data-track-enquire]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const track = SPECIAL_TRACKS.find((item) => item.id === btn.dataset.trackEnquire);
      if (track) jumpToBooking(`${track.name} — ${track.selected}`, 'kamalvihar');
    });
  });
}

function renderFaqs() {
  const container = document.getElementById('faq-list');
  container.innerHTML = FAQS.map(
    (item, idx) => `
    <div class="faq-item ${openFaqIndex === idx ? 'is-open' : ''}">
      <button type="button" class="faq-trigger" aria-expanded="${openFaqIndex === idx}" data-faq-index="${idx}">
        <span>${item.q}</span>
        <span class="faq-chevron" aria-hidden="true">&#9662;</span>
      </button>
      ${openFaqIndex === idx ? `<p class="faq-answer">${item.a}</p>` : ''}
    </div>`
  ).join('');

  container.querySelectorAll('[data-faq-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.faqIndex);
      openFaqIndex = openFaqIndex === idx ? -1 : idx;
      renderFaqs();
    });
  });
}

function renderBranches() {
  const tabsEl = document.getElementById('branch-tabs');
  const panelEl = document.getElementById('branch-detail-panel');

  tabsEl.innerHTML = BRANCHES.map(
    (b) => `
    <button type="button" role="tab" class="branch-tab-btn ${b.id === currentBranchId ? 'is-active' : ''}" aria-selected="${b.id === currentBranchId}" data-branch-tab="${b.id}">
      ${b.shortName}
    </button>`
  ).join('');

  tabsEl.querySelectorAll('[data-branch-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentBranchId = btn.dataset.branchTab;
      renderBranches();
    });
  });

  const active = BRANCHES.find((b) => b.id === currentBranchId) || BRANCHES[0];
  panelEl.innerHTML = `
    <div class="branch-photo">
      <img src="${active.image}" alt="${active.name}" />
    </div>
    <div class="branch-panel">
      <div>
        <p class="eyebrow-accent">${active.label} &middot; ${active.type}</p>
        <h3 class="branch-name">${active.name}</h3>
        <p class="branch-city">${active.city}</p>
        <div class="branch-meta-grid">
          <div>
            <p class="branch-meta-heading">Operating Hours</p>
            <ul class="branch-hours">${active.hours.map((h) => `<li>${h}</li>`).join('')}</ul>
          </div>
          <div>
            <p class="branch-meta-heading">Direct Desk</p>
            <a href="tel:+${active.phoneRaw}" class="mono-inline" style="font-weight:600;">${active.phone}</a>
            <p class="card-copy" style="font-size:0.78rem;">${active.note}</p>
          </div>
        </div>
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid var(--border-hairline);">
          <p class="branch-meta-heading">Available On-Site</p>
          <ul class="branch-highlights-grid">${active.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="branch-actions">
        <button type="button" class="btn btn-primary" id="branch-visit-btn">Schedule Visit at This Branch</button>
        <a href="tel:+${active.phoneRaw}" class="btn btn-outline">Call ${active.phone}</a>
      </div>
    </div>`;

  document.getElementById('branch-visit-btn')?.addEventListener('click', () => {
    jumpToBooking(`Branch Visit — ${active.name}`, active.id);
  });
}

function renderMilestones() {
  const list = document.getElementById('milestones-list');
  list.innerHTML = MILESTONES.map(
    (m) => `
    <li class="milestone-item">
      <span class="milestone-year">${m.year}</span>
      <div>
        <h3 class="milestone-title">${m.title}</h3>
        <p class="milestone-detail">${m.detail}</p>
      </div>
    </li>`
  ).join('');
}

function setupForm() {
  const form = document.getElementById('inquiry-form');
  const confirmBox = document.getElementById('inquiry-confirmation');

  function setError(id, msg) {
    const el = document.getElementById(`error-${id}`);
    const input = form.elements[id];
    if (!el || !input) return;
    if (msg) {
      el.textContent = msg;
      el.hidden = false;
      input.classList.add('is-invalid');
    } else {
      el.textContent = '';
      el.hidden = true;
      input.classList.remove('is-invalid');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = form.elements.fullName.value.trim();
    const phone = form.elements.phone.value.trim();
    const email = form.elements.email.value.trim();
    const branchId = form.elements.branchId.value;
    const interest = form.elements.interest.value.trim() || 'Free Trial Session';
    const message = form.elements.message.value.trim();

    let valid = true;
    if (fullName.length < 2) {
      setError('fullName', 'Please enter your full name (at least 2 characters).');
      valid = false;
    } else {
      setError('fullName', '');
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      setError('phone', 'Enter a valid 10-digit Indian mobile number.');
      valid = false;
    } else {
      setError('phone', '');
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('email', 'Enter a valid email address or leave this field blank.');
      valid = false;
    } else {
      setError('email', '');
    }

    if (message.length < 6) {
      setError('message', 'Share a short note about your fitness goal or preferred timing.');
      valid = false;
    } else {
      setError('message', '');
    }

    if (!valid) return;

    const branch = BRANCHES.find((b) => b.id === branchId) || BRANCHES[0];
    submittedCount += 1;
    const refCode = `RF-${String(Date.now()).slice(-4)}`;
    const waText = encodeURIComponent(
      `Hello Rajput Fitness (${branch.name}),\nName: ${fullName}\nInterested in: ${interest}\nNote: ${message}`
    );
    const waUrl = `https://wa.me/${branch.phoneRaw}?text=${waText}`;

    confirmBox.innerHTML = `
      <strong>Inquiry Confirmed &middot; Reference ${refCode}</strong>
      <p style="margin:6px 0 0;color:#4E525A;">
        Thank you, ${fullName}. Your request for <strong>${interest}</strong> at <strong>${branch.name}</strong> is logged (${submittedCount} ${submittedCount === 1 ? 'request' : 'requests'} saved this session).
      </p>
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="whatsapp-link">
        Open Pre-Filled WhatsApp Message &nearr;
      </a>`;
    confirmBox.hidden = false;

    form.elements.fullName.value = '';
    form.elements.phone.value = '';
    form.elements.email.value = '';
    form.elements.message.value = '';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderFacilities();
  renderClassFilters();
  renderClassesGrid();
  renderPlans();
  renderSpecialTracks();
  renderFaqs();
  renderBranches();
  renderMilestones();
  setupForm();

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  menuBtn?.addEventListener('click', () => {
    const isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  drawer?.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => {
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Global Book Buttons
  document.querySelectorAll('[data-book-interest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jumpToBooking(btn.dataset.bookInterest, btn.dataset.bookBranch);
    });
  });

  // Class Search & Reset
  const searchInput = document.getElementById('class-search-input');
  searchInput?.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderClassesGrid();
  });
  document.getElementById('reset-class-filters')?.addEventListener('click', () => {
    currentCategory = 'All';
    currentSearch = '';
    if (searchInput) searchInput.value = '';
    renderClassFilters();
    renderClassesGrid();
  });

  // Billing Mode Toggle
  document.querySelectorAll('[data-billing-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentBillingMode = btn.dataset.billingMode;
      document.querySelectorAll('[data-billing-mode]').forEach((b) => {
        const active = b.dataset.billingMode === currentBillingMode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderPlans();
    });
  });

  // Modals & Escape key
  const facilityModal = document.getElementById('facility-modal');
  const briefModal = document.getElementById('brief-modal');

  document.getElementById('close-facility-modal')?.addEventListener('click', () => {
    facilityModal.hidden = true;
  });
  facilityModal?.addEventListener('click', (e) => {
    if (e.target === facilityModal) facilityModal.hidden = true;
  });

  document.getElementById('open-brief-btn')?.addEventListener('click', () => {
    briefModal.hidden = false;
  });
  document.getElementById('close-brief-modal')?.addEventListener('click', () => {
    briefModal.hidden = true;
  });
  document.getElementById('print-brief-btn')?.addEventListener('click', () => {
    window.print();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      facilityModal.hidden = true;
      briefModal.hidden = true;
    }
  });
});
