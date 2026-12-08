export type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-01', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'สมหญิง รักเรียน', date: '2026-12-01', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-12-02', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-12-02', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'อนุชา พรหมมา', date: '2026-12-03', startHour: 8, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'สิรินทร์ ใจงาม', date: '2026-12-03', startHour: 15, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'สมชาย ใจดี', date: '2026-12-04', startHour: 11, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'กิตติพงษ์ มั่นคง', date: '2026-12-04', startHour: 16, hours: 1 },
  { id: 9, room: 'R301', bookedBy: 'นภาพร แสงสว่าง', date: '2026-12-05', startHour: 9, hours: 3 },
  { id: 10, room: 'R401', bookedBy: 'วรพล ชัยชนะ', date: '2026-12-05', startHour: 13, hours: 2 },
];