// ================================================================
// SMART PARKING - DRIVER DASHBOARD JAVASCRIPT
// ================================================================

// Page Navigation
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()

    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"))
    link.classList.add("active")

    document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"))

    const pageName = link.getAttribute("data-page")
    document.getElementById(pageName).classList.add("active")
  })
})

// Tab Switching for Reservations
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"))
    this.classList.add("active")
    console.log("[v0] Reservation filter:", this.getAttribute("data-filter"))
  })
})

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Driver dashboard initialized")
})
