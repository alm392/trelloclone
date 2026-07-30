import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { cardId, slug } = req.query;

  const requestType = req.method;

  try {
    switch (requestType) {
      case 'GET': {
        res.send({ message: 'Get more details of the card' });
        return;
      }

      case 'DELETE': {
        await sql`DELETE FROM cards WHERE id = ${cardId}`;

        res.send({ message: 'A card has been deleted' });

        return;
      }

      case 'PATCH': {
        const currentRows = await sql`SELECT * FROM cards WHERE id = ${cardId}`;
        const current = currentRows[0];

        if (!current) {
          res.send({ message: 'DB error' });
          return;
        }

        const {
          title = current.title,
          type = current.type,
          description = current.description,
          sequence = current.sequence,
          columnId = current.column_id,
          userId = current.user_id,
          dateCreated = current.date_created
        } = req.body;

        await sql`UPDATE cards SET
          title = ${title},
          type = ${type},
          description = ${description},
          sequence = ${sequence},
          column_id = ${columnId},
          user_id = ${userId},
          date_created = ${dateCreated}
          WHERE id = ${cardId} AND board_id = ${slug}`;

        res.send({ message: 'Card updated' });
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
