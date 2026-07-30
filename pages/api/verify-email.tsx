import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { email } = req.query;

  const requestType = req.method;

  switch (requestType) {
    case 'GET': {
      try {
        const rows = await sql`SELECT id FROM users WHERE email = ${email}`;

        if (rows.length > 0) {
          res.send({ status: 200, message: 'Found' });
        } else {
          res.send({ status: 404, message: 'Not found' });
        }
      } catch (error) {
        res.send({ msg: 'DB connection error', status: 400 });
      }

      break;
    }

    case 'PATCH': {
      break;
    }

    case 'DELETE': {
      break;
    }

    default:
      res.send({ message: 'DB error' });
      break;
  }
}
