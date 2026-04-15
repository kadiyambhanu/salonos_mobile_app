import {Dashboard} from '../types/dashboard';

export const dashboardMockData: Dashboard = {
  greeting: 'Good morning, Priya',
  location: 'Bandra West • Active shift',
  overview: {
    bookings: 24,
    walking: 3,
    expected: 5,
    statusMessage: 'Shared front desk mode active',
  },
  nextAppointment: {
    time: '10:30 AM',
    queueCount: 2,
  },
  quickActions: [
    {id: '1', title: 'Book Walk-in', icon: '⌁'},
    {id: '2', title: 'Check In Client', icon: '⌁'},
    {id: '3', title: 'Bill & Close', icon: '▭'},
    {id: '4', title: 'Call Next Client', icon: '◜'},
  ],
  appointments: [
    {
      id: '1',
      customerName: 'Ananya Patel',
      service: 'Hair Color & Style',
      time: '10:30 AM',
      status: 'VIP',
      notes: 'Prefers cool tones. Last visit: loved the balayage technique.',
    },
    {
      id: '2',
      customerName: 'Rohan Mehta',
      service: "Men's Grooming",
      time: '11:15 AM',
      status: 'New',
      notes: 'First-time client. Please provide consultation.',
    },
    {
      id: '3',
      customerName: 'Kavita Singh',
      service: 'Spa Package',
      time: '12:00 PM',
      status: 'Repeat',
    },
    {
      id: '4',
      customerName: 'Arjun Kumar',
      service: 'Haircut',
      time: '1:30 PM',
      status: 'Confirmed',
    },
  ],
  dailyTarget: {
    goalAmount: 45000,
    achievedAmount: 38200,
    progressPercentage: 85,
    note: '3 clients ready for premium treatments',
  },
};
