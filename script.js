const invitation = {
  eventName: "Masa's Graduation Party",
  title: "Masa's Graduation Party",
  date: "Saturday, 14 September 2026",
  time: "7:30 PM onwards",
  dressCode: "Champagne, ivory, black, or elegant evening wear",
  venue: "The Pearl Garden Lounge",
  address: "Jumeirah Beach Road, Dubai, United Arab Emirates",
  mapQuery: "Jumeirah Beach Road Dubai",
  whatsappNumber: "971500000000",
  rsvpMessage:
    "Hello, I would like to confirm my attendance for Masa's Graduation Party.",
  declineMessage:
    "Hello, thank you for inviting me to Masa's Graduation Party. Unfortunately, I cannot attend.",
};

const body = document.body;
const loader = document.querySelector(".loader");
const soundToggle = document.querySelector(".sound-toggle");
let audioContext;
let masterGain;
let oscillator;
let isPlaying = false;

body.classList.add("is-loading");
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo({ top: 0, left: 0, behavior: "instant" });

const openInvitation = () => {
  setTimeout(() => {
    body.classList.remove("is-loading");
    loader.classList.add("is-hidden");
    revealVisibleItems();
  }, 1100);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", openInvitation, { once: true });
} else {
  openInvitation();
}

function applyInvitationData() {
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(invitation.mapQuery)}`;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(invitation.mapQuery)}&output=embed`;
  const rsvpUrl = `https://wa.me/${invitation.whatsappNumber}?text=${encodeURIComponent(
    invitation.rsvpMessage
  )}`;
  const declineUrl = `https://wa.me/${invitation.whatsappNumber}?text=${encodeURIComponent(
    invitation.declineMessage
  )}`;

  document.title = `${invitation.title} | Invitation`;
  document.querySelector("[data-event-name]").textContent = invitation.eventName;
  document.querySelector("[data-event-date]").textContent = invitation.date;
  document.querySelector("[data-event-time]").textContent = invitation.time;
  document.querySelector("[data-dress-code]").textContent = invitation.dressCode;
  document.querySelector("[data-venue-name]").textContent = invitation.venue;
  document.querySelector("[data-address]").textContent = invitation.address;
  document.querySelector("[data-map-link]").href = mapUrl;
  document.querySelector("[data-rsvp-link]").href = rsvpUrl;
  document.querySelector("[data-rsvp-decline-link]").href = declineUrl;
  document.querySelector(".map-frame iframe").src = embedUrl;
}

function revealVisibleItems() {
  document.querySelectorAll(".reveal").forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      item.classList.add("is-visible");
    }
  });
}

function initRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function startAmbientSound() {
  audioContext = audioContext || new AudioContext();
  masterGain = audioContext.createGain();
  oscillator = audioContext.createOscillator();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(196, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(246.94, audioContext.currentTime + 3);
  masterGain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.035, audioContext.currentTime + 1.6);

  oscillator.connect(masterGain);
  masterGain.connect(audioContext.destination);
  oscillator.start();
}

function stopAmbientSound() {
  if (!oscillator || !masterGain || !audioContext) return;

  masterGain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.6);
  oscillator.stop(audioContext.currentTime + 0.7);
  oscillator = null;
  masterGain = null;
}

soundToggle.addEventListener("click", async () => {
  isPlaying = !isPlaying;
  soundToggle.classList.toggle("is-playing", isPlaying);
  soundToggle.setAttribute("aria-label", isPlaying ? "Turn music off" : "Turn music on");

  if (isPlaying) {
    startAmbientSound();
    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }
  } else {
    stopAmbientSound();
  }
});

document.querySelector("[data-copy-link]").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const originalText = button.textContent;

  try {
    await navigator.clipboard.writeText(window.location.href);
    button.textContent = "Link Copied";
  } catch {
    button.textContent = "Copy Unavailable";
  }

  setTimeout(() => {
    button.textContent = originalText;
  }, 1800);
});

applyInvitationData();
initRevealObserver();
