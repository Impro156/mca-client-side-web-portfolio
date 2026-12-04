// Q13 — check for blank username/password
document.getElementById("login").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("l-user");
  const pass = document.getElementById("l-pass");
  const msg = document.getElementById("l-msg");
  const u = user.value.trim(), p = pass.value;

  if (u === "" && p === "") {
    msg.className = "msg-error"; msg.textContent = "Username and password cannot be blank."; user.focus();
  } else if (u === "") {
    msg.className = "msg-error"; msg.textContent = "Please enter your username."; user.focus();
  } else if (p === "") {
    msg.className = "msg-error"; msg.textContent = "Please enter your password."; pass.focus();
  } else {
    msg.className = "msg-ok"; msg.textContent = "Both fields are filled. Welcome, " + u + "!";
  }
});
