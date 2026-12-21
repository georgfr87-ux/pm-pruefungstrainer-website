var CLIENT_TOKEN = "live_e01bfa0687d5eb6929688fad629";

var PRODUCT_PRICE_IDS = {
  "learning-summary": "pri_01m3bqfzaqncj43aawq48yknwc"
};

function logPaddleError(message, error) {
  if (error) {
    console.error("[Paddle Checkout] " + message, error);
    return;
  }

  console.error("[Paddle Checkout] " + message);
}

function initializePaddle() {
  if (window.__pmPaddleInitialized) {
    return true;
  }

  if (!window.Paddle) {
    logPaddleError("Paddle.js konnte nicht geladen werden.");
    return false;
  }

  try {
    if (typeof Paddle.Initialize !== "function") {
      logPaddleError(
        "Paddle.Initialize ist nicht verfügbar."
      );
      return false;
    }

    Paddle.Initialize({
      eventCallback: function (event) {
        try {
          window.pmCheckoutCount?.(event.name, event.data?.items?.[0]?.price_id);
        } catch { /* Statistik darf die Zahlung nicht beeinflussen. */ }
      },
      token: CLIENT_TOKEN
    });

    window.__pmPaddleInitialized = true;
    return true;
  } catch (error) {
    logPaddleError(
      "Paddle konnte nicht initialisiert werden.",
      error
    );
    return false;
  }
}

function openCheckout(priceId, customData) {
  if (!initializePaddle()) {
    return false;
  }

  try {
    if (
      !Paddle.Checkout ||
      typeof Paddle.Checkout.open !== "function"
    ) {
      logPaddleError(
        "Paddle.Checkout.open ist nicht verfügbar."
      );
      return false;
    }

    var checkoutOptions = {
      items: [
        {
          priceId: priceId,
          quantity: 1
        }
      ]
    };

    if (customData) {
      checkoutOptions.customData = customData;
    }

    Paddle.Checkout.open(checkoutOptions);
    return true;
  } catch (error) {
    logPaddleError(
      "Der Paddle Checkout konnte nicht geöffnet werden.",
      error
    );
    return false;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var paddleButtons =
    document.querySelectorAll("[data-paddle-product]");

  paddleButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();

      var productKey =
        button.getAttribute("data-paddle-product");

      var priceId =
        PRODUCT_PRICE_IDS[productKey];

      if (!priceId) {
        logPaddleError(
          "Keine Price ID für data-paddle-product='" +
            productKey +
            "' hinterlegt."
        );
        return;
      }

      // Forward only the known campaign values, never arbitrary URL data.
      var campaign = {
        utm_source: "youtube",
        utm_medium: "organic_video",
        utm_campaign: "ipma_level_d_lernzusammenfassung",
        utm_content: "PP33g101NwM_description"
      };
      var params = new URLSearchParams(window.location.search);
      var fromVideo = productKey === "learning-summary" &&
        Object.keys(campaign).every(function (key) {
          return params.get(key) === campaign[key];
        });

      openCheckout(priceId, fromVideo ? campaign : undefined);
    });
  });
});
