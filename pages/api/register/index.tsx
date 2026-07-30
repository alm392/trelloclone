import type { NextApiRequest, NextApiResponse } from 'next';

import { sql } from '@/util/db';
import { hash } from 'bcrypt';

const SALTROUNDS = 10;

const isUserExists = async (email: string): Promise<boolean> => {
  const rows = await sql`SELECT id FROM users WHERE email = ${email}`;

  return rows.length > 0;
};

const hashPassword = (password: string): Promise<string> =>
  new Promise((resolve, reject) => {
    hash(password, SALTROUNDS, (err, hashed) => {
      if (err) {
        reject(err);
      } else {
        resolve(hashed);
      }
    });
  });

const createUser = async (body, res): Promise<void> => {
  const { email, password, id, fullName } = body;

  try {
    const isExistingUser = await isUserExists(email);

    if (isExistingUser) {
      res.status(404).send({ message: 'Email is already registered' });
      return;
    }

    const passwordHash = await hashPassword(password);

    await sql`INSERT INTO users (id, email, password, full_name)
      VALUES (${id}, ${email}, ${passwordHash}, ${fullName})`;

    res.status(200).send({ message: 'success' });
  } catch (error) {
    res.status(404).send({ message: 'failed' });
  }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  if (req.method === 'POST') {
    await createUser(req.body, res);

    return;
  } else {
    // Handle any other HTTP method
  }
}
