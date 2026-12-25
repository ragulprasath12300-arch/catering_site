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

// Automatically select service when customer clicks Enquire
document.querySelectorAll("[data-service]").forEach(button => {
  button.addEventListener("click", () => {
    const service = button.dataset.service;
    const serviceSelect = document.querySelector('[name="services"]');

    if (serviceSelect) {
      const matchingOption = [...serviceSelect.options].find(option =>
        option.text.toLowerCase().includes(service.toLowerCase())
      );

      if (matchingOption) {
        serviceSelect.value = matchingOption.value;
      }
    }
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