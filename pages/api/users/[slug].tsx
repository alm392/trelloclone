import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { slug } = req.query;

  const requestType = req.method;

  switch (requestType) {
    case 'GET': {
      try {
        const rows = await sql`SELECT id AS "_id", email, full_name AS "fullName"
          FROM users WHERE id = ${slug}`;

        res.send(rows[0] ?? null);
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
