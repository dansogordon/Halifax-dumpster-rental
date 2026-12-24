"use strict";
const form = document.getElementById("quoteForm");
const result = document.getElementById("quoteResult");
const summary = document.getElementById("summary");
const delivery = document.getElementById("delivery");
const contact = document.getElementById("contact");
const error = document.getElementById("formError");
const btn = document.getElementById("submitQuote");
const today = new Date();
delivery.min = [today.getFullYear(), String(today.getMonth()+1).padStart(2,"0"), String(today.getDate()).padStart(2,"0")].join("-");
document.getElementById("year").textContent = Math.max(2027, today.getFullYear());
document.querySelectorAll("[data-size]").forEach(el => el.addEventListener("click", () => {document.getElementById("size").value = el.dataset.size;}));
document.querySelectorAll("[data-area]").forEach(el => el.addEventListener("click", () => {document.getElementById("area").value = el.dataset.area;}));
contact.addEventListener("input", () => contact.setCustomValidity(""));
form.addEventListener("submit", async event => {
  event.preventDefault();
  if (btn.disabled) return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    error.textContent = "Open https://halifaxdumpsterrental.ca before submitting your information.";
    error.hidden = false;
    return;
  }
  const value = contact.value.trim();
  const digits = value.replace(/[^0-9]/g, "");
  const validPhone = /^[+()0-9 .-]+$/.test(value) && (digits.length === 10 || (digits.length === 11 && digits.startsWith("1")));
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  contact.setCustomValidity(validPhone || validEmail ? "" : "Enter a valid Canadian phone number or email address.");
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  error.hidden = true;
  error.textContent = "";
  btn.disabled = true;
  btn.textContent = "Sending your request…";
  form.setAttribute("aria-busy", "true");
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: {"Accept": "application/json"},
      body: data
    });
    if (!response.ok) {
      let message = "We could not send your request. Please try again, or call 902-233-4951.";
      if (response.status === 429) message = "Too many submissions. Please wait and try again, or call 902-233-4951.";
      throw new Error(message);
    }
    summary.textContent = data.get("project") + " in " + data.get("area") + " · " + data.get("size") + " · " + (data.get("date") || "Flexible delivery date") + ".";
    form.hidden = true;
    result.hidden = false;
    result.focus({preventScroll:true});
    result.scrollIntoView({block:"nearest",behavior:"smooth"});
    form.reset();
  } catch (e) {
    error.textContent = e instanceof Error && (e.message.startsWith("We could not") || e.message.startsWith("Too many")) ? e.message : "We could not confirm whether your request was received. Please call 902-233-4951 if you need assistance.";
    error.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = "Request my free quote";
    form.removeAttribute("aria-busy");
  }
});
document.getElementById("newRequest").addEventListener("click", () => {
  result.hidden = true;
  form.hidden = false;
  document.getElementById("area").focus();
});
