/* =========================================================================
   CSC 425-1 — Human Computer Interaction · Course Portal
   main.js
   -------------------------------------------------------------------------
   Is file mein 5 cheezein hain:
     1) Course ka data (lectures + slide links)
     2) Lecture list render karna
     3) Search + filters (search SIRF lecture names/topics par chalti hai)
     4) Accordion (Course Outline ke collapsible panels)
     5) Animations (scroll reveal) — code SABSE NEECHE alag section mein hai
   ========================================================================= */


/* =========================================================================
   1. COURSE DATA
   ========================================================================= */

// YouTube playlist ki ID — har lecture isi playlist se aati hai.
const PLAYLIST_ID = 'PLTaCJdY-YIzJbY-8V9DmbvepCbeAq7xR8';

// Ek video ID se poora YouTube "watch" URL bana deta hai.
const yt = (id) => `https://www.youtube.com/watch?v=${id}&list=${PLAYLIST_ID}`;

// Topic ke hisaab se slide decks (har deck kai lectures cover karta hai).
const SLIDES = {
  hci: 'pdfs/01-introduction-to-hci.ppt',
  hip: 'pdfs/02-human-information-processing.ppt',
  devices: 'pdfs/03-computer-display-devices.ppt',
  interaction: 'pdfs/04-interaction.ppt',
  ergonomics: 'pdfs/05-ergonomics.ppt',
  interfaceStyles: 'pdfs/06-media-and-interface-styles.ppt',
  designProcess: 'pdfs/07-design-tcuid-ucd.ppt',
  heuristics: 'pdfs/08-heuristics-and-design-guidelines.ppt',
  infoPresentation: 'pdfs/09-information-presentation.ppt',
  colors: 'pdfs/10-colors-and-evaluation-design.ppt',
  web: 'pdfs/11-web.ppt'
};

// Saare 25 lectures. Har object ka structure:
//   id         -> render order + card number
//   week       -> "Lecture N" label (search + filter mein use hota hai)
//   date       -> ISO date (filter + display ke liye)
//   topic      -> lecture ka naam (search ka main field)
//   subTopic   -> chhoti description (search mein bhi shaamil)
//   pptLink    -> slide deck ka path (Download Slides button)
//   youtubeLink-> video link (Watch button, nayi tab mein khulta hai)
const lectures = [
  {
    id: 1,
    week: 'Lecture 1',
    date: '2020-11-02',
    topic: 'Introduction to HCI',
    subTopic: 'Key HCI concepts and usability issues',
    pptLink: SLIDES.hci,
    youtubeLink: yt('PCjP7emhm7M')
  },
  {
    id: 2,
    week: 'Lecture 2',
    date: '2020-11-04',
    topic: 'Human Information Processing Model',
    subTopic: 'How humans receive, process, and store information',
    pptLink: SLIDES.hip,
    youtubeLink: yt('mnXLKFGCsLs')
  },
  {
    id: 3,
    week: 'Lecture 3',
    date: '2020-11-08',
    topic: 'Visual Perception',
    subTopic: 'Gestalt Law and sensory information processing',
    pptLink: SLIDES.hip,
    youtubeLink: yt('jzUkeus2Zmk')
  },
  {
    id: 4,
    week: 'Lecture 4',
    date: '2020-11-10',
    topic: 'Human Information Process Model',
    subTopic: 'Long-Term Memory (LTM) processing',
    pptLink: SLIDES.hip,
    youtubeLink: yt('2THkpthq8cU')
  },
  {
    id: 5,
    week: 'Lecture 5',
    date: '2020-11-12',
    topic: 'Interactivity',
    subTopic: 'Basics of interaction between user and system',
    pptLink: SLIDES.interaction,
    youtubeLink: yt('fIC1XGb_0bg')
  },
  {
    id: 6,
    week: 'Lecture 6',
    date: '2020-11-17',
    topic: 'Display Devices',
    subTopic: 'Computer-based display devices for interactive systems',
    pptLink: SLIDES.devices,
    youtubeLink: yt('vq3LQifjvh0')
  },
  {
    id: 7,
    week: 'Lecture 7 & 8',
    date: '2020-11-22',
    topic: 'Display Devices (continued)',
    subTopic: 'Continuation of display devices',
    pptLink: SLIDES.devices,
    youtubeLink: yt('8d3rpzew4Rk')
  },
  {
    id: 8,
    week: 'Lecture 9',
    date: '2020-11-27',
    topic: 'Interaction',
    subTopic: 'Models and concepts of interaction',
    pptLink: SLIDES.interaction,
    youtubeLink: yt('TlmwNwCgiqI')
  },
  {
    id: 9,
    week: 'Lecture 10',
    date: '2020-11-30',
    topic: 'Design Guidelines',
    subTopic: "Donald Norman's model of interaction",
    pptLink: SLIDES.interaction,
    youtubeLink: yt('aqYPwsH827M')
  },
  {
    id: 10,
    week: 'Lecture 11',
    date: '2020-12-05',
    topic: 'Ergonomics',
    subTopic: 'Physical ergonomics for interaction',
    pptLink: SLIDES.ergonomics,
    youtubeLink: yt('hzWr77RiHRI')
  },
  {
    id: 11,
    week: 'Lecture 12',
    date: '2020-12-07',
    topic: 'User Interface Styles',
    subTopic: 'Different interface styles with examples',
    pptLink: SLIDES.interfaceStyles,
    youtubeLink: yt('34RagMbaRhA')
  },
  {
    id: 12,
    week: 'Lecture 13',
    date: '2020-12-13',
    topic: 'Form Fill-in Interface',
    subTopic: 'The form fill-in interface style',
    pptLink: SLIDES.interfaceStyles,
    youtubeLink: yt('IQjbIfjfRsY')
  },
  {
    id: 13,
    week: 'Lecture 14',
    date: '2020-12-15',
    topic: 'Point and Click Interfaces',
    subTopic: 'The point and click interface style',
    pptLink: SLIDES.interfaceStyles,
    youtubeLink: yt('lixqP7zDHnw')
  },
  {
    id: 14,
    week: 'Lecture 16',
    date: '2020-12-20',
    topic: 'WIMP Interfaces',
    subTopic: 'Windows, Icons, Menus & Pointers',
    pptLink: SLIDES.interfaceStyles,
    youtubeLink: yt('WyPvp3C-FIg')
  },
  {
    id: 15,
    week: 'Lecture 18',
    date: '2020-12-27',
    topic: 'Analysis Phase',
    subTopic: 'Analysis phase of interactive system design',
    pptLink: SLIDES.designProcess,
    youtubeLink: yt('io3jAPzMBs0')
  },
  {
    id: 16,
    week: 'Lecture 19',
    date: '2021-01-05',
    topic: 'Prototyping',
    subTopic: 'Prototyping techniques in interactive system design',
    pptLink: SLIDES.designProcess,
    youtubeLink: yt('Pb467LU9iOs')
  },
  {
    id: 17,
    week: 'Lecture 20',
    date: '2021-01-10',
    topic: 'Conducting the Test',
    subTopic: 'TCUID process and User Centered Design (UCD)',
    pptLink: SLIDES.designProcess,
    youtubeLink: yt('dXAAEjReQ-s')
  },
  {
    id: 18,
    week: 'Lecture 21',
    date: '2021-01-12',
    topic: 'Good User Interface',
    subTopic: 'Guidelines of a good user interface',
    pptLink: SLIDES.heuristics,
    youtubeLink: yt('_ALni56svDA')
  },
  {
    id: 19,
    week: 'Lecture 22',
    date: '2021-01-17',
    topic: 'Guidelines of Good UI',
    subTopic: 'Good UI guidelines and information presentation',
    pptLink: SLIDES.heuristics,
    youtubeLink: yt('3lU3gBMael0')
  },
  {
    id: 20,
    week: 'Lecture 23',
    date: '2021-01-19',
    topic: 'Information Presentation Principles',
    subTopic: 'Principles of presenting information to users',
    pptLink: SLIDES.infoPresentation,
    youtubeLink: yt('XrGRrhL1EFU')
  },
  {
    id: 21,
    week: 'Lecture 24',
    date: '2021-01-22',
    topic: 'Color & Evaluation Design',
    subTopic: 'Color, color content, and evaluation design',
    pptLink: SLIDES.colors,
    youtubeLink: yt('ZwWqTJMCCcA')
  },
  {
    id: 22,
    week: 'Lecture 25',
    date: '2021-01-26',
    topic: 'Heuristic Evaluation',
    subTopic: 'Evaluation and the heuristic evaluation process',
    pptLink: SLIDES.heuristics,
    youtubeLink: yt('lfXdTB5epj0')
  },
  {
    id: 23,
    week: 'Lecture 26',
    date: '2021-01-29',
    topic: 'Web Design Usability',
    subTopic: 'Good deeds & mistakes in web design, usability principles',
    pptLink: SLIDES.web,
    youtubeLink: yt('rlxn9xBDfFk')
  },
  {
    id: 24,
    week: 'Lecture 27',
    date: '2021-02-02',
    topic: 'Web Design Usability (continued)',
    subTopic: 'Good deeds & mistakes in web design, usability principles',
    pptLink: SLIDES.web,
    youtubeLink: yt('r3j9uu6h7G8')
  },
  {
    id: 25,
    week: 'Lecture 28',
    date: '2021-02-07',
    topic: 'Planning the Website',
    subTopic: 'Planning the website and model website',
    pptLink: SLIDES.web,
    youtubeLink: yt('-B3rdw8YtF4')
  }
];


/* =========================================================================
   2. DOM REFERENCES  (page ke woh elements jinhe hum control karte hain)
   ========================================================================= */

const searchInput = document.getElementById('global-search'); // search box
const filterWeek = document.getElementById('filter-week');     // Lecture dropdown
const filterDate = document.getElementById('filter-date');     // Date dropdown
const filterTopic = document.getElementById('filter-topic');   // Topic dropdown
const clearFiltersBtn = document.getElementById('clear-filters'); // Reset button
const lectureList = document.getElementById('lecture-list');   // jahan cards aati hain
const emptyState = document.getElementById('empty-state');     // "kuch nahi mila" box
const resultsCount = document.getElementById('results-count'); // "Showing X of Y"


/* =========================================================================
   3. ICONS  (inline SVG taake extra image load na karni paray)
   ========================================================================= */

const ICON_YOUTUBE = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`;
const ICON_PDF = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`;


/* =========================================================================
   4. HELPERS
   ========================================================================= */

// ISO date (e.g. "2020-11-02") ko padhne layak banata hai: "Nov 2, 2020".
function formatDate(isoDate) {
  const d = new Date(isoDate + 'T12:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}


/* =========================================================================
   5. FILTER DROPDOWNS  (lectures se khud-ba-khud options bharta hai)
   ========================================================================= */

function populateFilterOptions() {
  // Duplicate hata kar unique values nikaalte hain.
  const weeks = [...new Set(lectures.map((l) => l.week))];           // playlist order
  const dates = [...new Set(lectures.map((l) => l.date))].sort();    // purani -> nayi
  const topics = [...new Set(lectures.map((l) => l.topic))].sort();  // A -> Z

  // Lecture dropdown
  weeks.forEach((w) => {
    const opt = document.createElement('option');
    opt.value = w;
    opt.textContent = w;
    filterWeek.appendChild(opt);
  });

  // Date dropdown (value ISO, text readable)
  dates.forEach((d) => {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = formatDate(d);
    filterDate.appendChild(opt);
  });

  // Topic dropdown
  topics.forEach((t) => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    filterTopic.appendChild(opt);
  });
}


/* =========================================================================
   6. FILTERING + SEARCH
   -------------------------------------------------------------------------
   Search ab SIRF lectures ke naam/topic mein dhoondti hai (poori website
   ke content mein nahi). Matching fields: topic, subTopic, aur week label.
   ========================================================================= */

function getFilteredLectures() {
  const query = searchInput.value.trim().toLowerCase(); // jo user ne type kiya
  const week = filterWeek.value;
  const date = filterDate.value;
  const topic = filterTopic.value;

  return lectures.filter((lecture) => {
    // Dropdown filters: agar select khaali hai to sab pass.
    const matchesWeek = !week || lecture.week === week;
    const matchesDate = !date || lecture.date === date;
    const matchesTopic = !topic || lecture.topic === topic;

    // Search sirf lecture ke naam waale fields par (poore page par nahi).
    const name = [lecture.topic, lecture.subTopic, lecture.week]
      .join(' ')
      .toLowerCase();
    const matchesSearch = !query || name.includes(query);

    // Sab conditions sahi hon to hi lecture dikhayi degi.
    return matchesWeek && matchesDate && matchesTopic && matchesSearch;
  });
}


/* =========================================================================
   7. RENDERING  (data ko HTML cards mein badalna)
   ========================================================================= */

// Pehli render par lecture cards ko staggered reveal dene ke liye flag.
let initialRender = true;

// Ek lecture object se ek card (article) banata hai.
function renderLectureCard(lecture) {
  const article = document.createElement('article');
  article.className = 'vid-card';
  article.setAttribute('role', 'listitem');
  article.dataset.lectureId = lecture.id;

  const num = String(lecture.id).padStart(2, '0'); // 1 -> "01"

  article.innerHTML = `
    <div class="vid-top">
      <span class="vid-no">${num}</span>
      <span class="vid-week">${lecture.week}</span>
    </div>
    <h3 class="vid-title">${lecture.topic}</h3>
    <p class="vid-sub">${lecture.subTopic}</p>
    <div class="vid-foot">
      <time class="vid-date" datetime="${lecture.date}">${formatDate(lecture.date)}</time>
      <div class="vid-actions">
        <a href="${lecture.youtubeLink}" class="act act-watch" target="_blank" rel="noopener noreferrer">
          ${ICON_YOUTUBE}
          Watch
        </a>
        ${
          // Slide link ho to hi "Slides" button dikhao.
          lecture.pptLink && lecture.pptLink !== '#'
            ? `<a href="${lecture.pptLink}" class="act act-slides" download>${ICON_PDF} Slides</a>`
            : ''
        }
      </div>
    </div>
  `;

  return article;
}

// Poori list ko (filters/search ke baad) dobara draw karta hai.
function renderLectures() {
  const filtered = getFilteredLectures();
  lectureList.innerHTML = ''; // purani cards saaf

  // id ke order mein sort karke ek-ek card append karo.
  filtered
    .sort((a, b) => a.id - b.id)
    .forEach((lecture) => {
      lectureList.appendChild(renderLectureCard(lecture));
    });

  // Sirf PEHLI baar: cards par reveal class + staggered delay lagao taake
  // scroll karne par ek-ek kar ke khoobsurti se enter hon.
  // (Search/filter ke baad dobara animate nahi karte, warna typing par flicker.)
  if (initialRender && !REDUCED_MOTION) {
    Array.from(lectureList.children).forEach((card, i) => {
      card.classList.add('reveal');
      card.style.transitionDelay = `${i * 55}ms`;
    });
  }
  initialRender = false;

  // "Showing X of Y" text update.
  const total = lectures.length;
  const shown = filtered.length;
  resultsCount.textContent =
    shown === total
      ? `Showing all ${total} lectures`
      : `Showing ${shown} of ${total} lectures`;

  // Kuch na mile to empty box dikhao aur list chhupao.
  emptyState.classList.toggle('hidden', shown > 0);
  lectureList.classList.toggle('hidden', shown === 0);
}


/* =========================================================================
   8. RESET  (search + saare filters khaali kar do)
   ========================================================================= */

function clearAllFilters() {
  searchInput.value = '';
  filterWeek.value = '';
  filterDate.value = '';
  filterTopic.value = '';
  renderLectures();
}


/* =========================================================================
   9. ACCORDION  (Course Outline ke collapsible panels)
   ========================================================================= */

function initAccordion() {
  const triggers = document.querySelectorAll('.accordion-trigger');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      // Abhi khula hai ya band?
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      if (!panel) return;

      // Toggle: open <-> close.
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      trigger.closest('.accordion-item')?.classList.toggle('accordion-item--open', !expanded);
    });
  });
}


/* =========================================================================
   10. INIT  (sab kuch shuru karta hai jab page load hota hai)
   ========================================================================= */

function init() {
  // Footer ka year automatically set karo.
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Event listeners — search ya koi filter badle to list dobara render ho.
  searchInput.addEventListener('input', renderLectures);
  filterWeek.addEventListener('change', renderLectures);
  filterDate.addEventListener('change', renderLectures);
  filterTopic.addEventListener('change', renderLectures);
  clearFiltersBtn.addEventListener('click', clearAllFilters);

  // Pehli baar sab build karo.
  populateFilterOptions();
  renderLectures();
  initAccordion();

  // Animations setup (function neeche define hai — hoisting se chal jata hai).
  initAnimations();
}

// Jab HTML poori tarah load ho jaye, tab init() chalao.
document.addEventListener('DOMContentLoaded', init);


/* =========================================================================
   11. ANIMATIONS  (jaan-boojh kar SABSE NEECHE, alag section)
   -------------------------------------------------------------------------
   Scroll par elements ko "reveal" (fade + slide up) karte hain.
   IntersectionObserver dekhta hai ke element screen mein aaya ya nahi —
   andar aaye to animate in, bahar jaye to reset (is liye scroll par repeat).
   ========================================================================= */

// User ne agar system mein "reduce motion" set kiya ho to animations band.
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Shared observer: 'is-visible' class ko element ke screen mein hone par
// toggle karta hai. (Agar observer support na ho ya motion reduce ho to null.)
const revealObserver =
  'IntersectionObserver' in window && !REDUCED_MOTION
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('is-visible', entry.isIntersecting);
          });
        },
        { threshold: 0.12 }
      )
    : null;

// HTML/JS mein jin elements par class="reveal" hai unhe observer se jodo.
function initAnimations() {
  const targets = document.querySelectorAll('.reveal');

  // Fallback: agar animation possible nahi to sab turant dikha do.
  if (!revealObserver) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el) => revealObserver.observe(el));
}
