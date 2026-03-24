const form = document.querySelector("#form");
const fullName = document.querySelector("#full-name");
const email = document.querySelector("#email");
const orderNo = document.querySelector("#order-no");
const productCode = document.querySelector("#product-code");
const quantity = document.querySelector("#quantity");
const complaintsGroup = document.querySelectorAll("#complaints-group input[type='checkbox']");
const complaintDescription = document.querySelector("#complaint-description");
const solutionsGroup = document.querySelectorAll("#solutions-group input[type='radio']");
const solutionDescription = document.querySelector("#solution-description");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const orderNoPattern = /^2024\d{6}$/;
const productCodePattern = /^[A-Za-z]{2}\d{2}-[A-Za-z]\d{3}-[A-Za-z]{2}\d$/;

function validateForm() {
  const validation = {};

  validation["full-name"] = fullName.value.trim().length > 0;

  validation["email"] = emailPattern.test(email.value.trim());

  validation["order-no"] = orderNoPattern.test(orderNo.value.trim());

  validation["product-code"] = productCodePattern.test(productCode.value.trim());

  validation["quantity"] = Number(quantity.value) > 0;

  validation["complaints-group"] = Array.from(complaintsGroup).some(cb => cb.checked);

  const otherComplaintChecked = document.querySelector("#other-complaint").checked;
  validation["complaint-description"] = !otherComplaintChecked || complaintDescription.value.trim().length >= 20;

  validation["solutions-group"] = Array.from(solutionsGroup).some(rb => rb.checked);

  const otherSolutionChecked = document.querySelector("#other-solution").checked;
  validation["solution-description"] = !otherSolutionChecked || solutionDescription.value.trim().length >= 20;

  return validation;
}

function isValid(validationObj) {
  return Object.values(validationObj).every(v => v === true);
}

function setBorder(element, valid) {
  if (element instanceof NodeList || element instanceof Array) {
    element.forEach(el => el.closest("fieldset").style.borderColor = valid ? "green" : "red");
  } else if (element.type === "checkbox" || element.type === "radio") {
    element.closest("fieldset").style.borderColor = valid ? "green" : "red";
  } else {
    element.style.borderColor = valid ? "green" : "red";
  }
}

[fullName, email, orderNo, productCode, quantity, complaintDescription, solutionDescription].forEach(el => {
  el.addEventListener("change", () => {
    const validation = validateForm();
    setBorder(el, validation[el.id]);
  });
});

[...complaintsGroup].forEach(cb => {
  cb.addEventListener("change", () => {
    const validation = validateForm();
    setBorder(complaintsGroup, validation["complaints-group"]);
  });
});

[...solutionsGroup].forEach(rb => {
  rb.addEventListener("change", () => {
    const validation = validateForm();
    setBorder(solutionsGroup, validation["solutions-group"]);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const validation = validateForm();

  setBorder(fullName, validation["full-name"]);
  setBorder(email, validation["email"]);
  setBorder(orderNo, validation["order-no"]);
  setBorder(productCode, validation["product-code"]);
  setBorder(quantity, validation["quantity"]);
  setBorder(complaintsGroup, validation["complaints-group"]);
  setBorder(complaintDescription, validation["complaint-description"]);
  setBorder(solutionsGroup, validation["solutions-group"]);
  setBorder(solutionDescription, validation["solution-description"]);

  if (isValid(validation)) {
    alert("Form submitted successfully!");
    form.reset();

    document.querySelectorAll("input, textarea, fieldset").forEach(el => el.style.borderColor = "");
  } else {
    alert("Please fix the highlighted fields before submitting.");
  }
});