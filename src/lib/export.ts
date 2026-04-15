import * as XLSX from 'xlsx';
import type { AttendanceData, Student } from './thingsboard';

export interface ExportData {
  studentName: string;
  studentNIM: string;
  major: string;
  status: string;
  date: string;
  time: string;
  room: string;
}

export function exportToExcel(attendanceData: AttendanceData[], students: Student[], filename: string = 'attendance-report') {
  // Create export data
  const exportData: ExportData[] = attendanceData.map((attendance) => {
    const student = students.find((s) => s.id === attendance.studentId);
    const date = new Date(attendance.timestamp).toLocaleDateString('id-ID');
    const time = new Date(attendance.timestamp).toLocaleTimeString('id-ID');

    return {
      studentName: student?.name || 'Unknown',
      studentNIM: student?.nim || 'N/A',
      major: student?.major || 'N/A',
      status: attendance.status,
      date,
      time,
      room: attendance.roomId,
    };
  });

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(exportData);

  // Create workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance');

  // Generate and download
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

export function exportToCSV(attendanceData: AttendanceData[], students: Student[], filename: string = 'attendance-report') {
  // Create export data
  const exportData: ExportData[] = attendanceData.map((attendance) => {
    const student = students.find((s) => s.id === attendance.studentId);
    const date = new Date(attendance.timestamp).toLocaleDateString('id-ID');
    const time = new Date(attendance.timestamp).toLocaleTimeString('id-ID');

    return {
      studentName: student?.name || 'Unknown',
      studentNIM: student?.nim || 'N/A',
      major: student?.major || 'N/A',
      status: attendance.status,
      date,
      time,
      room: attendance.roomId,
    };
  });

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(exportData);

  // Generate CSV
  const csv = XLSX.utils.sheet_to_csv(worksheet);

  // Create blob and download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
