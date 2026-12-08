export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 IV', type: 'camera', status: 'available', pricePerDay: 800, year: 2565 },
  { id: 2, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'borrowed', pricePerDay: 1200, year: 2566 },
  { id: 3, name: 'Arduino Uno R4 WiFi', type: 'sensor', status: 'available', pricePerDay: 50, year: 2566 },
  { id: 4, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 450, year: 2564 },
  { id: 5, name: 'Canon EOS R6 Mark II', type: 'camera', status: 'repair', pricePerDay: 850, year: 2565 },
  { id: 6, name: 'Dell XPS 15 9530', type: 'laptop', status: 'available', pricePerDay: 1000, year: 2566 },
  { id: 7, name: 'Raspberry Pi 5 8GB', type: 'sensor', status: 'borrowed', pricePerDay: 120, year: 2567 },
  { id: 8, name: 'BenQ TH585P Projector', type: 'projector', status: 'available', pricePerDay: 500, year: 2565 },
  { id: 9, name: 'DJI Osmo Pocket 3', type: 'camera', status: 'available', pricePerDay: 400, year: 2567 },
  { id: 10, name: 'Ultrasonic Sensor HC-SR04', type: 'sensor', status: 'available', pricePerDay: 20, year: 2560 },
];