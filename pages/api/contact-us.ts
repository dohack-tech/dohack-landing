import type { NextApiRequest, NextApiResponse } from "next";
import applyRateLimit from "../../config/applyRateLimit";

/*
  MAILGUN EXAMPLE

    curl -s --user 'api:YOUR_API_KEY' \
    https://api.mailgun.net/v3/YOUR_DOMAIN_NAME/messages \
    -F from='Excited User <mailgun@YOUR_DOMAIN_NAME>' \
    -F to=YOU@YOUR_DOMAIN_NAME \
    -F to=bar@example.com \
    -F subject='Hello' \
    -F text='Testing some Mailgun awesomeness!'
*/

const API_KEY = "API_KEY";
const YOUR_DOMAIN_NAME = "YOUR_DOMAIN_NAME";
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    await applyRateLimit(req, res);

    if (req.method === "POST") {
      // fetch(`https://api.mailgun.net/v3/${YOUR_DOMAIN_NAME}/messages`, {
      //   method: "POST",
      //   headers: {
      //     ["Authentication"]:
      //       "Basic " + Buffer.from(`api:${API_KEY}`).toString("base64"),
      //     "Content-Type": "application/x-www-form-urlencoded",
      //   },
      //   body: `from=Excited User <mailgun@${YOUR_DOMAIN_NAME}>&to=pablo.pyp@gmail.com&subject=Hello&text=Testing some Mailgun awesomeness!`,
      // })
      //   .then((response) => response.text())
      //   .then((data) => console.log(data));
      res.status(201).send({});
    } else {
      res.status(404).send("");
    }
  } catch {
    return res.status(429).send("Too Many Requests");
  }
}
