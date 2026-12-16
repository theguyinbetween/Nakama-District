// ─────────────── NAKAMA DELIVERY VERIFICATION ───────────────

window.NAKAMA_DELIVERY = {
  testPincode: "500001",

  initialise() {
    (window.NAKAMA_PRODUCTS || []).forEach(product => {
      (product.offers || []).forEach(offer => {
        if (!offer.delivery) {
          offer.delivery = {
            status: "unverified",
            pincode: "500001",
            checkedAt: null,
            estimatedDays: null,
            deliveryFee: null,
            method: null,
            evidenceUrl: null,
            notes: "Delivery not checked yet."
          };
        }
      });
    });
  },

  getStatus(offer, pincode = "500001") {
    const delivery = offer && offer.delivery;

    if (!delivery || delivery.pincode !== pincode) {
      return "unverified";
    }

    return delivery.status || "unverified";
  },

  getLabel(status) {
    const labels = {
      verified: "Delivery verified",
      unverified: "Not checked",
      unavailable: "Unavailable for this PIN",
      temporarily_unavailable: "Temporarily unavailable"
    };

    return labels[status] || "Not checked";
  }
};

window.NAKAMA_DELIVERY.initialise();
