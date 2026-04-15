import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {AppointmentStatus} from '../../types/dashboard';

type TagProps = {
  value: AppointmentStatus;
};

export function Tag({value}: TagProps) {
  const labelByValue: Record<AppointmentStatus, string> = {
    Confirmed: 'Confirmed',
    New: 'New',
    Repeat: 'Repeat',
    VIP: 'VIP',
  };

  return (
    <View style={[styles.container, tagStyles[value].container]}>
      {value === 'VIP' ? <Text style={styles.icon}>☆</Text> : null}
      <Text style={[styles.text, tagStyles[value].text]}>{labelByValue[value]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 5.992,
    height: 23.984,
    justifyContent: 'center',
    paddingHorizontal: 9.992,
    paddingVertical: 3.991,
  },
  icon: {
    color: '#E06A00',
    fontSize: 12,
    lineHeight: 16,
  },
  text: {
    fontFamily: 'Inter',
    fontSize: 12,
    letterSpacing: -0.12,
    fontWeight: '600',
    lineHeight: 16,
  },
});

const tagStyles = {
  Confirmed: StyleSheet.create({
    container: {backgroundColor: '#E5F8E8'},
    text: {color: '#2E7D32'},
  }),
  New: StyleSheet.create({
    container: {backgroundColor: '#E6F0FF'},
    text: {color: '#2D64C8'},
  }),
  Repeat: StyleSheet.create({
    container: {backgroundColor: '#FEF3C7'},
    text: {color: '#A16207'},
  }),
  VIP: StyleSheet.create({
    container: {backgroundColor: '#FEF3C6'},
    text: {color: '#CA5D00'},
  }),
} as const;
