import type { NextApiRequest, NextApiResponse } from "next";
import applyRateLimit from "../../config/applyRateLimit";

const API_KEY = process.env.API_KEY;
const YOUR_DOMAIN_NAME = process.env.YOUR_DOMAIN_NAME;
const DOHACK_EMAIL = process.env.DOHACK_EMAIL;

interface ContactFormData {
  name: string;
  from: "contact-us" | "budget";
  email: string;
  description: string;
  files: any;
}

const SUBJECT = (from: "contact-us" | "budget") =>
  ({
    "contact-us": "Contact Us",
    budget: "Budget",
  }[from] || "Unkown Form");

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    await applyRateLimit(req, res);

    if (req.method === "POST") {
      // if (!req.body) {
      //   res.status(422).send({});
      //   return;
      // }

      const formData = req.body as ContactFormData;
      fetch(`https://api.mailgun.net/v3/${YOUR_DOMAIN_NAME}/messages`, {
        method: "POST",
        headers: {
          ["Authentication"]:
            "Basic " + Buffer.from(`api:${API_KEY}`).toString("base64"),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `from=${encodeURIComponent(formData.name)} <${encodeURIComponent(
          formData.email
        )}>&to=${DOHACK_EMAIL}&subject=${SUBJECT(
          "contact-us"
        )}&text=${encodeURIComponent(formData.description)}`,
      })
        .then((response) => response.text())
        .then((data) => console.log(data));
      res.status(201).send({});
    } else {
      res.status(404).send("");
    }
  } catch {
    return res.status(429).send("Too Many Requests");
  }
}
