import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { slug } = req.query;

  const requestType = req.method;

  try {
    switch (requestType) {
      case 'GET': {
        const columns = await sql`SELECT
          id AS "_id",
          board_id AS "boardId",
          board_name AS "boardName",
          column_name AS "columnName",
          date_created AS "dateCreated",
          user_id AS "userId",
          sequence
          FROM columns WHERE board_id = ${slug}`;

        res.send(columns);

        return;
      }

      case 'POST': {
        const { id, boardId, boardName, columnName, dateCreated, userId, sequence } = req.body;

        await sql`INSERT INTO columns (id, board_id, board_name, column_name, date_created, user_id, sequence)
          VALUES (${id}, ${boardId}, ${boardName}, ${columnName}, ${dateCreated}, ${userId}, ${sequence})`;

        res.send({ message: 'success', _id: id });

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
