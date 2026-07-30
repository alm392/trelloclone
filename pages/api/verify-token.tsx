import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { token } = req.query;

  const requestType = req.method;

  switch (requestType) {
    case 'GET': {
      try {
        const rows = await sql`SELECT token FROM tokens WHERE token = ${token}`;

        if (rows.length > 0) {
          res.status(200).send({ message: 'valid' });
        } else {
          res.status(404).send({ message: 'Not valid' });
        }
      } catch (error) {
        res.send({ msg: 'DB connection error', status: 400 });
      }

      break;
    }

    default:
      res.send({ message: 'DB error' });
      break;
  }
}
