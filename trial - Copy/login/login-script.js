// ============================================================================
// SMART PARKING - LOGIN PAGE SCRIPTS
// ============================================================================

// State Management
let currentRole = "driver"

// DOM Elements
const roleButtons = document.querySelectorAll(".role-tab")
const loginForm = document.getElementById("loginForm")
const emailInput = document.getElementById("email")
const passwordInput = document.getElementById("password")
const passwordToggle = document.getElementById("passwordToggle")
const emailError = document.getElementById("emailError")
const passwordError = document.getElementById("passwordError")

// ============================================================================
// EVENT LISTENERS
// ============================================================================

// Role Tab Selection
roleButtons.forEach((button) => {
  button.addEventListener("click", handleRoleChange)
})

// Password Toggle
passwordToggle.addEventListener("click", handlePasswordToggle)

// Form Submission
loginForm.addEventListener("submit", handleLoginSubmit)

// Clear errors on input
emailInput.addEventListener("input", () => clearError(emailError))
passwordInput.addEventListener("input", () => clearError(passwordError))

// ============================================================================
// HANDLER FUNCTIONS
// ============================================================================

/**
 * Handle role tab selection
 */
function handleRoleChange(event) {
  const button = event.currentTarget
  const role = button.dataset.role

  // Remove active class from all tabs
  roleButtons.forEach((btn) => btn.classList.remove("active"))

  // Add active class to clicked tab
  button.classList.add("active")

  // Update current role
  currentRole = role

  // Clear form
  clearForm()
}

/**
 * Toggle password visibility
 */
function handlePasswordToggle() {
  const isPassword = passwordInput.type === "password"
  passwordInput.type = isPassword ? "text" : "password"
  passwordToggle.textContent = isPassword ? "🙈" : "👁"
}

/**
 * Handle login form submission
 */
function handleLoginSubmit(event) {
  event.preventDefault()

  // Clear previous errors
  clearError(emailError)
  clearError(passwordError)

  // Get form values
  const email = emailInput.value.trim()
  const password = passwordInput.value

  // Validate inputs
  let isValid = true

  if (!email) {
    showError(emailError, "Email is required")
    isValid = false
  } else if (!isValidEmail(email)) {
    showError(emailError, "Please enter a valid email")
    isValid = false
  }

  if (!password) {
    showError(passwordError, "Password is required")
    isValid = false
  } else if (password.length < 6) {
    showError(passwordError, "Password must be at least 6 characters")
    isValid = false
  }

  if (!isValid) return

  // Simulate login process
  simulateLogin(email, password)
}

/**
 * Simulate login and redirect
 */
function simulateLogin(email, password) {
  // Disable button
  const submitBtn = loginForm.querySelector(".btn-login")
  submitBtn.disabled = true
  submitBtn.textContent = "Signing In..."

  // Simulate API call
  setTimeout(() => {
    // Store login data in localStorage (for demo)
    const loginData = {
      email: email,
      role: currentRole,
      timestamp: new Date().toISOString(),
    }
    localStorage.setItem("userLogin", JSON.stringify(loginData))

    // Redirect to appropriate dashboard
    const dashboardUrls = {
      driver: "./driver/driver-dashboard.html",
      manager: "./parking-manager/manager-dashboard.html",
      admin: "./admin/index.html",
    }

    window.location.href = dashboardUrls[currentRole]
  }, 1500)
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Show error message
 */
function showError(element, message) {
  element.textContent = message
  element.classList.add("show")
}

/**
 * Clear error message
 */
function clearError(element) {
  element.textContent = ""
  element.classList.remove("show")
}

/**
 * Clear form
 */
function clearForm() {
  loginForm.reset()
  clearError(emailError)
  clearError(passwordError)
}

// ============================================================================
// INITIALIZATION
// ============================================================================

// Set initial active tab
document.querySelector('[data-role="driver"]').classList.add("active")

console.log("[v0] Login page initialized successfully")
