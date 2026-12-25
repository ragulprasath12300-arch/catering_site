const WHATSAPP_NUMBER = "919626105262";

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

function setMenuOpen(open) {
  nav.classList.toggle("show", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menu.addEventListener("click", () => {
  setMenuOpen(!nav.classList.contains("show"));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("show")) {
    setMenuOpen(false);
    menu.focus();
  }
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
  });
});

// Carry the selected occasion or price-list service into the enquiry form.
const serviceSelect = document.querySelector('[name="services"]');
const eventSelect = document.querySelector('[name="type"]');
const enquiryContext = document.getElementById("enquiry-context");
const eventTypes = {
  "Wedding Catering": "Wedding",
  "Reception": "Reception",
  "Engagement": "Engagement",
  "Birthday Party": "Birthday Party",
  "Family Function": "Family Function",
  "Corporate Event": "Corporate Event"
};

function selectService(value) {
  serviceSelect.querySelectorAll("[data-enquiry-option]").forEach(option => option.remove());
  const existing = [...serviceSelect.options].find(option => option.value === value);
  if (existing) {
    serviceSelect.value = value;
  } else {
    const option = new Option(value, value, true, true);
    option.dataset.enquiryOption = "true";
    serviceSelect.add(option);
  }
}

document.querySelectorAll("[data-service]").forEach(control => {
  control.addEventListener("click", event => {
    event.preventDefault();
    const service = control.dataset.service;
    const eventType = eventTypes[service];
    if (eventType) {
      eventSelect.value = eventType;
      selectService("Catering");
    } else {
      selectService(service);
    }
    enquiryContext.textContent = "Enquiring about " + service;
    enquiryContext.hidden = false;
    location.hash = "booking";
    document.getElementById("booking").scrollIntoView();
    document.getElementById("booking-title").focus({ preventScroll: true });
  });
});

// Booking form
const form = document.getElementById("bookingForm");
const status = document.getElementById("status");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const data = new FormData(form);

  const name = data.get("name").trim();
  const mobile = data.get("mobile").trim();
  const type = data.get("type");
  const date = data.get("date");
  const location = data.get("location").trim();
  const guests = data.get("guests") || "Not specified";
  const services = data.get("services");
  const message = data.get("message") || "None";

  if (!/^[6-9][0-9]{9}$/.test(mobile)) {
    status.textContent = "Please enter a valid 10-digit mobile number.";
    return;
  }

  const formattedDate = new Date(date + "T00:00:00")
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });

  const whatsappMessage =
`*NEW EVENT BOOKING ENQUIRY*

Business: Muthu Lakshmi Catering Service & Events

Customer Name: ${name}
Mobile Number: ${mobile}

Event Type: ${type}
Event Date: ${formattedDate}
Event Location: ${location}
Expected Guests: ${guests}

Services Required: ${services}

Additional Requirements:
${message}

Please contact me regarding this booking.

Thank you!`;

  const whatsappURL =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(whatsappMessage);

  status.textContent = "Opening WhatsApp...";

  window.open(whatsappURL, "_blank");
});

// Set minimum event date to today
const dateInput = document.querySelector('[name="date"]');

const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;