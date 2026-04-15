"use client";

import { useEffect, useState } from "react";
import { thingsBoardClient, type AttendanceData, type Student } from "@/lib/thingsboard";
import { useRouter } from "next/navigation";

interface CourseAttendance {
  courseName: string;
  totalSessions: number;
  presentSessions: number;
  percentage: number;
}

export default function StudentPage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [attendanceData, setAttendanceData] = useState<AttendanceData[]>([]);
  const [courseStats, setCourseStats] = useState<CourseAttendance[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    thingsBoardClient.initFromStorage();

    const token = localStorage.getItem("tb_token");
    if (!token) {
      router.push("/login");
      return;
    }

    // For demo, use first student as logged-in student
    fetchStudentData();
  }, [router]);

  const fetchStudentData = async () => {
    try {
      const students = await thingsBoardClient.getAllStudents();
      const attendance = await thingsBoardClient.getAttendanceData("R-101");
      
      // For demo, use first student
      const currentStudent = students[0];
      setStudent(currentStudent);
      
      // Filter attendance for this student
      const studentAttendance = attendance.filter(a => a.studentId === currentStudent.id);
      setAttendanceData(studentAttendance);
      
      // Calculate course statistics (mock data for demo)
      const stats: CourseAttendance[] = [
        {
          courseName: "Pemrograman Web",
          totalSessions: 16,
          presentSessions: 14,
          percentage: 87.5
        },
        {
          courseName: "Algoritma & Struktur Data",
          totalSessions: 16,
          presentSessions: 15,
          percentage: 93.75
        },
        {
          courseName: "Basis Data",
          totalSessions: 16,
          presentSessions: 12,
          percentage: 75
        }
      ];
      setCourseStats(stats);
    } catch (error) {
      console.error("Error fetching student data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    thingsBoardClient.logout();
    router.push("/login");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "HADIR":
        return "bg-green-100 text-green-800 border-green-200";
      case "IZIN":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "SAKIT":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "ALPHA":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Student Attendance</h1>
              <p className="text-sm text-gray-500">Personal attendance record</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => router.push("/dashboard")}
                className="px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
              >
                Dashboard
              </button>
              <button
                onClick={() => router.push("/admin")}
                className="px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors"
              >
                Admin
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Student Info Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-indigo-600">
                {student?.name.charAt(0) || "?"}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{student?.name || "Unknown"}</h2>
              <p className="text-gray-600">{student?.nim || "N/A"}</p>
              <p className="text-sm text-gray-500">{student?.major || "N/A"}</p>
            </div>
          </div>
        </div>

        {/* Course Statistics */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance by Course</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {courseStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h4 className="font-medium text-gray-900 mb-2">{stat.courseName}</h4>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-gray-900">{stat.percentage.toFixed(1)}%</p>
                    <p className="text-sm text-gray-500">
                      {stat.presentSessions}/{stat.totalSessions} sessions
                    </p>
                  </div>
                  <div className={`text-2xl font-bold ${getPercentageColor(stat.percentage)}`}>
                    {stat.percentage >= 80 ? "✓" : stat.percentage >= 60 ? "!" : "✗"}
                  </div>
                </div>
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      stat.percentage >= 80
                        ? "bg-green-500"
                        : stat.percentage >= 60
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${stat.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Attendance History</h3>
            <p className="text-sm text-gray-500">Recent attendance records</p>
          </div>

          <div className="divide-y divide-gray-200">
            {attendanceData.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-gray-500">No attendance data yet</p>
              </div>
            ) : (
              attendanceData.map((attendance, index) => {
                const date = new Date(attendance.timestamp).toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                });
                const time = new Date(attendance.timestamp).toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <div key={index} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{date}</p>
                        <p className="text-sm text-gray-500">
                          {time} • {attendance.roomId}
                        </p>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                          attendance.status
                        )}`}
                      >
                        {attendance.status}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
