import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { cardId, cid } = req.query;

  const requestType = req.method;

  try {
    switch (requestType) {
      case 'DELETE': {
        await sql`DELETE FROM cards WHERE id = ${cardId} AND column_id = ${cid}`;

        res.send({ messsage: 'Deleted' });

        break;
      }

      default:
        res.send({ message: 'Invalid request type' });
        break;
    }
  } catch (error) {
    res.send({ msg: 'DB connection error', status: 400 });
  }
}
