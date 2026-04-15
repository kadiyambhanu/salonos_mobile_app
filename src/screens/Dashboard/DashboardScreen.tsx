import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {getDashboard} from '../../api/dashboardApi';
import {Appointment, Dashboard} from '../../types/dashboard';
import {
  AppointmentCard,
  BottomTabBar,
  DailyTargetCard,
  Header,
  NextAppointmentCard,
  OverviewCard,
  QuickActionButton,
  TopAppBar,
} from '../../components/components';

type FetchState = 'loading' | 'success' | 'empty' | 'error';

export function DashboardScreen() {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [fetchState, setFetchState] = useState<FetchState>('loading');

  const fetchDashboard = useCallback(async () => {
    try {
      setFetchState('loading');
      const response = await getDashboard();

      if (!response) {
        setDashboard(null);
        setFetchState('empty');
        return;
      }

      setDashboard(response);
      setFetchState('success');
    } catch {
      setDashboard(null);
      setFetchState('error');
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const renderContent = () => {
    if (fetchState === 'loading') {
      return (
        <View style={styles.centerStateContainer}>
          <ActivityIndicator size="large" color="#111827" />
          <Text style={styles.stateText}>Loading dashboard...</Text>
        </View>
      );
    }

    if (fetchState === 'error') {
      return (
        <View style={styles.centerStateContainer}>
          <Text style={styles.stateTitle}>Could not load dashboard</Text>
          <Text style={styles.stateText}>Please check your connection and retry.</Text>
          <Pressable style={styles.retryButton} onPress={fetchDashboard}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </Pressable>
        </View>
      );
    }

    if (fetchState === 'empty' || !dashboard) {
      return (
        <View style={styles.centerStateContainer}>
          <Text style={styles.stateTitle}>No dashboard data</Text>
          <Text style={styles.stateText}>There is nothing to show right now.</Text>
        </View>
      );
    }

    return (
      <>
        <TopAppBar />
        <FlatList
          data={dashboard.appointments}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              <Header greeting={dashboard.greeting} location={dashboard.location} />

              <OverviewCard
                bookings={dashboard.overview.bookings}
                walking={dashboard.overview.walking}
                expected={dashboard.overview.expected}
                statusMessage={dashboard.overview.statusMessage}
              />

              <NextAppointmentCard
                time={dashboard.nextAppointment.time}
                queueCount={dashboard.nextAppointment.queueCount}
              />

              <View style={styles.quickActionsTitleRow}>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
              </View>
              <View style={styles.actionsRow}>
                {dashboard.quickActions.slice(0, 2).map((action, index) => (
                  <React.Fragment key={action.id}>
                    <QuickActionButton
                      title={action.title}
                      icon={action.icon}
                      isPrimary={index === 0}
                    />
                    {index === 0 ? <View style={styles.actionSpacer} /> : null}
                  </React.Fragment>
                ))}
              </View>
              <View style={styles.actionsRow}>
                {dashboard.quickActions.slice(2, 4).map((action, index) => (
                  <React.Fragment key={action.id}>
                    <QuickActionButton title={action.title} icon={action.icon} />
                    {index === 0 ? <View style={styles.actionSpacer} /> : null}
                  </React.Fragment>
                ))}
              </View>

              <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
            </>
          }
          renderItem={({item}: {item: Appointment}) => (
            <AppointmentCard appointment={item} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyAppointmentsContainer}>
              <Text style={styles.stateText}>No upcoming appointments.</Text>
            </View>
          }
          ListFooterComponent={
            <DailyTargetCard
              goalAmount={dashboard.dailyTarget.goalAmount}
              achievedAmount={dashboard.dailyTarget.achievedAmount}
              progressPercentage={dashboard.dailyTarget.progressPercentage}
              note={dashboard.dailyTarget.note}
            />
          }
        />
        <BottomTabBar />
      </>
    );
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F4F4" />
      <View style={styles.container}>{renderContent()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#F4F4F4',
    flex: 1,
  },
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 116,
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  sectionTitle: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
    marginTop: 6,
  },
  quickActionsTitleRow: {
    alignItems: 'center',
    alignSelf: 'stretch',
    flexDirection: 'row',
    paddingRight: 237.454,
  },
  actionsRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  actionSpacer: {
    width: 10,
  },
  centerStateContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  stateTitle: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '700',
  },
  stateText: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#111827',
    borderRadius: 10,
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyAppointmentsContainer: {
    paddingVertical: 20,
  },
});
