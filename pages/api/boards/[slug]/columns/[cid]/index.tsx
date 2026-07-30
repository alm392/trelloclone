import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { cid } = req.query;

  const requestType = req.method;

  try {
    switch (requestType) {
      case 'PATCH': {
        const currentRows = await sql`SELECT * FROM columns WHERE id = ${cid}`;
        const current = currentRows[0];

        if (!current) {
          res.send({ message: 'Invalid request type' });
          break;
        }

        const {
          boardName = current.board_name,
          columnName = current.column_name,
          sequence = current.sequence
        } = req.body;

        await sql`UPDATE columns SET
          board_name = ${boardName},
          column_name = ${columnName},
          sequence = ${sequence}
          WHERE id = ${cid}`;

        res.send({ message: 'Updated' });

        break;
      }

      case 'DELETE': {
        await sql`DELETE FROM cards WHERE column_id = ${cid}`;
        await sql`DELETE FROM columns WHERE id = ${cid}`;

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
