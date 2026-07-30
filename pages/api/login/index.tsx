import type { NextApiRequest, NextApiResponse } from 'next';

import { sql } from '@/util/db';
import { compare } from 'bcrypt';
import { serialize } from 'cookie';

import { sign } from 'jsonwebtoken';

const KEY = process.env.JWT_SECRET_KEY;

const findUserByEmail = async (email: string) => {
  const rows = await sql`SELECT id, email, password FROM users WHERE email = ${email}`;

  return rows[0] ?? null;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  if (req.method === 'POST') {
    const { email, password } = req.body;

    // Check any field is empty
    if (!email || !password) res.status(400).send({ error: 'email or password is missing' });

    const userDetail = await findUserByEmail(email);

    if (userDetail) {
      compare(password, userDetail.password, function (err, isMatched) {
        if (isMatched === true) {
          const claim = { id: userDetail.id, email: userDetail.email };
          const token = sign({ user: claim }, KEY, { expiresIn: '1h' });

          res.setHeader(
            'Set-Cookie',
            serialize('token', token, {
              httpOnly: true,
              secure: process.env.NODE_ENV !== 'development',
              maxAge: 60 * 60 * 24 * 1000,
              sameSite: 'strict',
              path: '/'
            })
          );

          res.send({ message: 'success', token, id: userDetail.id, status: 200 });
        } else {
          res.status(404).send({ error: 'Invalid username or password' });
        }
      });
    } else {
      // User does not exits
      res.status(404).send({ error: 'Invalid username or password' });
    }
  }
}
