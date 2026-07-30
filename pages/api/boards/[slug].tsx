import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const { slug } = req.query;

  const requestType = req.method;

  try {
    switch (requestType) {
      case 'GET': {
        const rows = await sql`SELECT
          id AS "_id",
          name,
          date_created AS "dateCreated",
          created_by AS "createdBy",
          background_image AS "backgroundImage",
          users
          FROM boards WHERE id = ${slug}`;

        res.send(rows[0] ?? null);

        break;
      }

      case 'PATCH': {
        const { name, dateCreated, createdBy, backgroundImage } = req.body;

        await sql`UPDATE boards SET
          name = ${name},
          date_created = ${dateCreated},
          created_by = ${createdBy},
          background_image = ${backgroundImage}
          WHERE id = ${slug}`;

        res.send({ message: 'Board updated' });

        break;
      }

      case 'DELETE': {
        await sql`DELETE FROM cards WHERE board_id = ${slug}`;
        await sql`DELETE FROM columns WHERE board_id = ${slug}`;
        await sql`DELETE FROM boards WHERE id = ${slug}`;

        res.send({ messsage: 'Delete boards with columns and cards' });

        break;
      }

      default:
        res.send({ message: 'DB error' });
        break;
    }
  } catch (error) {
    res.send({ msg: 'DB connection error', status: 400 });
  }
}
