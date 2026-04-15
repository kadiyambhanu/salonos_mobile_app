import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type StatItemProps = {
  label: string;
  value: number;
  isAccent?: boolean;
};

export function StatItem({label, value, isAccent = false}: StatItemProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.value, isAccent && styles.accentValue]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  value: {
    color: '#FFFFFF',
    fontFamily: 'Inter',
    fontSize: 30,
    fontStyle: 'normal',
    fontWeight: '600',
    letterSpacing: 0.396,
    lineHeight: 36,
  },
  accentValue: {
    color: '#FFBF0A',
  },
  label: {
    color: 'rgba(255, 255, 255, 0.90)',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '400',
    letterSpacing: -0.15,
    lineHeight: 20,
    marginTop: 6,
  },
});
