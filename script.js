(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const dateInput = document.getElementById("dateInput");
  if (dateInput) {
    const today = new Date();
    const iso = today.toISOString().split("T")[0];
    dateInput.min = iso;
    dateInput.value = iso;
  }

  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileNav.hasAttribute("hidden");
      if (isHidden) {
        mobileNav.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const fromInput = document.getElementById("fromInput");
  const toInput = document.getElementById("toInput");
  const swapBtn = document.getElementById("swapBtn");
  const seatsInput = document.getElementById("seatsInput");
  const searchForm = document.getElementById("busSearchForm");
  const resultsPanel = document.getElementById("resultsPanel");
  const resultsTitle = document.getElementById("resultsTitle");
  const resultsMeta = document.getElementById("resultsMeta");
  const resultsList = document.getElementById("resultsList");

  if (swapBtn && fromInput && toInput) {
    swapBtn.addEventListener("click", () => {
      const prevFrom = fromInput.value;
      fromInput.value = toInput.value;
      toInput.value = prevFrom;
    });
  }

  const sampleCoaches = [
    { operator: "BlueLine Express", type: "Volvo 9600 Multi-Axle AC Sleeper", depart: "21:30", arrive: "04:15", duration: "6h 45m", fare: 649, seats: 14 },
    { operator: "Navigo Intercity", type: "Scania AC Semi-Sleeper (2+2)", depart: "22:15", arrive: "04:45", duration: "6h 30m", fare: 549, seats: 9 },
    { operator: "Midnight Cruiser", type: "AC Sleeper (2+1) • Live GPS", depart: "23:00", arrive: "05:30", duration: "6h 30m", fare: 749, seats: 6 }
  ];

  function renderResults(from, to, date, seats) {
    if (!resultsPanel || !resultsTitle || !resultsMeta || !resultsList) return;

    resultsTitle.textContent = `${from} → ${to}`;
    resultsMeta.textContent = `${date} • ${seats} ${Number(seats) === 1 ? "Seat" : "Seats"}`;
    resultsList.innerHTML = sampleCoaches
      .map((coach) => {
        const totalFare = coach.fare * Number(seats || 1);
        return `
          <div class="bus-row">
            <div>
              <div class="bus-operator">${coach.operator}</div>
              <div class="bus-type">${coach.type}</div>
            </div>
            <div class="bus-time">
              <strong>${coach.depart} &rarr; ${coach.arrive}</strong>
              <span>Duration: ${coach.duration}</span>
            </div>
            <div class="bus-seats">${coach.seats} seats available</div>
            <div class="bus-fare">
              <strong>&#8377;${totalFare}</strong>
              <small>Total for ${seats}</small>
            </div>
          </div>
        `;
      })
      .join("");

    resultsPanel.removeAttribute("hidden");
    resultsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const from = (fromInput?.value || "").trim();
      const to = (toInput?.value || "").trim();
      const date = dateInput?.value || "";
      const seats = seatsInput?.value || "1";
      if (!from || !to) return;
      renderResults(from, to, date, seats);
    });
  }

  document.querySelectorAll(".chip, .route-card").forEach((el) => {
    el.addEventListener("click", () => {
      const from = el.getAttribute("data-from");
      const to = el.getAttribute("data-to");
      if (from && to && fromInput && toInput) {
        fromInput.value = from;
        toInput.value = to;
        renderResults(from, to, dateInput?.value || "", seatsInput?.value || "1");
      }
    });
  });

  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterFeedback = document.getElementById("newsletterFeedback");
  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      if (!email) return;
      newsletterFeedback.textContent = `Thanks! ${email} is subscribed for searchbuss.com route updates.`;
      newsletterForm.reset();
    });
  }
})();
