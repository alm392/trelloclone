import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';
import checkEnvironment from '@/util/check-environment';
import sgMail from '@sendgrid/mail';
import shortId from 'shortid';
import uniqid from 'uniqid';

const sendMail = (email, res, emailData) => {
  const url = checkEnvironment();
  const page = 'signup';

  const msg = {
    to: email,
    from: 'dell41ankit@gmail.com',
    subject: 'You are invited to join to a trello clone board',
    html: `<div>
      <div style="height:100px; background-color:#26292c; color: white">
        <p>Trello Clone</p>
      <div>
      <div style="height:200px; background-color:#0079bf;">
        <a href='${url}/${page}?token=${emailData.token}&email=${email}&boardId=${emailData.boardId}'>Join</a>
      </div>
      <div style="height:100px; background-color:#26292c;">

      </div>
    </div>`
  };

  sgMail
    .send(msg)
    .then(() => {
      res.send({ message: 'Email sent sucessfully', status: 200 });
    })
    .catch((error) => {
      console.error(error);
      res.send({ message: 'Failed to send' });
    });
};

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  const requestType = req.method;

  try {
    switch (requestType) {
      case 'POST': {
        const { email, boardId } = req.body;

        const token = uniqid();
        const id = shortId.generate();

        const emailData = {
          id,
          token,
          boardId
        };

        await sql`INSERT INTO tokens (token, user_id, status, email, board_id)
          VALUES (${token}, ${id}, 'valid', ${email}, ${boardId})`;

        await sendMail(email, res, emailData);

        res.status(200);

        return;
      }

      default:
        res.send({ message: 'DB error' });
        break;
    }
  } catch (error) {
    res.send({ msg: 'DB connection error', status: 400 });
  }
}
