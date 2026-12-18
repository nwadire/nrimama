(() => {
  const form = document.getElementById("cookingForm");
  if (!form) return;

  const steps = Array.from(form.querySelectorAll(".wizard-step"));
  const progressButtons = Array.from(document.querySelectorAll("[data-step-link]"));
  const stepTitle = document.getElementById("stepTitle");
  const stepPercent = document.getElementById("stepPercent");
  const previousButton = document.getElementById("previousStep");
  const nextButton = document.getElementById("nextStep");
  const submitButton = document.getElementById("submitRequest");
  const errorMessage = document.getElementById("formError");
  const foodList = document.getElementById("foodList");
  const foodTemplate = document.getElementById("foodTemplate");
  const eventLocationFields = document.getElementById("eventLocationFields");
  const otherEventField = document.getElementById("otherEventField");
  const reviewSummary = document.getElementById("reviewSummary");
  const whatsappFallback = document.getElementById("whatsappFallback");
  const bookingStatus = document.getElementById("bookingStatus");
  const confirmSentButton = document.getElementById("confirmSent");
  const eventDate = document.getElementById("eventDate");
  const stepNames = ["Food Selection", "Cooking Location", "Food Serving Arrangement", "Customer and Event Details", "Review and Submit"];
  const businessWhatsApp = "2349128713777";
  let currentStep = 0;

  const today = new Date();
  eventDate.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  addFoodItem();
  renderStep();

  function addFoodItem() {
    const foodItem = foodTemplate.content.firstElementChild.cloneNode(true);
    foodList.appendChild(foodItem);
    updateFoodItems();
  }

  function updateFoodItems() {
    const items = Array.from(foodList.querySelectorAll(".food-item"));
    items.forEach((item, index) => {
      item.querySelector("legend").textContent = `Food item ${index + 1}`;
      const idPrefix = `food${index + 1}`;
      item.querySelector('[data-label="foodName"]').htmlFor = `${idPrefix}Name`;
      item.querySelector('[data-field="name"]').id = `${idPrefix}Name`;
      item.querySelector('[data-label="foodQuantity"]').htmlFor = `${idPrefix}Quantity`;
      item.querySelector('[data-field="quantity"]').id = `${idPrefix}Quantity`;
      item.querySelector('[data-label="instructions"]').htmlFor = `${idPrefix}Instructions`;
      item.querySelector('[data-field="instructions"]').id = `${idPrefix}Instructions`;
      item.querySelector("[data-remove-food]").hidden = items.length === 1;
      item.querySelectorAll(".multi-value-group").forEach(group => updateValueRows(group));
    });
  }

  function updateValueRows(group) {
    const rows = Array.from(group.querySelectorAll(".multi-value-row"));
    rows.forEach((row, index) => {
      const input = row.querySelector("[data-value]");
      const label = row.querySelector("label");
      const id = `${group.dataset.list}-${Array.from(foodList.querySelectorAll(".food-item")).indexOf(group.closest(".food-item")) + 1}-${index + 1}`;
      input.id = id;
      label.htmlFor = id;
      label.textContent = group.dataset.list === "ingredients" ? "Ingredient" : "Material or equipment";
      const removeButton = row.querySelector(".remove-value-button");
      removeButton.hidden = rows.length === 1;
    });
  }

  function setStep(index) {
    if (index < 0 || index >= steps.length) return;
    currentStep = index;
    errorMessage.textContent = "";
    bookingStatus.textContent = "";
    renderStep();
    const heading = steps[currentStep].querySelector("h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    steps[currentStep].scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderStep() {
    steps.forEach((step, index) => {
      step.hidden = index !== currentStep;
    });
    progressButtons.forEach((button, index) => {
      button.classList.toggle("is-current", index === currentStep);
      button.classList.toggle("is-complete", index < currentStep);
      if (index === currentStep) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
      button.disabled = index >= currentStep;
    });
    stepTitle.textContent = `Step ${currentStep + 1} of ${steps.length}: ${stepNames[currentStep]}`;
    stepPercent.textContent = `${Math.round(((currentStep + 1) / steps.length) * 100)}% complete`;
    previousButton.hidden = currentStep === 0;
    nextButton.hidden = currentStep === steps.length - 1;
    submitButton.hidden = currentStep !== steps.length - 1;
  }

  function validateStep(index) {
    const step = steps[index];
    if (index === 1) toggleConditionalFields();
    const controls = Array.from(step.querySelectorAll("input, select, textarea"));
    const invalidControl = controls.find(control => !control.disabled && control.willValidate && (
      (control.required && control.type === "text" && !control.value.trim()) ||
      !control.checkValidity()
    ));
    if (invalidControl) {
      invalidControl.reportValidity();
      invalidControl.focus();
      errorMessage.textContent = "Please complete the required information before continuing.";
      return false;
    }

    if (index === 0 && !foodList.querySelector(".food-item")) {
      errorMessage.textContent = "Add at least one food item to your request.";
      return false;
    }

    if (index === 1 && document.querySelector('input[name="locationType"]:checked')?.value === "event") {
      const requiredLocationIds = ["venueAddress", "venueCity", "venueState"];
      const missingLocation = requiredLocationIds.map(id => document.getElementById(id)).find(input => !input.value.trim());
      if (missingLocation) {
        missingLocation.required = true;
        missingLocation.reportValidity();
        missingLocation.focus();
        errorMessage.textContent = "Please enter the venue address, city and state.";
        return false;
      }
    }

    return true;
  }

  function fieldValue(name) {
    const control = form.elements.namedItem(name);
    return control ? control.value.trim() : "";
  }

  function checkedValue(name) {
    const selected = form.querySelector(`[name="${name}"]:checked`);
    return selected ? selected.value : "";
  }

  function selectedLabel(name) {
    const selected = form.querySelector(`[name="${name}"]:checked`);
    return selected ? selected.closest("label").querySelector("strong").textContent : "";
  }

  function foodDetails() {
    return Array.from(foodList.querySelectorAll(".food-item")).map(item => ({
      name: item.querySelector('[data-field="name"]').value.trim(),
      quantity: item.querySelector('[data-field="quantity"]').value.trim(),
      ingredients: Array.from(item.querySelector('[data-list="ingredients"]').querySelectorAll("[data-value]")).map(input => input.value.trim()).filter(Boolean),
      materials: Array.from(item.querySelector('[data-list="materials"]').querySelectorAll("[data-value]")).map(input => input.value.trim()).filter(Boolean),
      instructions: item.querySelector('[data-field="instructions"]').value.trim()
    }));
  }

  function eventTypeValue() {
    return fieldValue("eventType") === "Others" ? fieldValue("otherEvent") : fieldValue("eventType");
  }

  function reviewSections() {
    const location = checkedValue("locationType");
    const locationText = location === "event"
      ? [
          `Venue: ${fieldValue("venueAddress")}`,
          `City: ${fieldValue("venueCity")}`,
          `State: ${fieldValue("venueState")}`,
          `Direction or nearby landmark: ${fieldValue("venueLandmark")}`,
          `Additional location information: ${fieldValue("locationNotes")}`
        ].filter(line => !line.endsWith(": ")).join("\n")
      : "At NRI MAMA'S KITCHEN";
    const foodText = foodDetails().map((food, index) => [
      `${index + 1}. ${food.name} — ${food.quantity}`,
      `   Ingredients provided: ${food.ingredients.join(", ") || "Not specified"}`,
      `   Materials/equipment provided: ${food.materials.join(", ") || "Not specified"}`,
      `   Cooking instructions: ${food.instructions || "None"}`
    ].join("\n")).join("\n\n");

    return [
      { title: "Food selection", step: 0, body: foodText },
      { title: "Cooking location", step: 1, body: locationText },
      { title: "Serving arrangement", step: 2, body: selectedLabel("serving") },
      {
        title: "Customer and event details",
        step: 3,
        body: [
          `Full name: ${fieldValue("customerName")}`,
          `Phone: ${fieldValue("customerPhone")}`,
          `WhatsApp: ${fieldValue("customerWhatsApp") || `${fieldValue("customerPhone")} (same as phone)`}`,
          `Email: ${fieldValue("customerEmail")}`,
          `Event type: ${eventTypeValue()}`,
          `Event date: ${fieldValue("eventDate")}`,
          `Cooking or delivery time: ${fieldValue("eventTime")}`,
          `Additional event information: ${fieldValue("eventNotes") || "None"}`
        ].join("\n")
      }
    ];
  }

  function renderReview() {
    reviewSummary.replaceChildren();
    reviewSections().forEach(section => {
      const article = document.createElement("section");
      article.className = "review-section";
      const header = document.createElement("div");
      header.className = "review-section-header";
      const heading = document.createElement("h3");
      heading.textContent = section.title;
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "review-edit-button";
      editButton.textContent = "Edit";
      editButton.setAttribute("aria-label", `Edit ${section.title.toLowerCase()}`);
      editButton.addEventListener("click", () => setStep(section.step));
      const content = document.createElement("pre");
      content.textContent = section.body;
      header.append(heading, editButton);
      article.append(header, content);
      reviewSummary.appendChild(article);
    });
    const message = createWhatsAppMessage();
    whatsappFallback.href = `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`;
  }

  function createWhatsAppMessage() {
    const sections = reviewSections();
    return [
      "NRI MAMA'S KITCHEN — COOKING SERVICE REQUEST",
      "",
      ...sections.flatMap(section => [`${section.title.toUpperCase()}`, section.body, ""]),
      "Please contact me to discuss availability and a quotation."
    ].join("\n");
  }

  function toggleConditionalFields() {
    const isEventLocation = checkedValue("locationType") === "event";
    eventLocationFields.hidden = !isEventLocation;
    ["venueAddress", "venueCity", "venueState"].forEach(id => {
      document.getElementById(id).required = isEventLocation;
    });
    const isOtherEvent = fieldValue("eventType") === "Others";
    otherEventField.hidden = !isOtherEvent;
    document.getElementById("otherEvent").required = isOtherEvent;
  }

  nextButton.addEventListener("click", () => {
    if (!validateStep(currentStep)) return;
    if (currentStep === 1) toggleConditionalFields();
    if (currentStep === 3) renderReview();
    setStep(currentStep + 1);
  });

  previousButton.addEventListener("click", () => setStep(currentStep - 1));

  progressButtons.forEach(button => {
    button.addEventListener("click", () => {
      const targetStep = Number(button.dataset.stepLink);
      if (targetStep < currentStep) setStep(targetStep);
    });
  });

  document.getElementById("addFood").addEventListener("click", () => {
    addFoodItem();
    foodList.lastElementChild.querySelector('[data-field="name"]').focus();
  });

  foodList.addEventListener("click", event => {
    const removeFoodButton = event.target.closest("[data-remove-food]");
    if (removeFoodButton) {
      removeFoodButton.closest(".food-item").remove();
      updateFoodItems();
      return;
    }

    const addValueButton = event.target.closest("[data-add-value]");
    if (addValueButton) {
      const group = addValueButton.closest(".multi-value-group");
      const firstRow = group.querySelector(".multi-value-row");
      const newRow = firstRow.cloneNode(true);
      newRow.querySelector("[data-value]").value = "";
      group.querySelector(".multi-value-list").appendChild(newRow);
      updateValueRows(group);
      newRow.querySelector("[data-value]").focus();
      return;
    }

    const removeValueButton = event.target.closest(".remove-value-button");
    if (removeValueButton) {
      const group = removeValueButton.closest(".multi-value-group");
      removeValueButton.closest(".multi-value-row").remove();
      updateValueRows(group);
    }
  });

  form.addEventListener("change", event => {
    if (event.target.name === "locationType" || event.target.name === "eventType") toggleConditionalFields();
  });

  submitButton.addEventListener("click", () => {
    for (let index = 0; index < steps.length - 1; index += 1) {
      if (!validateStep(index)) {
        setStep(index);
        return;
      }
    }
    renderReview();
    const destination = whatsappFallback.href;
    window.open(destination, "_blank", "noopener,noreferrer");
    confirmSentButton.hidden = false;
    bookingStatus.textContent = "Your complete request is ready in WhatsApp. Review it and tap Send to deliver it to NRI MAMA'S KITCHEN. If WhatsApp did not open, use the button above.";
  });

  confirmSentButton.addEventListener("click", () => {
    bookingStatus.textContent = "Thank you! Your cooking request has been submitted to NRI MAMA'S KITCHEN. The kitchen can contact you using the details you provided.";
    confirmSentButton.hidden = true;
  });

  form.addEventListener("submit", event => event.preventDefault());
  toggleConditionalFields();
})();
