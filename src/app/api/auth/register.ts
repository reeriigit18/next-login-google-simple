// import { NextApiRequest, NextApiResponse } from 'next';
// import { prisma } from '@/lib/prisma'; // Ensure Prisma is set up correctly

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   if (req.method === 'POST') {
//     const { email, name, googleId, roleId } = req.body;

//     // Validate the required fields
//     if (!email || !name || !googleId || !roleId) {
//       return res.status(400).json({ error: 'Email, name, googleId, and roleId are required' });
//     }

//     // Check if the email already exists in the database
//     const existingUser = await prisma.user.findUnique({ where: { email } });
//     if (existingUser) {
//       return res.status(400).json({ error: 'Email already in use' });
//     }

//     // Create a new user in the database
//     const newUser = await prisma.user.create({
//       data: {
//         email,
//         name,
//         googleId,
//         roleId, // Store the roleId
//       },
//     });

//     // Return the newly created user
//     res.status(201).json({ user: newUser });
//   } else {
//     res.status(405).json({ error: 'Method not allowed' });
//   }
// }
