// ThingsBoard API Client
// Handles authentication and data fetching from ThingsBoard

const THINGSBOARD_URL = process.env.NEXT_PUBLIC_THINGSBOARD_URL || "http://localhost:8080";
const THINGSBOARD_USERNAME = process.env.THINGSBOARD_USERNAME || "";
const THINGSBOARD_PASSWORD = process.env.THINGSBOARD_PASSWORD || "";

export interface ThingsBoardAuth {
  token: string;
  refreshToken?: string;
}

export interface AttendanceData {
  uid: string;
  timestamp: string;
  roomId: string;
  studentId?: string;
  status: "HADIR" | "IZIN" | "SAKIT" | "ALPHA";
}

export interface Student {
  id: string;
  name: string;
  nim: string;
  uid: string;
  major: string;
}

class ThingsBoardClient {
  private token: string | null = null;

  async login(username: string, password: string): Promise<ThingsBoardAuth> {
    // Use real ThingsBoard API for authentication
    console.log("Attempting login to:", THINGSBOARD_URL);
    console.log("Username:", username);

    try {
      const response = await fetch(`${THINGSBOARD_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      console.log("Response status:", response.status);
      console.log("Response ok:", response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Login failed:", errorText);
        throw new Error(`Login failed: ${response.status} - ${errorText}`);
      }

      const token = await response.text();
      console.log("Token received:", token.substring(0, 20) + "...");
      
      this.token = token;
      
      // Store token in localStorage for persistence
      if (typeof window !== "undefined") {
        localStorage.setItem("tb_token", token);
      }

      return { token };
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    this.token = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("tb_token");
    }
  }

  private getAuthHeaders(): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (this.token) {
      headers["X-Authorization"] = `Bearer ${this.token}`;
    }

    return headers;
  }

  async getAttendanceData(roomId: string, startTime?: string, endTime?: string): Promise<AttendanceData[]> {
    // This will be implemented based on actual ThingsBoard data structure
    // For now, return mock data
    return this.getMockAttendanceData();
  }

  async getStudentByUID(uid: string): Promise<Student | null> {
    // This will be implemented based on actual ThingsBoard data structure
    // For now, return mock data
    return this.getMockStudent(uid);
  }

  async getAllStudents(): Promise<Student[]> {
    // This will be implemented based on actual ThingsBoard data structure
    // For now, return mock data
    return this.getMockStudents();
  }

  // Mock data for development
  private getMockAttendanceData(): AttendanceData[] {
    return [
      {
        uid: "A1:B2:C3:D4:E5:F6",
        timestamp: new Date().toISOString(),
        roomId: "R-101",
        studentId: "STU-001",
        status: "HADIR",
      },
      {
        uid: "A2:B3:C4:D5:E6:F7",
        timestamp: new Date(Date.now() - 300000).toISOString(),
        roomId: "R-101",
        studentId: "STU-002",
        status: "HADIR",
      },
    ];
  }

  private getMockStudent(uid: string): Student | null {
    const students = this.getMockStudents();
    return students.find((s) => s.uid === uid) || null;
  }

  private getMockStudents(): Student[] {
    return [
      {
        id: "STU-001",
        name: "Ahmad Rizky",
        nim: "2023001",
        uid: "A1:B2:C3:D4:E5:F6",
        major: "Teknik Informatika",
      },
      {
        id: "STU-002",
        name: "Siti Nurhaliza",
        nim: "2023002",
        uid: "A2:B3:C4:D5:E6:F7",
        major: "Teknik Informatika",
      },
      {
        id: "STU-003",
        name: "Budi Santoso",
        nim: "2023003",
        uid: "A3:B4:C5:D6:E7:F8",
        major: "Sistem Informasi",
      },
    ];
  }

  // Initialize token from localStorage
  initFromStorage(): void {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("tb_token");
      if (token) {
        this.token = token;
      }
    }
  }
}

export const thingsBoardClient = new ThingsBoardClient();
