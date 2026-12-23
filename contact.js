const sendMessageButton = document.getElementById("sendMessageButton");

sendMessageButton?.addEventListener("click", async () => {
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const subject = document.getElementById("cSubject").value.trim();
  const message = document.getElementById("cMsg").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in your name, email, and message.");
    return;
  }

  sendMessageButton.disabled = true;
  sendMessageButton.textContent = "Sending...";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        "Origin": window.location.origin
      },
      body: JSON.stringify({ name, email, subject, message })
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || "Could not send your message.");
    }
    const successMessage = document.getElementById("successMsg");
    successMessage.style.display = "block";
    ["cName", "cEmail", "cSubject", "cMsg"].forEach((id) => {
      document.getElementById(id).value = "";
    });
  } catch (error) {
    alert(error.message);
  } finally {
    sendMessageButton.disabled = false;
    sendMessageButton.textContent = "📨 Send Message";
  }
});
