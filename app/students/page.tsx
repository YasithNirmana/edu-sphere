import { prisma } from "@/lib/prisma";
import { createStudent } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, UserPlus, Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function StudentsPage() {
  const students = await prisma.studentInfo.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Students Directory</h1>
          <p className="text-sm text-muted-foreground">
            Manage your school's student database and registration profiles.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium">
          <Users className="h-4 w-4" />
          <span>{students.length} Registered</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Registration Form Card */}
        <div className="md:col-span-1 border border-border rounded-xl bg-card text-card-foreground p-5 shadow-xs h-fit">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-base">Add Student</h2>
          </div>
          <form action={createStudent} className="flex flex-col gap-3">
            <div className="space-y-1">
              <label htmlFor="name" className="text-xs font-medium text-muted-foreground">
                Full Name
              </label>
              <Input
                type="text"
                id="name"
                name="name"
                placeholder="Enter full name"
                required
                className="w-full"
              />
            </div>
            <Button type="submit" className="w-full cursor-pointer mt-2">
              Register Student
            </Button>
          </form>
        </div>

        {/* Students List Table Card */}
        <div className="md:col-span-2 border border-border rounded-xl bg-card text-card-foreground shadow-xs overflow-hidden">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-base">Enrolled Students</h2>
            </div>
          </div>

          <div className="overflow-x-auto">
            {students.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No students enrolled yet. Use the form to register one.
              </div>
            ) : (
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-muted-foreground font-medium text-xs uppercase tracking-wider">
                    <th className="px-5 py-3 w-20">ID</th>
                    <th className="px-5 py-3">Student Name</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">
                        #{student.id}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-foreground">
                        {student.name}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
