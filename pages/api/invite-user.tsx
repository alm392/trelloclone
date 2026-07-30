import type { NextApiRequest, NextApiResponse } from 'next';
import { sql } from '@/util/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const requestType = req.method;

  switch (requestType) {
    case 'PATCH': {
      const { email, boardId } = req.body;

      try {
        const userRows = await sql`SELECT id FROM users WHERE email = ${email}`;
        const user = userRows[0];

        const boardRows = await sql`SELECT id, users FROM boards WHERE id = ${boardId}`;
        const boardData = boardRows[0];

        const isExistingUser = boardData.users.indexOf(user.id);

        if (isExistingUser > -1) {
          res.status(400).send({ message: 'User is already added to the board' });
        } else {
          await sql`UPDATE boards SET users = array_append(users, ${user.id}) WHERE id = ${boardId}`;

          res.send({ status: 200, message: 'Invited' });
        }
      } catch (error) {
        res.send({ msg: 'DB connection error', status: 400 });
      }

      break;
    }

    default:
      res.send({ message: 'DB error' });
      break;
  }
}
