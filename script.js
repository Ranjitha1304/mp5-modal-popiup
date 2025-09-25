document.getElementById("userForm").addEventListener("submit", function(e) {
   e.preventDefault();  // e → the event object. It contains information about the form submission event.
                        // Stops the form from doing its default behavior.
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  document.getElementById("output").innerHTML = `
    <div class="alert alert-info mt-3">
      <strong>Name:</strong> ${name} <br>
      <strong>Email:</strong> ${email}
    </div>
  `;

  // Close modal after submit
  let modal = bootstrap.Modal.getInstance(document.getElementById('myModal'));  // getInstance() → converts HTML element → Bootstrap object.
  modal.hide();

  // Reset form
  this.reset();
});
