'use server' // <-- Crucial! This tells Next.js to run this code ONLY on the server

import { prisma } from "../lib/prisma"; // Your Prisma instance
import { revalidatePath } from 'next/cache'

export async function createStudent(formData: FormData) {
  const name = formData.get('name') as string

  // Securely interact with your Postgres database
  await prisma.studentInfo.create({
    data: { name }
  })

  // Refresh the page data automatically
  revalidatePath('/students')
}