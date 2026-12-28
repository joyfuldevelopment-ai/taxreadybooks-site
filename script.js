// TaxReady Books application form
//
// TODO (Pri): paste your form endpoint between the quotes below.
// Create a free form at https://formspree.io (or https://tally.so),
// copy the endpoint URL it gives you, and replace the empty string.
// Example: const FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
// Until an endpoint is pasted, the form shows a fallback message
// directing people to hello@gettaxreadybooks.com.
const FORM_ENDPOINT = "https://formspree.io/f/xjyrlgvj";

const form = document.getElementById("apply-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    status.textContent = "Please fill in the required fields so I can reply with next steps.";
    form.reportValidity();
    return;
  }

  if (!FORM_ENDPOINT) {
    status.innerHTML =
      'The application form is not connected yet. Please email your details to ' +
      '<a href="mailto:hello@gettaxreadybooks.com">hello@gettaxreadybooks.com</a> ' +
      "and I will reply with next steps.";
    return;
  }

  status.textContent = "Sending...";

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });

    if (response.ok) {
      form.reset();
      status.textContent =
        "Thank you, your application is in. I will reply by email with next steps and payment details for the diagnostic.";
    } else {
      status.innerHTML =
        'Something went wrong sending the form. Please email ' +
        '<a href="mailto:hello@gettaxreadybooks.com">hello@gettaxreadybooks.com</a> instead.';
    }
  } catch (error) {
    status.innerHTML =
      'Something went wrong sending the form. Please email ' +
      '<a href="mailto:hello@gettaxreadybooks.com">hello@gettaxreadybooks.com</a> instead.';
  }
});
