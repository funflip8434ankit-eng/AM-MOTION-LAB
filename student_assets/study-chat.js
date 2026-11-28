(function () {
  if (!window.AMML) return;

  var history = [];
  var params = new URLSearchParams(location.search);
  var courseId = params.get("course") || "";
  var wrapper = document.createElement("aside");
  wrapper.className = "study-chat";
  wrapper.innerHTML = [
    '<div class="study-chat__actions">',
    '<a class="study-chat__whatsapp" href="https://wa.me/918434959801" target="_blank" rel="noopener noreferrer" aria-label="Chat with AM Motion Lab on WhatsApp">',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L0 24l6.5-1.7a11.8 11.8 0 0 0 5.6 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.1 21.7c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.9 1 1-3.8-.3-.4a9.8 9.8 0 1 1 8.7 4.8Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.8-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.4 4.8.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg><span>WhatsApp</span>',
    '</a>',
    '<button class="study-chat__launcher" type="button" aria-expanded="false" aria-controls="study-chat-panel">',
    '<span aria-hidden="true">✦</span> Study Q&amp;A',
    '</button>',
    '</div>',
    '<section class="study-chat__panel" id="study-chat-panel" role="dialog" aria-label="AM Motion Lab study assistant" hidden>',
    '  <header class="study-chat__header"><div><strong>Study assistant</strong><small>Ask about course topics</small></div><button class="study-chat__close" type="button" aria-label="Close study assistant">×</button></header>',
    '  <div class="study-chat__messages" aria-live="polite" aria-relevant="additions">',
    '    <p class="study-chat__bubble study-chat__bubble--assistant">Ask a question about your studies. Answers use the course outline and may not always be correct. Your question is sent to Google Gemini; please do not include personal or payment details.</p>',
    '  </div>',
    '  <form class="study-chat__form"><label class="study-chat__sr-only" for="study-chat-question">Your study question</label><textarea id="study-chat-question" maxlength="1200" rows="2" placeholder="Type your study question…" required></textarea><button type="submit">Send</button></form>',
    '</section>',
  ].join("");
  document.body.appendChild(wrapper);

  var launcher = wrapper.querySelector(".study-chat__launcher");
  var panel = wrapper.querySelector(".study-chat__panel");
  var close = wrapper.querySelector(".study-chat__close");
  var messages = wrapper.querySelector(".study-chat__messages");
  var form = wrapper.querySelector(".study-chat__form");
  var input = wrapper.querySelector("textarea");
  var send = form.querySelector("button[type=submit]");

  function setOpen(open) {
    panel.hidden = !open;
    launcher.setAttribute("aria-expanded", String(open));
    if (open) input.focus();
    else launcher.focus();
  }

  function addBubble(text, role) {
    var bubble = document.createElement("p");
    bubble.className = "study-chat__bubble study-chat__bubble--" + role;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  launcher.addEventListener("click", function () { setOpen(panel.hidden); });
  close.addEventListener("click", function () { setOpen(false); });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    var question = input.value.trim();
    if (question.length < 2 || send.disabled) return;

    var previousHistory = history.slice(-8);
    addBubble(question, "user");
    input.value = "";
    if (!AMML.getToken()) {
      var loginBubble = addBubble("Please sign in to use Study Q&A.", "assistant");
      var loginLink = document.createElement("a");
      loginLink.href = (location.pathname.indexOf("/student/") >= 0 ? "" : "student/") + "login.html";
      loginLink.textContent = "Sign in to AM Motion Lab";
      loginBubble.appendChild(document.createElement("br"));
      loginBubble.appendChild(loginLink);
      return;
    }
    input.disabled = true;
    send.disabled = true;
    send.textContent = "…";
    var pending = addBubble("Thinking…", "assistant");

    try {
      var result = await AMML.api("/api/study/ask", {
        method: "POST",
        body: { question: question, courseId: courseId, history: previousHistory },
      });
      pending.textContent = result.answer;
      if (history.length < 24) history.push({ role: "user", text: question }, { role: "model", text: result.answer });
    } catch (error) {
      pending.textContent = error.message || "The study assistant is temporarily unavailable. Please try again later.";
    } finally {
      input.disabled = false;
      send.disabled = false;
      send.textContent = "Send";
      input.focus();
      messages.scrollTop = messages.scrollHeight;
    }
  });
})();
