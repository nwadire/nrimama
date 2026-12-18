(() => {
  const businessWhatsApp = "2349128713777";
  const portionOptions = [
    ["50", "50 Portions"],
    ["100", "100 Portions"],
    ["200", "200 Portions"],
    ["300", "300 Portions"],
    ["400", "400 Portions"],
    ["500", "500 Portions"],
    ["600", "600 Portions"],
    ["700", "700 Portions"],
    ["800", "800 Portions"],
    ["900", "900 Portions"],
    ["1000+", "1,000+ Portions"]
  ];
  const menu = {
    Regular: [
      {
        id: "rice-beans",
        name: "Jollof Rice with Plantain, Salad and Chicken",
        description: "A full plate of seasoned jollof rice with fried plantain, fresh salad and grilled chicken.",
        price: 1800,
        images: [
          { file: "1107604102130931385.jpg", alt: "Jollof rice with fried plantain, salad and grilled chicken" },
          { file: "What a combo! 😋.jpg", alt: "Jollof rice with chicken, plantain and salad" }
        ]
      },
      {
        id: "rice-meat",
        name: "Jollof Rice with Beef and Salad",
        description: "Nigerian jollof rice served with seasoned beef and crunchy cabbage salad.",
        price: 2500,
        images: [
          { file: "1a.jpg", alt: "Jollof rice with beef and cabbage salad" },
          { file: "Beef.jpg", alt: "Portion of seasoned beef" }
        ]
      },
      {
        id: "rice-salad",
        name: "Jollof Rice with Plantain and Assorted Meat",
        description: "A hearty jollof rice plate with sweet fried plantain and assorted meat.",
        price: 2200,
        images: [
          { file: "2a.jpg", alt: "Jollof rice with assorted meat" },
          { file: "CFC018_1712155063813.jpg", alt: "Golden fried plantain slices" }
        ]
      },
      {
        id: "rice-chicken",
        name: "Fried Rice with Grilled Chicken",
        description: "Vegetable fried rice served with a choice portion of grilled or crunchy chicken.",
        price: 2800,
        images: [
          { file: "How to make Nigerian Fried Rice Recipe (1).jpg", alt: "Nigerian fried rice with vegetables" },
          { file: "Combo Chicken.jpg", alt: "Grilled chicken portion" },
          { file: "Crunchy Chicken.jpg", alt: "Crunchy fried chicken portion" }
        ]
      },
      {
        id: "rice-chicken-salad",
        name: "Fried Rice with Chicken and Salad",
        description: "Colourful fried rice with grilled chicken and a fresh side salad.",
        price: 3400,
        images: [
          { file: "1023161609120526057.jpg", alt: "Fried rice with grilled chicken and salad" },
          { file: "CFC015_1712155085133.jpg", alt: "Fresh salad with vegetables" },
          { file: "yummy food platter  food _foodie_ foodporn _food lover_ delicious street food_ chicken recipe lunch.jpg", alt: "Rice meal platter with chicken and salad" }
        ]
      },
      {
        id: "fried-rice",
        name: "Nigerian Vegetable Fried Rice",
        description: "Seasoned Nigerian fried rice cooked with mixed vegetables.",
        price: 2500,
        images: [
          { file: "Fried Rice.jpg", alt: "Nigerian fried rice with vegetables" },
          { file: "Crunchiesss17066 (1).jpg", alt: "Fried rice with mixed vegetables" }
        ]
      },
      {
        id: "egusi-soup",
        name: "Jollof Rice with Grilled Fish",
        description: "Nigerian jollof rice served with grilled fish and fresh sides.",
        price: 2800,
        images: [
          { file: "African Recipe.jpg", alt: "Jollof rice served with grilled fish and salad" },
          { file: "Grilled Fish.jpg", alt: "Grilled fish portion with pepper sauce" }
        ]
      },
      {
        id: "oha-soup",
        name: "White Rice with Pepper Sauce",
        description: "Steamed white rice served with a rich, chunky pepper sauce.",
        price: 3000,
        images: [
          { file: "rice.jpg", alt: "White rice with a savoury meat sauce" },
          { file: "Crunchiesss.jpg", alt: "Rice platter with peppered meat" }
        ]
      },
      {
        id: "bitterleaf-soup",
        name: "Spaghetti with Sausage",
        description: "Spaghetti tossed with tomato sauce and sliced sausage.",
        price: 3000,
        images: [
          { file: "CFC016_1712155128696.jpg", alt: "Spaghetti with sliced sausage and sauce" },
          { file: "CFC019_1712155070210.jpg", alt: "Tomato pepper sauce with seasoned pieces" }
        ]
      },
      {
        id: "okra-soup",
        name: "Moi Moi with Egg and Pepper",
        description: "Soft steamed moi moi seasoned with pepper and served with egg.",
        price: 2500,
        images: [
          { file: "moi moi 💕.jpg", alt: "Moi moi topped with egg and pepper" }
        ]
      }
    ],
    VIP: [
      {
        id: "vip-rice-beans",
        name: "VIP Goat Meat Portion",
        description: "A generous serving of seasoned goat meat, prepared with a rich pepper sauce.",
        price: 2800,
        images: [
          { file: "Goat Meat.jpg", alt: "Seasoned goat meat in pepper sauce" }
        ]
      },
      {
        id: "vip-rice-meat",
        name: "Egusi Soup with Garri and Meat",
        description: "Rich melon-seed egusi soup served with two wraps of garri and assorted meat.",
        price: 3800,
        images: [
          { file: "a.jpg", alt: "Egusi soup with assorted meat" },
          { file: "CFC024_1712155052502.jpg", alt: "Two wraps of garri" }
        ]
      },
      {
        id: "vip-rice-salad",
        name: "Nsala Soup with Garri and Chicken",
        description: "Traditional white Nsala soup served with two wraps of garri and chicken.",
        price: 3200,
        images: [
          { file: "Nsala-Soup1.webp", alt: "Nsala soup with chicken and wraps of garri" }
        ]
      },
      {
        id: "vip-rice-chicken",
        name: "Banga Soup with Smoked Fish",
        description: "Aromatic palm-fruit Banga soup served with smoked fish.",
        price: 4200,
        images: [
          { file: "banga-soup.jpg", alt: "Traditional Banga soup" },
          { file: "CFC021_1712155117664.jpg", alt: "Smoked fish portion" }
        ]
      },
      {
        id: "vip-rice-chicken-salad",
        name: "Okra Soup with Assorted Meat",
        description: "Fresh Nigerian okra soup cooked with vegetables and assorted meat.",
        price: 5000,
        images: [
          { file: "best-nigerian-okra-soup-recipe.jpg", alt: "Nigerian okra soup with assorted ingredients" }
        ]
      },
      {
        id: "vip-fried-rice",
        name: "Bitterleaf Soup with Garri and Meat",
        description: "Igbo bitterleaf soup served with two wraps of garri and assorted meat.",
        price: 3800,
        images: [
          { file: "bitterleaf-soup.jpg", alt: "Bitterleaf soup with wraps of garri and meat" }
        ]
      },
      {
        id: "vip-egusi-soup",
        name: "Ofe Owerri with Assorted Meat",
        description: "Traditional Ofe Owerri soup prepared with assorted meats.",
        price: 4500,
        images: [
          { file: "ofe-owerri.jpg", alt: "Ofe Owerri soup with assorted meat" }
        ]
      },
      {
        id: "vip-oha-soup",
        name: "Oha Soup with Assorted Meat",
        description: "Traditional Igbo oha soup cooked with tender leaves and assorted meat.",
        price: 4800,
        images: [
          { file: "oha-soup.jpg", alt: "Oha soup with assorted meat" }
        ]
      },
      {
        id: "vip-bitterleaf-soup",
        name: "Pepper Soup with Assorted Meat",
        description: "A warming bowl of Nigerian pepper soup with assorted meat.",
        price: 4800,
        images: [
          { file: "paper soup.jpg", alt: "Pepper soup with assorted meat" }
        ]
      },
      {
        id: "vip-okra-soup",
        name: "Edikang Ikong Soup with Garri",
        description: "Leafy Edikang Ikong soup served with two wraps of garri.",
        price: 4200,
        images: [
          { file: "Authentic Nigerian Edikang Ikong Soup Recipe _ Hearty & Flavorful Nigerian Soup.jpg", alt: "Edikang Ikong soup served with wraps of garri" }
        ]
      }
    ]
  };
  const selectedFoods = new Map();
  let activeCategory = "Regular";
  let currentStep = 0;
  let customFoodSequence = 0;
  const form = document.getElementById("preparedOrderForm");
  const steps = Array.from(form.querySelectorAll(".wizard-step"));
  const progressButtons = Array.from(document.querySelectorAll("[data-step-link]"));
  const stepTitle = document.getElementById("stepTitle");
  const stepPercent = document.getElementById("stepPercent");
  const previousButton = document.getElementById("previousStep");
  const nextButton = document.getElementById("nextStep");
  const submitButton = document.getElementById("submitRequest");
  const errorMessage = document.getElementById("formError");
  const menuGrid = document.getElementById("menuGrid");
  const customFoodList = document.getElementById("customFoodList");
  const deliveryFields = document.getElementById("deliveryFields");
  const otherEventField = document.getElementById("otherEventField");
  const reviewSummary = document.getElementById("reviewSummary");
  const whatsappFallback = document.getElementById("whatsappFallback");
  const bookingStatus = document.getElementById("bookingStatus");
  const confirmSentButton = document.getElementById("confirmSent");
  const eventDate = document.getElementById("eventDate");
  const stepNames = ["Choose Food", "Custom Food", "Choose Serving", "Customer Details", "Review Order"];

  const today = new Date();
  eventDate.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  renderMenu();
  renderStep();

  function formatMoney(amount) {
    return `₦${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(amount)}`;
  }

  function formatPortionCount(value) {
    return value === "1000+" ? "1,000+" : new Intl.NumberFormat("en-NG").format(Number(value));
  }

  function createPortionSelect(foodId, value) {
    const select = document.createElement("select");
    select.className = "menu-portion-select";
    select.dataset.portion = foodId;
    select.setAttribute("aria-label", `Number of portions for ${findFood(foodId).name}`);
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select portions";
    select.appendChild(placeholder);
    portionOptions.forEach(([optionValue, label]) => {
      const option = document.createElement("option");
      option.value = optionValue;
      option.textContent = label;
      select.appendChild(option);
    });
    select.value = value || "";
    return select;
  }

  function createFoodSlider(food) {
    const slider = document.createElement("div");
    slider.className = "prepared-food-slider";
    slider.dataset.imageSlider = "";
    slider.dataset.activeIndex = "0";
    slider.setAttribute("role", "group");
    slider.setAttribute("aria-label", `${food.name} photos`);

    const stage = document.createElement("div");
    stage.className = "prepared-food-slider-stage";
    food.images.forEach((image, index) => {
      const element = document.createElement("img");
      element.className = "prepared-food-slide";
      element.src = `../../assets/images/services/${image.file}`;
      element.alt = image.alt;
      element.loading = "lazy";
      element.draggable = false;
      element.hidden = index !== 0;
      element.setAttribute("aria-hidden", String(index !== 0));
      stage.appendChild(element);
    });
    slider.appendChild(stage);

    if (food.images.length > 1) {
      const previous = document.createElement("button");
      previous.type = "button";
      previous.className = "prepared-food-slider-arrow is-previous";
      previous.dataset.sliderPrevious = "";
      previous.setAttribute("aria-label", `Previous ${food.name} photo`);
      previous.textContent = "‹";

      const next = document.createElement("button");
      next.type = "button";
      next.className = "prepared-food-slider-arrow is-next";
      next.dataset.sliderNext = "";
      next.setAttribute("aria-label", `Next ${food.name} photo`);
      next.textContent = "›";

      const dots = document.createElement("div");
      dots.className = "prepared-food-slider-dots";
      dots.setAttribute("aria-label", "Choose a food photo");
      food.images.forEach((image, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "prepared-food-slider-dot";
        dot.dataset.sliderIndex = String(index);
        dot.setAttribute("aria-label", `Show photo ${index + 1} of ${food.images.length}`);
        dot.setAttribute("aria-pressed", String(index === 0));
        dots.appendChild(dot);
      });

      slider.append(previous, next, dots);
    }

    return slider;
  }

  function showFoodSlide(slider, index) {
    const slides = Array.from(slider.querySelectorAll(".prepared-food-slide"));
    const nextIndex = (index + slides.length) % slides.length;
    slider.dataset.activeIndex = String(nextIndex);
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === nextIndex;
      slide.hidden = !isActive;
      slide.setAttribute("aria-hidden", String(!isActive));
    });
    slider.querySelectorAll("[data-slider-index]").forEach((dot, dotIndex) => {
      dot.setAttribute("aria-pressed", String(dotIndex === nextIndex));
    });
  }

  function findFood(id) {
    return Object.values(menu).flat().find(food => food.id === id);
  }

  function renderMenu() {
    menuGrid.replaceChildren();
    menu[activeCategory].forEach(food => {
      const saved = selectedFoods.get(food.id) || { selected: false, quantity: "" };
      const card = document.createElement("article");
      card.className = `prepared-menu-card${saved.selected ? " is-selected" : ""}`;
      const slider = createFoodSlider(food);
      const content = document.createElement("div");
      content.className = "prepared-menu-content";
      const heading = document.createElement("h3");
      heading.textContent = food.name;
      const description = document.createElement("p");
      description.className = "product-description";
      description.textContent = food.description;
      const price = document.createElement("p");
      price.className = "price";
      price.textContent = `${formatMoney(food.price)} per portion`;
      const controls = document.createElement("div");
      controls.className = "prepared-menu-controls";
      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.className = "booking-btn prepared-add-to-order";
      addButton.dataset.addFood = food.id;
      addButton.setAttribute("aria-pressed", String(saved.selected));
      addButton.textContent = saved.selected ? "Remove from Order" : "Add to Order";
      const quantityLabel = document.createElement("label");
      quantityLabel.className = "prepared-quantity-label";
      const labelText = document.createElement("span");
      labelText.textContent = "Number of Portions";
      const select = createPortionSelect(food.id, saved.quantity);
      quantityLabel.append(labelText, select);
      controls.append(quantityLabel, addButton);
      content.append(heading, description, price, controls);
      card.append(slider, content);
      menuGrid.appendChild(card);
    });
    updateEstimate();
  }

  function updateEstimate() {
    let subtotal = 0;
    let needsQuote = false;
    let missingQuantity = false;
    selectedFoods.forEach((selection, id) => {
      if (!selection.selected) return;
      if (!selection.quantity) {
        missingQuantity = true;
        return;
      }
      const food = findFood(id);
      if (selection.quantity === "1000+") needsQuote = true;
      else subtotal += food.price * Number(selection.quantity);
    });
    const estimate = document.getElementById("menuEstimate");
    const hasSelections = Array.from(selectedFoods.values()).some(selection => selection.selected);
    if (!hasSelections) {
      estimate.textContent = "Choose dishes to see your estimated menu subtotal.";
      return;
    }
    if (missingQuantity) {
      estimate.textContent = "Select a portion quantity for each chosen dish to see your estimate.";
      return;
    }
    estimate.textContent = needsQuote
      ? `Current estimate: ${formatMoney(subtotal)} for selected portions. A 1,000+ portion selection needs a confirmed quotation.`
      : `Estimated menu subtotal: ${formatMoney(subtotal)}.`;
  }

  function saveMenuSelection(event) {
    const addButton = event.target.closest("[data-add-food]");
    const portionSelect = event.target.closest("[data-portion]");
    const sliderButton = event.target.closest("[data-slider-previous], [data-slider-next], [data-slider-index]");
    const slider = event.target.closest("[data-image-slider]");

    if (sliderButton && slider) {
      const currentIndex = Number(slider.dataset.activeIndex);
      if (sliderButton.hasAttribute("data-slider-previous")) {
        showFoodSlide(slider, currentIndex - 1);
      } else if (sliderButton.hasAttribute("data-slider-next")) {
        showFoodSlide(slider, currentIndex + 1);
      } else {
        showFoodSlide(slider, Number(sliderButton.dataset.sliderIndex));
      }
      return;
    }

    if (addButton) {
      const foodId = addButton.dataset.addFood;
      const current = selectedFoods.get(foodId) || { selected: false, quantity: "" };
      if (!current.selected && !current.quantity) {
        errorMessage.textContent = `Choose a portion quantity for ${findFood(foodId).name} before adding it.`;
        addButton.closest(".prepared-menu-card").querySelector("[data-portion]").focus();
        return;
      }
      current.selected = !current.selected;
      if (!current.selected) current.quantity = "";
      selectedFoods.set(foodId, current);
      const card = addButton.closest(".prepared-menu-card");
      card.classList.toggle("is-selected", current.selected);
      addButton.setAttribute("aria-pressed", String(current.selected));
      addButton.textContent = current.selected ? "Remove from Order" : "Add to Order";
      if (!current.selected) card.querySelector("[data-portion]").value = "";
      errorMessage.textContent = "";
      updateEstimate();
      return;
    }

    if (portionSelect) {
      const current = selectedFoods.get(portionSelect.dataset.portion) || { selected: false, quantity: "" };
      current.quantity = portionSelect.value;
      selectedFoods.set(portionSelect.dataset.portion, current);
      updateEstimate();
    }
  }

  let swipeStart = null;
  menuGrid.addEventListener("touchstart", event => {
    const slider = event.target.closest("[data-image-slider]");
    if (!slider || event.touches.length !== 1) return;
    swipeStart = {
      slider,
      x: event.touches[0].clientX,
      y: event.touches[0].clientY
    };
  }, { passive: true });
  menuGrid.addEventListener("touchend", event => {
    if (!swipeStart || event.changedTouches.length !== 1) return;
    const deltaX = event.changedTouches[0].clientX - swipeStart.x;
    const deltaY = event.changedTouches[0].clientY - swipeStart.y;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      const currentIndex = Number(swipeStart.slider.dataset.activeIndex);
      showFoodSlide(swipeStart.slider, currentIndex + (deltaX < 0 ? 1 : -1));
    }
    swipeStart = null;
  }, { passive: true });

  function addCustomFood() {
    customFoodSequence += 1;
    const index = customFoodSequence;
    const fieldset = document.createElement("fieldset");
    fieldset.className = "dynamic-food-entry custom-food-entry";
    const legend = document.createElement("legend");
    legend.textContent = `Custom food ${index}`;
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-food-button";
    removeButton.dataset.removeCustom = "";
    removeButton.textContent = "Remove food";
    const row = document.createElement("div");
    row.className = "form-row";
    const nameGroup = createFormGroup(`customFoodName${index}`, "Food name", "text", true);
    nameGroup.querySelector("input").placeholder = "e.g. A dish not listed on the menu";
    const quantityGroup = document.createElement("div");
    quantityGroup.className = "form-group";
    const quantityLabel = document.createElement("label");
    quantityLabel.htmlFor = `customFoodQuantity${index}`;
    quantityLabel.textContent = "Number of Portions";
    const quantitySelect = document.createElement("select");
    quantitySelect.id = `customFoodQuantity${index}`;
    quantitySelect.required = true;
    quantitySelect.dataset.customQuantity = "";
    quantitySelect.appendChild(new Option("Select portions", ""));
    portionOptions.forEach(([value, text]) => quantitySelect.appendChild(new Option(text, value)));
    quantityGroup.append(quantityLabel, quantitySelect);
    row.append(nameGroup, quantityGroup);
    const descriptionGroup = createTextareaGroup(`customFoodDescription${index}`, "What would you like included?");
    const instructionsGroup = createTextareaGroup(`customFoodInstructions${index}`, "Additional preparation instructions");
    fieldset.append(legend, removeButton, row, descriptionGroup, instructionsGroup);
    customFoodList.appendChild(fieldset);
    updateCustomFoodEntries();
    nameGroup.querySelector("input").focus();
  }

  function createFormGroup(id, labelText, type, required) {
    const group = document.createElement("div");
    group.className = "form-group";
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;
    const input = document.createElement("input");
    input.id = id;
    input.type = type;
    input.required = required;
    group.append(label, input);
    return group;
  }

  function createTextareaGroup(id, labelText) {
    const group = document.createElement("div");
    group.className = "form-group";
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;
    const textarea = document.createElement("textarea");
    textarea.id = id;
    textarea.rows = 3;
    group.append(label, textarea);
    return group;
  }

  function updateCustomFoodEntries() {
    Array.from(customFoodList.children).forEach((item, index) => {
      item.querySelector("legend").textContent = `Custom food ${index + 1}`;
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

  function selectedFoodsList() {
    return Array.from(selectedFoods.entries())
      .filter(([, selection]) => selection.selected)
      .map(([id, selection]) => ({ ...findFood(id), ...selection, category: id.startsWith("vip-") ? "VIP" : "Regular" }));
  }

  function customFoodDetails() {
    return Array.from(customFoodList.children).map(item => ({
      name: item.querySelector('input[type="text"]').value.trim(),
      quantity: item.querySelector("[data-custom-quantity]").value,
      description: item.querySelector("textarea").value.trim(),
      instructions: item.querySelectorAll("textarea")[1].value.trim()
    }));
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

  function eventTypeValue() {
    return fieldValue("eventType") === "Others" ? fieldValue("otherEvent") : fieldValue("eventType");
  }

  function fulfilmentText() {
    if (checkedValue("fulfilment") === "pickup") return "Customer pickup at NRI MAMA'S KITCHEN";
    return [
      `Delivery or event address: ${fieldValue("deliveryAddress")}`,
      `City: ${fieldValue("deliveryCity")}`,
      `State: ${fieldValue("deliveryState")}`,
      `Direction or nearby landmark: ${fieldValue("deliveryLandmark")}`
    ].filter(line => !line.endsWith(": ")).join("\n");
  }

  function orderTotal() {
    let total = 0;
    let needsQuote = false;
    selectedFoodsList().forEach(food => {
      if (food.quantity === "1000+") needsQuote = true;
      else total += food.price * Number(food.quantity);
    });
    return { total, needsQuote, hasCustom: customFoodList.children.length > 0 };
  }

  function reviewSections() {
    const selected = selectedFoodsList();
    const custom = customFoodDetails();
    const foodsText = selected.map((food, index) => {
      const count = food.quantity ? `${formatPortionCount(food.quantity)} Portions` : "Quantity not selected";
      return `${index + 1}. ${food.name} (${food.category}) — ${count} × ${formatMoney(food.price)} per portion`;
    }).join("\n\n");
    const total = orderTotal();
    const totalText = [
      `Estimated menu subtotal: ${formatMoney(total.total)}${total.needsQuote ? " (excluding 1,000+ portions; quote required)" : ""}`,
      total.hasCustom ? "Custom food price: To be confirmed by the kitchen." : "",
      "Final quotation will be confirmed by NRI MAMA'S KITCHEN."
    ].filter(Boolean).join("\n");

    return [
      { title: "Food selection", step: 0, body: foodsText || "No menu dishes selected." },
      { title: "Order estimate", step: 0, body: totalText },
      { title: "Custom food", step: 1, body: custom.length ? custom.map((food, index) => `${index + 1}. ${food.name} — ${portionLabel(food.quantity)}\n   Description: ${food.description || "None"}\n   Preparation instructions: ${food.instructions || "None"}`).join("\n\n") : "No custom food requests." },
      { title: "Serving arrangement", step: 2, body: selectedLabel("serving") },
      {
        title: "Customer and event details",
        step: 3,
        body: [
          `Full name: ${fieldValue("customerName")}`,
          `Phone: ${fieldValue("customerPhone")}`,
          `WhatsApp: ${fieldValue("customerWhatsApp") || `${fieldValue("customerPhone")} (same as phone)`}`,
          `Email: ${fieldValue("customerEmail")}`,
          `Fulfilment: ${fulfilmentText()}`,
          `Event type: ${eventTypeValue()}`,
          `Event or delivery date: ${fieldValue("eventDate")}`,
          `Preferred delivery or pickup time: ${fieldValue("eventTime")}`,
          `Additional information: ${fieldValue("eventNotes") || "None"}`
        ].join("\n")
      }
    ];
  }

  function portionLabel(value) {
    if (!value) return "Quantity not selected";
    const option = portionOptions.find(([optionValue]) => optionValue === value);
    return option ? option[1] : value;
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
    whatsappFallback.href = `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(createWhatsAppMessage())}`;
  }

  function createWhatsAppMessage() {
    return [
      "NRI MAMA'S KITCHEN — PREPARED FOOD ORDER",
      "",
      ...reviewSections().flatMap(section => [`${section.title.toUpperCase()}`, section.body, ""]),
      "Please contact me to confirm availability and the final quotation."
    ].join("\n");
  }

  function toggleConditionalFields() {
    const delivery = checkedValue("fulfilment") === "delivery";
    deliveryFields.hidden = !delivery;
    ["deliveryAddress", "deliveryCity", "deliveryState"].forEach(id => {
      document.getElementById(id).required = delivery;
    });
    const isOtherEvent = fieldValue("eventType") === "Others";
    otherEventField.hidden = !isOtherEvent;
    document.getElementById("otherEvent").required = isOtherEvent;
  }

  function validateStep(index) {
    const step = steps[index];
    if (index === 3) toggleConditionalFields();
    if (index === 0) {
      const missingQuantity = selectedFoodsList().find(food => !food.quantity);
      if (missingQuantity) {
        errorMessage.textContent = `Choose a portion quantity for ${missingQuantity.name}.`;
        menuGrid.querySelector(`[data-food="${missingQuantity.id}"]`).focus();
        return false;
      }
    }
    if (index === 1) {
      const invalidCustom = Array.from(customFoodList.querySelectorAll("input[required], select[required]"))
        .find(control => !control.checkValidity());
      const hasMenuFood = selectedFoodsList().length > 0;
      const hasCustomFood = customFoodList.children.length > 0;
      if (invalidCustom) {
        invalidCustom.reportValidity();
        invalidCustom.focus();
        errorMessage.textContent = "Please complete the custom food name and portion quantity, or remove that custom food request.";
        return false;
      }
      if (!hasMenuFood && !hasCustomFood) {
        errorMessage.textContent = "Choose at least one menu item or add a custom food request.";
        return false;
      }
    }
    const invalidControl = Array.from(step.querySelectorAll("input, select, textarea"))
      .find(control => !control.disabled && control.willValidate && !control.checkValidity());
    if (invalidControl) {
      invalidControl.reportValidity();
      invalidControl.focus();
      errorMessage.textContent = "Please complete the required information before continuing.";
      return false;
    }
    return true;
  }

  document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      document.querySelectorAll("[data-category]").forEach(categoryButton => {
        const active = categoryButton === button;
        categoryButton.classList.toggle("is-active", active);
        categoryButton.setAttribute("aria-pressed", String(active));
      });
      renderMenu();
    });
  });
  menuGrid.addEventListener("click", saveMenuSelection);
  menuGrid.addEventListener("change", saveMenuSelection);
  document.getElementById("addCustomFood").addEventListener("click", addCustomFood);
  customFoodList.addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove-custom]");
    if (removeButton) {
      removeButton.closest(".custom-food-entry").remove();
      updateCustomFoodEntries();
    }
  });
  form.addEventListener("change", event => {
    if (event.target.name === "fulfilment" || event.target.name === "eventType") toggleConditionalFields();
  });
  nextButton.addEventListener("click", () => {
    if (!validateStep(currentStep)) return;
    if (currentStep === 3) toggleConditionalFields();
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
  submitButton.addEventListener("click", () => {
    for (let index = 0; index < steps.length - 1; index += 1) {
      if (!validateStep(index)) {
        const validationMessage = errorMessage.textContent;
        setStep(index);
        errorMessage.textContent = validationMessage;
        return;
      }
    }
    renderReview();
    window.open(whatsappFallback.href, "_blank", "noopener,noreferrer");
    confirmSentButton.hidden = false;
    bookingStatus.textContent = "Your complete order is ready in WhatsApp. Review it and tap Send to deliver it to NRI MAMA'S KITCHEN. If WhatsApp did not open, use the button above.";
  });
  confirmSentButton.addEventListener("click", () => {
    bookingStatus.textContent = "Thank you! Your order request has been submitted to NRI MAMA'S KITCHEN. The kitchen can contact you using the details you provided.";
    confirmSentButton.hidden = true;
  });
  form.addEventListener("submit", event => event.preventDefault());
  toggleConditionalFields();
})();
