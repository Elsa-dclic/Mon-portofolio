// Validation simple du formulaire
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Veuillez remplir tous les champs !");
  } else {
    alert("Merci " + name + "! Votre message a été envoyé.");
    this.reset();
  }
});
