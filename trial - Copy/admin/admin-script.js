// ================================================================
// SMART PARKING - ADMIN DASHBOARD JAVASCRIPT
// ================================================================

// Page Navigation
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()

    // Remove active class from all links
    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"))

    // Add active class to clicked link
    link.classList.add("active")

    // Hide all pages
    document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"))

    // Show selected page
    const pageName = link.getAttribute("data-page")
    document.getElementById(pageName).classList.add("active")

    // Update page title
    const title = link.querySelector(".nav-text").textContent
    document.querySelector(".page-title").textContent = title
  })
})

// Initialize page on load
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Admin dashboard initialized")
})
