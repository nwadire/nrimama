(() => {
  const checkbox = document.querySelector(
    "#privacyAgreement, #termsAgreement"
  );
  if (!checkbox) return;

  const status = checkbox.closest(".legal-agreement")
    ?.querySelector(".legal-agreement-status");
  const policyName = checkbox.id === "privacyAgreement"
    ? "privacy policy"
    : "terms and conditions";

  checkbox.addEventListener("change", () => {
    if (!checkbox.checked) return;

    try {
      localStorage.setItem(`nrimamaskitchen.${policyName.replace(" ", "-")}.agreed`, "true");
    } catch (error) {
      // The agreement can still be handled when browser storage is unavailable.
    }

    if (status) status.textContent = "Agreement recorded. Returning to the previous page...";
    checkbox.disabled = true;

    window.setTimeout(() => {
      const referrer = document.referrer;

      if (referrer) {
        try {
          const previousUrl = new URL(referrer);
          const isSameSite = previousUrl.origin === window.location.origin;

          if (isSameSite) {
            window.location.assign(previousUrl.href);
            return;
          }
        } catch (error) {
          // Fall through to the home page.
        }
      }

      window.location.assign("../../index.html");
    }, 250);
  });
})();
