'use server'

import { prisma } from "@/lib/prisma";
import { revalidatePath } from 'next/cache'

export async function createStudent(formData: FormData) {
  const name = formData.get('name') as string
  if (!name || name.trim() === '') {
    throw new Error('Name is required');
  }

  // Create student in the database
  await prisma.studentInfo.create({
    data: { name: name.trim() }
  })

  // Refresh page data for the students directory
  revalidatePath('/students')
}
