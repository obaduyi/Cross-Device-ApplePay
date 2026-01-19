
async function browserSupportsApplePay() {
  return window.ApplePaySession &&
         ApplePaySession.supportsVersion(3) &&
         ApplePaySession.canMakePayments();
}

document.getElementById("applePayButton").addEventListener("click", async () => {
  const supported = await browserSupportsApplePay();

  if (!supported) {
    // Desktop fallback: request session → generate QR
    const res = await fetch("http://localhost:3000/api/create-session", {
      method: "POST"
    });
    const { sessionUrl } = await res.json();

    document.getElementById("qr-container").style.display = "block";

    QRCode.toCanvas(
      document.getElementById("qrcode"),
      sessionUrl,
      { width: 240 },
      (err) => console.log(err || "QR generated")
    );

    return;
  }

  alert("This browser supports Apple Pay — use mobile version.");
});
