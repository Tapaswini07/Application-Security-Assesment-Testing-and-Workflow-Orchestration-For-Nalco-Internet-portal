// ========== SLIDESHOW FUNCTION ==========
let currentSlide = 0;
let paused = false;
const slides = ["sl4.jpg", "sl8.jpg", "sl5.jpg", "s7.jpg", "s16.jpg"];
const slideshowContainer = document.querySelector(".slider-img");
const slideBtns = document.querySelectorAll(".slide-btn");
const pauseBtn = document.querySelector(".pause-btn");

function showSlide(index) {
  if (slideshowContainer) {
    slideshowContainer.src = slides[index];
    slideBtns.forEach((btn, i) => btn.classList.toggle('active', i === index));
  }
}

function startSlideshow() {
  showSlide(currentSlide);
  setInterval(() => {
    if (!paused) {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }
  }, 4000);
  slideBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      currentSlide = i;
      showSlide(currentSlide);
    });
  });
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.textContent = paused ? "Play" : "Pause";
    });
  }
}

// ========== ACCORDION FUNCTIONALITY ==========
function setupAccordion() {
  const detailsList = document.querySelectorAll(".right-box details");
  detailsList.forEach((details) => {
    details.addEventListener("toggle", () => {
      if (details.open) {
        detailsList.forEach((other) => {
          if (other !== details) other.open = false;
        });
      }
    });
  });
}

// ========== FORCE FULLPAGE NO SCROLL ==========
function enforceFullPageLayout() {
  document.body.style.margin = "0";
  document.body.style.padding = "0";
  document.body.style.overflow = "hidden";
  document.documentElement.style.height = "100%";
  document.body.style.height = "100%";
  const mainWrapper = document.querySelector(".main-wrapper");
  if (mainWrapper) {
    mainWrapper.style.height = "100vh";
    mainWrapper.style.overflow = "hidden";
  }
}

// ========== CALENDAR FUNCTIONALITY ==========
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

let currentDate = new Date();

function renderCalendar() {
  const calendarBody = document.getElementById('calendar-body');
  const monthYear = document.getElementById('month-year');
  calendarBody.innerHTML = '';

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  monthYear.innerText = `${months[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let html = '<table class="calendar">';
  html += '<tr><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr>';

  let date = 1;
  for (let i = 0; i < 6; i++) {
    let row = '<tr>';
    for (let j = 0; j < 7; j++) {
      if (i === 0 && j < firstDay) {
        row += '<td></td>';
      } else if (date > daysInMonth) {
        row += '<td></td>';
      } else {
        row += `<td>${date}</td>`;
        date++;
      }
    }
    row += '</tr>';
    html += row;
    if (date > daysInMonth) break;
  }

  html += '</table>';
  calendarBody.innerHTML = html;
}

function nextMonth() {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
}

function prevMonth() {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
}

// ========== BIRTHDAY SCROLLER ==========
const birthdays = [
  { name: 'Mr. Akash Kumar', designation: 'General Manager', date: 'May 3', img: 'https://via.placeholder.com/70?text=Akash' },
  { name: 'Mrs. Ahana Pradhan', designation: 'Assistant Manager', date: 'May 10', img: 'https://via.placeholder.com/70?text=Ahana' },
  { name: 'Miss Shanaya Singhania', designation: 'Deputy Manager', date: 'May 17', img: 'https://via.placeholder.com/70?text=Shanaya' },
  { name: 'Mrs. Sharmila Naidu', designation: 'Manager', date: 'May 24', img: 'https://via.placeholder.com/70?text=Sharmila' }
];

const birthdayWrapper = document.getElementById('birthdayWrapper');

birthdays.forEach(person => {
  const item = document.createElement('div');
  item.classList.add('birthday-item');
  item.innerHTML = `
    <img src="${person.img}" alt="${person.name}">
    <div class="birthday-info">
      <div class="name">${person.name}</div>
      <div class="designation">${person.designation}</div>
      <div class="date">Birthday: ${person.date}</div>
    </div>
  `;
  birthdayWrapper.appendChild(item);
});

let birthdayIndex = 0;
function scrollToNextBirthday() {
  birthdayIndex = (birthdayIndex + 1) % birthdays.length;
  const offset = birthdayIndex * 150;
  birthdayWrapper.style.transform = `translateY(-${offset}px)`;
}
setInterval(scrollToNextBirthday, 3000);

// ========== SUPERANNUATING SCROLLER ==========
const superannuating = [
  { name: 'Mr. Atish Kumar', designation: 'HRD-TRG CORPORATE', img: 'https://via.placeholder.com/70?text=Akash' },
  { name: 'Mrs. Riba Paikray', designation: 'ELECTRICL MINES', img: 'https://via.placeholder.com/70?text=Ahana' },
  { name: 'Mr. Shiba Pradhan', designation: 'MECH-DUMPER MINES', img: 'https://via.placeholder.com/70?text=Shanaya' },
  { name: 'Mrs. Noor Maheswari', designation: 'GM(O&M)OFFICE SMELTER', img: 'https://via.placeholder.com/70?text=Sharmila' }
];

const superannuatingWrapper = document.getElementById('superannuating-Wrapper');

superannuating.forEach(person => {
  const item = document.createElement('div');
  item.classList.add('superannuating-item');
  item.innerHTML = `
    <img src="${person.img}" alt="${person.name}">
    <div class="superannuating-info">
      <div class="name">${person.name}</div>
      <div class="designation">${person.designation}</div>
    </div>
  `;
  superannuatingWrapper.appendChild(item);
});

let superannuatingIndex = 0;
function scrollToNextSuperannuating() {
  superannuatingIndex = (superannuatingIndex + 1) % superannuating.length;
  const offset = superannuatingIndex * 150;
  superannuatingWrapper.style.transform = `translateY(-${offset}px)`;
}
setInterval(scrollToNextSuperannuating, 3000);

// ========== INITIALIZE ALL ON DOMContentLoaded ==========
document.addEventListener("DOMContentLoaded", () => {
  startSlideshow();
  setupAccordion();
  renderCalendar();
  enforceFullPageLayout();
});

