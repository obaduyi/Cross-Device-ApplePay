
import fs from "fs";
import https from "https";
import path from "path";

export async function validateMerchant(validationURL) {
  return new Promise((resolve, reject) => {
    const merchantIdCert = fs.readFileSync("./certs/merchant_id.pem");
    const merchantIdKey = fs.readFileSync("./certs/merchant_id.key");
    const merchantDomain = "yourdomain.com";
    const displayName = "My Store";

    const payload = {
      merchantIdentifier: "merchant.com.yourid",
      displayName,
      initiative: "web",
      initiativeContext: merchantDomain
    };

    const request = https.request(
      validationURL,
      {
        method: "POST",
        cert: merchantIdCert,
        key: merchantIdKey,
        headers: { "Content-Type": "application/json" }
      },
      (response) => {
        let data = "";
        response.on("data", (chunk) => (data += chunk));
        response.on("end", () => resolve(JSON.parse(data)));
      }
    );

    request.on("error", reject);
    request.write(JSON.stringify(payload));
    request.end();
  });
}
