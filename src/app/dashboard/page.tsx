"use client";

import { useEffect, useState } from "react";
import { thingsBoardClient, type AttendanceData, type Student } from "@/lib/thingsboard";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [attendanceData, setAttendanceData] = useState<AttendanceData[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Initialize client from storage
    thingsBoardClient.initFromStorage();

    // Check if logged in
    const token = localStorage.getItem("tb_token");
    if (!token) {
      router.push("/login");
      return;
    }

    // Fetch initial data
    fetchData();

    // Set up polling for real-time updates (every 5 seconds)
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, [router]);

  const fetchData = async () => {
    try {
      const [attendance, allStudents] = await Promise.all([
        thingsBoardClient.getAttendanceData("R-101"),
        thingsBoardClient.getAllStudents(),
      ]);
      setAttendanceData(attendance);
      setStudents(allStudents);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    thingsBoardClient.logout();
    router.push("/login");
  };

  const getStudentByUID = (uid: string) => {
    return students.find((s) => s.uid === uid);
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

  const presentCount = attendanceData.filter((a) => a.status === "HADIR").length;
  const totalCount = students.length;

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
              <h1 className="text-2xl font-bold text-gray-900">RFID Attendance Dashboard</h1>
              <p className="text-sm text-gray-500">Real-time attendance monitoring</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => router.push("/student")}
                className="px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
              >
                Student View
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Students</p>
                <p className="text-3xl font-bold text-gray-900">{totalCount}</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Present</p>
                <p className="text-3xl font-bold text-green-600">{presentCount}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Attendance Rate</p>
                <p className="text-3xl font-bold text-indigo-600">
                  {totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0}%
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Real-time Attendance</h2>
            <p className="text-sm text-gray-500">Updates automatically every 5 seconds</p>
          </div>

          <div className="divide-y divide-gray-200">
            {attendanceData.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-gray-500">No attendance data yet</p>
              </div>
            ) : (
              attendanceData.map((attendance, index) => {
                const student = getStudentByUID(attendance.uid);
                const time = new Date(attendance.timestamp).toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <div key={index} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <span className="text-indigo-600 font-semibold">
                            {student?.name.charAt(0) || "?"}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{student?.name || "Unknown"}</p>
                          <p className="text-sm text-gray-500">{student?.nim || "N/A"}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500">{time}</p>
                          <p className="text-xs text-gray-400">{attendance.roomId}</p>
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
