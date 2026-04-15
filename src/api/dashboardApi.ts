import {API_BASE_URL} from '../config/api';
import {dashboardMockData} from '../data/dashboardMock';
import {Dashboard} from '../types/dashboard';

const DASHBOARD_ENDPOINT = '/dashboard';

const wait = (ms: number) =>
  new Promise<void>(resolve => {
    setTimeout(resolve, ms);
  });

export const getDashboard = async (): Promise<Dashboard> => {
  try {
    const response = await fetch(`${API_BASE_URL}${DASHBOARD_ENDPOINT}`);

    if (!response.ok) {
      throw new Error(`Dashboard API failed with status ${response.status}`);
    }

    const result = (await response.json()) as Partial<Dashboard>;

    const goalAmount = result.dailyTarget?.goalAmount ?? 0;
    const achievedAmount = result.dailyTarget?.achievedAmount ?? 0;
    const progressPercentage =
      goalAmount > 0 ? Math.min((achievedAmount / goalAmount) * 100, 100) : 0;

    return {
      greeting: result.greeting ?? '',
      location: result.location ?? '',
      overview: {
        bookings: result.overview?.bookings ?? 0,
        walking: result.overview?.walking ?? 0,
        expected: result.overview?.expected ?? 0,
        statusMessage: result.overview?.statusMessage ?? '',
      },
      nextAppointment: {
        time: result.nextAppointment?.time ?? '',
        queueCount: result.nextAppointment?.queueCount ?? 0,
      },
      quickActions: result.quickActions ?? [],
      appointments: result.appointments ?? [],
      dailyTarget: {
        goalAmount,
        achievedAmount,
        progressPercentage,
        note: result.dailyTarget?.note ?? '',
      },
    };
  } catch (error) {
    if (__DEV__) {
      await wait(250);
      return dashboardMockData;
    }

    throw error;
  }
};
