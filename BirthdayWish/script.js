function checkName() {
  const name = document.getElementById("nameInput").value.trim().toLowerCase();
  const errorMsg = document.getElementById("errorMsg");

  if (name === "sonu") {
    window.location.href = "wish.html";
  } else {
    errorMsg.textContent = "Oops! That's not the name I'm looking for ❤️";
  }
}

function nextPage(page) {
  window.location.href = page;
}
