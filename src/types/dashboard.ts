export type AppointmentStatus = 'Confirmed' | 'New' | 'Repeat' | 'VIP';

export type QuickAction = {
  id: string;
  title: string;
  icon: string;
};

export type Appointment = {
  id: string;
  customerName: string;
  service: string;
  time: string;
  status: AppointmentStatus;
  notes?: string;
};

export type Dashboard = {
  greeting: string;
  location: string;
  overview: {
    bookings: number;
    walking: number;
    expected: number;
    statusMessage: string;
  };
  nextAppointment: {
    time: string;
    queueCount: number;
  };
  quickActions: QuickAction[];
  appointments: Appointment[];
  dailyTarget: {
    goalAmount: number;
    achievedAmount: number;
    progressPercentage: number;
    note: string;
  };
};
