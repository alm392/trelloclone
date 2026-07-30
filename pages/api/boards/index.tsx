import type { NextApiRequest, NextApiResponse } from 'next';

import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const requestType = req.method;

  try {
    switch (requestType) {
      case 'POST': {
        const { _id, name, dateCreated, createdBy, backgroundImage } = req.body;

        await sql`INSERT INTO boards (id, name, date_created, created_by, background_image, users)
          VALUES (${_id}, ${name}, ${dateCreated}, ${createdBy}, ${backgroundImage}, '{}')`;

        res.send({ message: 'success', _id });

        return;
      }

      case 'GET': {
        const { userid } = req.query;

        const boards = await sql`SELECT
          id AS "_id",
          name,
          date_created AS "dateCreated",
          created_by AS "createdBy",
          background_image AS "backgroundImage",
          users
          FROM boards WHERE created_by = ${userid} LIMIT 30`;

        const invitedBoards = await sql`SELECT
          id AS "_id",
          name,
          date_created AS "dateCreated",
          created_by AS "createdBy",
          background_image AS "backgroundImage",
          users
          FROM boards WHERE ${userid} = ANY(users)`;

        const updatedBoards = boards.concat(invitedBoards);

        res.send(updatedBoards);

        return;
      }

      default:
        break;
    }
  } catch (error) {
    res.send([]);
  }
}
