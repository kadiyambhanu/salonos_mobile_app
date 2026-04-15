import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

const tabs = [
  {label: 'Today', key: 'today', icon: 'T'},
  {label: 'Schedule', key: 'schedule', icon: 'S'},
  {label: 'Service', key: 'service', icon: 'SV'},
  {label: 'Desk', key: 'desk', icon: 'D'},
  {label: 'Coach', key: 'coach', icon: 'C'},
  {label: 'Profile', key: 'profile', icon: 'P'},
];

const renderIcon = (icon: string, isActive: boolean) => (
  <Text style={[styles.icon, isActive && styles.activeIcon]}>{icon}</Text>
);

export function BottomTabBar() {
  return (
    <View style={styles.container}>
      {tabs.map(tab => {
        const isActive = tab.key === 'schedule';
        return (
          <View key={tab.label} style={styles.tabItem}>
            <View style={[styles.tabInner, isActive && styles.activeTabInner]}>
              {renderIcon(tab.icon, isActive)}
              <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
                {tab.label}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F4F4F4',
    borderRadius: 2,
    flexDirection: 'row',
    justifyContent: 'space-around',
    left: 10,
    position: 'absolute',
    right: 10,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.22,
    shadowRadius: 20,
    bottom: 10,
    paddingBottom: 10,
    paddingHorizontal: 8,
    paddingTop: 10,
    zIndex: 20,
    elevation: 10,
  },
  tabItem: {
    alignItems: 'center',
    flex: 1,
  },
  tabInner: {
    alignItems: 'center',
    borderRadius: 28,
    justifyContent: 'center',
    minHeight: 72,
    minWidth: 84,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  activeTabInner: {
    backgroundColor: '#181312',
  },
  tabLabel: {
    color: '#47423F',
    fontFamily: 'Inter',
    fontSize: 34 / 3,
    fontWeight: '500',
    lineHeight: 16,
    marginTop: 6,
  },
  icon: {
    color: '#5B5754',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
  },
  activeIcon: {
    color: '#FFFFFF',
  },
  activeTabLabel: {
    color: '#FFFFFF',
  },
});
