import { BookOpen, Plus, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const dummyCourses = [
  { id: 1, code: "CS-101", title: "Introduction to Computer Science", department: "Computer Science", students: 120 },
  { id: 2, code: "MATH-202", title: "Linear Algebra & Calculus", department: "Mathematics", students: 85 },
  { id: 3, code: "PHY-301", title: "Quantum Physics & Mechanics", department: "Physics", students: 45 },
  { id: 4, code: "LIT-110", title: "Creative Writing & Literature", department: "English Literature", students: 60 },
];

export default function CoursesPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Courses Catalog</h1>
          <p className="text-sm text-muted-foreground">
            View and manage academic courses offered in the curriculum.
          </p>
        </div>
        <Button className="cursor-pointer gap-2">
          <Plus className="h-4 w-4" />
          <span>Add Course</span>
        </Button>
      </div>

      {/* Grid of Courses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dummyCourses.map((course) => (
          <div key={course.id} className="border border-border rounded-xl bg-card text-card-foreground p-5 shadow-xs flex flex-col justify-between hover:border-sidebar-primary/30 transition-all duration-200">
            <div>
              <div className="flex justify-between items-start gap-4 mb-2">
                <span className="font-mono text-xs text-primary font-semibold bg-primary/10 px-2 py-0.5 rounded">
                  {course.code}
                </span>
                <span className="text-[10px] text-muted-foreground uppercase font-medium tracking-wider">
                  {course.department}
                </span>
              </div>
              <h2 className="font-semibold text-base text-foreground mb-1">
                {course.title}
              </h2>
            </div>
            
            <div className="border-t border-border mt-4 pt-3 flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Standard Syllabus</span>
              </div>
              <div className="flex items-center gap-1 font-medium text-foreground">
                <GraduationCap className="h-3.5 w-3.5 text-primary" />
                <span>{course.students} Enrolled</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
