// Navigation
const menuBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");
if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => navMenu.classList.toggle("active"));
}

// Active navigation item
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) link.classList.add("active");
});

// Optional theme toggle (present on some versions of the home page)
const themeBtn = document.getElementById("theme-toggle");
if (themeBtn) {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️";
  }
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const dark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", dark ? "dark" : "light");
    themeBtn.textContent = dark ? "☀️" : "🌙";
  });
}

// Contact form: open the visitor's email application with the enquiry prepared.
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const phone = document.getElementById("phone")?.value.trim() || "";
    const subject = document.getElementById("subject")?.value.trim() || "Website enquiry";
    const message = document.getElementById("message")?.value.trim() || "";
    if (!name || !email || !subject || !message) {
      alert("Please complete your name, email, subject and message.");
      return;
    }
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
    window.location.href = `mailto:besthunkdelhi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// Simple on-page contact assistant
const chatIcon = document.getElementById("chat-icon");
const chatBox = document.getElementById("chat-box");
if (chatIcon && chatBox) {
  chatIcon.addEventListener("click", () => {
    chatBox.style.display = chatBox.style.display === "block" ? "none" : "block";
  });
}
const sendBtn = document.getElementById("send-btn");
if (sendBtn) {
  sendBtn.addEventListener("click", () => {
    const input = document.getElementById("user-input");
    const body = document.getElementById("chat-body");
    if (!input || !body) return;
    const message = input.value.trim();
    if (!message) return;
    const userLine = document.createElement("p");
    const userLabel = document.createElement("strong");
    userLabel.textContent = "You: ";
    userLine.append(userLabel, document.createTextNode(message));
    body.appendChild(userLine);

    const lower = message.toLowerCase();
    let reply = "Please share your requirement through the Contact page or email besthunkdelhi@gmail.com.";
    if (lower.includes("service") || lower.includes("what do you")) {
      reply = "Services include website design and development, SEO, social media marketing, Google Ads, content marketing and branding.";
    } else if (lower.includes("price") || lower.includes("cost") || lower.includes("quote")) {
      reply = "Project pricing depends on the scope and requirements. Please send your details for a suitable quotation.";
    } else if (lower.includes("contact") || lower.includes("phone") || lower.includes("email")) {
      reply = "Call +91-8750875203 or email besthunkdelhi@gmail.com.";
    } else if (lower.includes("location") || lower.includes("address")) {
      reply = "Based in Noida Sector 15, Uttar Pradesh, India.";
    } else if (lower.includes("hello") || lower.includes("hi")) {
      reply = "Hello! Thanks for visiting. How can I help with your digital requirements?";
    }
    const botLine = document.createElement("p");
    const botLabel = document.createElement("strong");
    botLabel.textContent = "Assistant: ";
    botLine.append(botLabel, document.createTextNode(reply));
    body.appendChild(botLine);
    input.value = "";
    body.scrollTop = body.scrollHeight;
  });
}
const input = document.getElementById("user-input");
if (input) input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") sendBtn?.click();
});

// Back-to-top control
const topBtn = document.createElement("button");
topBtn.type = "button";
topBtn.textContent = "↑";
topBtn.id = "topBtn";
topBtn.setAttribute("aria-label", "Back to top");
Object.assign(topBtn.style, {
  position: "fixed", bottom: "24px", right: "20px", padding: "10px 15px",
  fontSize: "20px", display: "none", cursor: "pointer", border: "none",
  borderRadius: "50%", background: "#254362", color: "#fff", zIndex: "999"
});
document.body.appendChild(topBtn);
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Welcome notice
const toast = document.getElementById("toast");
if (toast) {
  window.setTimeout(() => { toast.style.display = "block"; }, 1200);
  window.setTimeout(() => { toast.style.display = "none"; }, 5000);
}
