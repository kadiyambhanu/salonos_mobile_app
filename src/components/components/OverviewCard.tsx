import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {Card} from './Card';
import {StatItem} from './StatItem';

type OverviewCardProps = {
  bookings: number;
  walking: number;
  expected: number;
  statusMessage: string;
};

export function OverviewCard({
  bookings,
  walking,
  expected,
  statusMessage,
}: OverviewCardProps) {
  return (
    <Card style={styles.container}>
      <LinearGradient
        colors={['#1C1917', '#292524']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.gradient}>
        <Text style={styles.title}>Today's Overview</Text>
        <View style={styles.statsRow}>
          <StatItem label="Bookings" value={bookings} />
          <StatItem label="Waiting" value={walking} isAccent />
          <StatItem label="Expected" value={expected} />
        </View>
        <View style={styles.footerRow}>
          <View style={styles.dot} />
          <Text style={styles.footerText}>{statusMessage}</Text>
        </View>
      </LinearGradient>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 26,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.22,
    shadowRadius: 16,
    width: '100%',
    elevation: 8,
  },
  gradient: {
    minHeight: 205,
    paddingBottom: 20,
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  title: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 18,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 16,
    minHeight: 92,
    width: '100%',
  },
  footerRow: {
    alignItems: 'center',
    borderTopColor: 'rgba(255,255,255,0.14)',
    borderTopWidth: 1,
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 14,
  },
  dot: {
    backgroundColor: '#10B08B',
    borderRadius: 7,
    height: 14,
    marginRight: 10,
    width: 14,
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.90)',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '400',
    letterSpacing: -0.15,
    lineHeight: 20,
  },
});
