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

      case 'POST': {
        const {
          id,
          boardId,
          columnId,
          dateCreated,
          userId,
          title,
          type,
          description,
          sequence
        } = req.body;

        await sql`INSERT INTO cards (id, board_id, column_id, title, type, date_created, user_id, sequence, description)
          VALUES (${id}, ${boardId}, ${columnId}, ${title}, ${type}, ${dateCreated}, ${userId}, ${sequence}, ${description})`;

        res.send({ message: 'success', _id: id });

        return;
      }

      case 'DELETE': {
        const { slug } = req.query;

        await sql`DELETE FROM columns WHERE board_id = ${slug}`;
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
