
import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import StudentForm from "./StudentForm";
import TeacherForm from "./TeacherForm";

function Register() {
  const [role, setRole] = useState("student");

  return (
    <div className="min-h-screen bg-[#F8FAF5] flex items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-emerald-900">
            DərsTap
          </CardTitle>
          <CardDescription>
            Öyrənmə yoluna bizimlə başla!
          </CardDescription>
        </CardHeader>

        <CardContent>
          <h1 className="text-lg font-semibold mb-4">
            Hansı hesab növünü yaratmaq istəyirsən?
          </h1>

          <div className="flex gap-6 mb-6">
            <label>
              <input
                type="radio"
                value="student"
                checked={role === "student"}
                onChange={() => setRole("student")}
              />
              Şagird
            </label>

            <label>
              <input
                type="radio"
                value="teacher"
                checked={role === "teacher"}
                onChange={() => setRole("teacher")}
              />
              Müəllim
            </label>
          </div>

          {role === "student" ? (
            <StudentForm />
          ) : (
            <TeacherForm />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default Register;
