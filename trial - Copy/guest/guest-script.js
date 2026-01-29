// ================================================================
// SMART PARKING - GUEST LANDING PAGE JAVASCRIPT
// ================================================================

// Navigation smooth scrolling
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()

    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"))
    link.classList.add("active")

    const sectionId = link.getAttribute("href").slice(1)
    const section = document.getElementById(sectionId)

    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  })
})

// CTA Button
document.querySelector(".btn-cta").addEventListener("click", () => {
  console.log("[v0] User clicked Get Started")
  document.getElementById("locations").scrollIntoView({ behavior: "smooth" })
})

// Contact Form
document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault()
  console.log("[v0] Contact form submitted")
  alert("Thank you for your message. We will contact you soon!")
  e.target.reset()
})

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Guest landing page initialized")
})
