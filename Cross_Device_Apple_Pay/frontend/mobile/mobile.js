
document.addEventListener("DOMContentLoaded", beginApplePay);

async function beginApplePay() {
  if (!window.ApplePaySession || !ApplePaySession.canMakePayments()) {
    alert("Apple Pay not available");
    return;
  }

  const request = {
    countryCode: "US",
    currencyCode: "USD",
    total: { label: "My Store", amount: "19.99" },
    merchantCapabilities: ["supports3DS"],
    supportedNetworks: ["visa", "masterCard", "amex"]
  };

  const session = new ApplePaySession(3, request);

  session.onvalidatemerchant = async (event) => {
    const response = await fetch("http://localhost:3000/api/validate-merchant", {
      method: "POST",
      body: JSON.stringify({ validationURL: event.validationURL }),
      headers: { "Content-Type": "application/json" }
    });

    const merchantSession = await response.json();
    session.completeMerchantValidation(merchantSession);
  };

  session.onpaymentauthorized = async (event) => {
    const response = await fetch("http://localhost:3000/api/process-payment", {
      method: "POST",
      body: JSON.stringify({ token: event.payment.token }),
      headers: { "Content-Type": "application/json" }
    });

    const result = await response.json();
    session.completePayment(result.status === "success"
      ? ApplePaySession.STATUS_SUCCESS
      : ApplePaySession.STATUS_FAILURE
    );
  };

  session.begin();
}
