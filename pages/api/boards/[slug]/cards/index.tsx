import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { slug } = req.query;

  const requestType = req.method;

  try {
    switch (requestType) {
      case 'GET': {
        const cards = await sql`SELECT
          id AS "_id",
          board_id AS "boardId",
          column_id AS "columnId",
          title,
          type,
          date_created AS "dateCreated",
          user_id AS "userId",
          sequence,
          description
          FROM cards WHERE board_id = ${slug}`;

        res.send(cards);

        return;
      }

      case 'DELETE': {
        await sql`DELETE FROM cards WHERE board_id = ${slug}`;
        res.send({ message: 'All columns deleted' });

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
