// ================================================================
// SMART PARKING - PARKING MANAGER DASHBOARD JAVASCRIPT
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

    const title = link.querySelector(".nav-text").textContent
    document.querySelector(".page-title").textContent = title
  })
})

// Parking Space Click Handler
document.querySelectorAll(".space").forEach((space) => {
  space.addEventListener("click", function () {
    const spaceId = this.getAttribute("data-space")
    console.log("[v0] Space clicked:", spaceId)
  })
})

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Manager dashboard initialized")
})
