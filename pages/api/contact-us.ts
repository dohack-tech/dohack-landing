import pino from "pino";
import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";
import fs from "fs";
import formidable from "formidable";
import FormData from "form-data";
import applyRateLimit from "../../config/applyRateLimit";

const logger = pino();

const MAILGUN_API_KEY = process.env.MAILGUN_API_KEY;
const MAILGUN_DOMAIN_NAME = process.env.MAILGUN_DOMAIN_NAME;
const DOHACK_EMAIL = process.env.DOHACK_EMAIL;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    await applyRateLimit(req, res);

    if (req.method === "POST") {
      const form = formidable({});

      return form.parse(req, (err, fields, files) => {
        if (err) {
          logger.error(err);
          res.status(err.httpCode || 400).send({ error: String(err) });
          return;
        }

        var { formData, formHeaders } = createFormData(fields, files);

        return axios
          .post(
            `https://api.mailgun.net/v3/${MAILGUN_DOMAIN_NAME}/messages`,
            formData,
            {
              headers: {
                ...formHeaders,
                ["Authentication"]:
                  "Basic " +
                  Buffer.from(`api:${MAILGUN_API_KEY}`).toString("base64"),
              },
            }
          )
          .then(() => {
            res.status(201).send({});
          })
          .catch((error) => {
            logger.error(error);
            res.status(400).send({});
          });
      });
    } else {
      res.status(404).send({});
    }
  } catch (error) {
    logger.error(error);
    return res.status(429).send("Too Many Requests");
  }
}

const SUBJECT = (formType: string) =>
  ({
    "sounds-like-you": "Sounds like you",
    budget: "Lets Work Together",
    apply: "Job Position",
  }[formType] || "Unknown Form");

function createFormData(fields: formidable.Fields, files: formidable.Files) {
  var formData = new FormData();
  formData.append("from", `mailgun@${MAILGUN_DOMAIN_NAME}`);
  formData.append("to", DOHACK_EMAIL);
  formData.append(
    "subject",
    ` ${fields.name} - ${SUBJECT(fields.formType as string)}`
  );
  formData.append(
    "text",
    `Name: ${fields.name as string}
Email: ${fields.email as string}
Message: ${fields.description as string}
${
  fields.formType === "apply"
    ? `
LinkedIn: ${fields.linkedin as string}
Posición: ${fields.positionID as string}`
    : ""
}
Budget: ${fields.formType === "budget" ? (fields.budget as string) : "-"}`
  );
  if (files && !(files.file as unknown as File[])?.length) {
    formData.append(
      "attachment",
      fs.createReadStream((files.file as any).filepath)
    );
  }
  const formHeaders = formData.getHeaders();
  return { formData, formHeaders };
}

export const config = {
  api: {
    bodyParser: false,
  },
};
