import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';

import {Appointment} from '../../types/dashboard';
import {Card} from './Card';
import {Tag} from './Tag';

type AppointmentCardProps = {
  appointment: Appointment;
};

export function AppointmentCard({appointment}: AppointmentCardProps) {
  return (
    <Card style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.textBlock}>
          <Text style={styles.nameText}>{appointment.customerName}</Text>
          <Text style={styles.serviceText}>{appointment.service}</Text>
        </View>
        <View style={styles.timeRow}>
          <Image
            source={require('../../assets/icons/clock-icon.png')}
            style={styles.clockIcon}
          />
          <Text style={styles.timeText}>{appointment.time}</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Tag value={appointment.status} />
      </View>

      {appointment.notes ? (
        <View style={styles.noteContainer}>
          <Text style={styles.noteIcon}>✧</Text>
          <Text style={styles.noteText}>{appointment.notes}</Text>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: '#E3E3E3',
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  topRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textBlock: {
    flex: 1,
    marginRight: 12,
  },
  nameText: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 18,
    fontStyle: 'normal',
    fontWeight: '600',
    letterSpacing: -0.439,
    lineHeight: 27,
  },
  serviceText: {
    color: '#57534D',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.15,
    lineHeight: 20,
    marginTop: 2,
  },
  timeRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 2,
  },
  clockIcon: {
    flexShrink: 0,
    height: 15.993,
    marginRight: 8,
    width: 15.993,
  },
  timeText: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.15,
    lineHeight: 20,
    textAlign: 'right',
  },
  metaRow: {
    alignItems: 'flex-start',
    marginTop: 14,
  },
  noteContainer: {
    alignItems: 'flex-start',
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    flexDirection: 'row',
    gap: 7.992,
    height: 63.989,
    marginTop: 14,
    paddingBottom: 0,
    paddingHorizontal: 11.992,
    paddingTop: 11.992,
  },
  noteIcon: {
    color: '#E07100',
    fontSize: 24,
    lineHeight: 26,
    marginRight: 10,
    marginTop: 2,
  },
  noteText: {
    color: '#47433F',
    flex: 1,
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.18,
    lineHeight: 23,
  },
});
