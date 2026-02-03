document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("sendBtn").addEventListener("click", send);

  // NEW: Enter key support
  document.getElementById("msg").addEventListener("keydown", (e) => {
    if (e.key === "Enter") send();
  });
});

async function send() {
  const input = document.getElementById("msg");
  const message = input.value.trim();
  if (!message) return;

  const chatBox = document.getElementById("chat");

  // EXISTING USER MESSAGE (unchanged)
  const userMsg = document.createElement("div");
  userMsg.innerHTML = `<b>You:</b> ${message}`;
  chatBox.appendChild(userMsg);

  // NEW: typing indicator
  const typing = document.createElement("div");
  typing.innerHTML = `<b>Bot:</b> typing...`;
  chatBox.appendChild(typing);

  chatBox.scrollTop = chatBox.scrollHeight;
  input.value = "";

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    // NEW: replace typing indicator
    typing.innerHTML = `<b>Bot:</b> ${data.reply}`;

  } catch (error) {
    typing.innerHTML = `<b>Bot:</b> Error connecting to server`;
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}
