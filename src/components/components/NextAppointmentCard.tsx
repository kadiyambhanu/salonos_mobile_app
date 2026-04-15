import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';

import {Card} from './Card';

type NextAppointmentCardProps = {
  time: string;
  queueCount: number;
};

export function NextAppointmentCard({time, queueCount}: NextAppointmentCardProps) {
  return (
    <View style={styles.row}>
      <Card style={styles.leftCard}>
        <View style={styles.iconPillBlue}>
          <View style={styles.targetIconMask}>
            <Image
              source={require('../../assets/icons/target-icon.png')}
              style={styles.targetIcon}
            />
          </View>
        </View>
        <Text style={styles.timeText}>{time}</Text>
        <Text style={styles.labelText}>Your next appointment</Text>
      </Card>

      <Card style={styles.rightCard}>
        <View style={styles.queueIconContainer}>
          <View style={styles.queueIconTile}>
            <View style={styles.queuePersonIcon}>
              <View style={styles.personHead} />
              <View style={styles.personShoulders} />
              <View style={styles.checkStrokeFirst} />
              <View style={styles.checkStrokeSecond} />
            </View>
          </View>
          <View style={styles.queueDot} />
        </View>
        <Text style={styles.queueCountText}>{queueCount}</Text>
        <Text style={styles.queueLabelText}>Queue needs help</Text>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  leftCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E7E5E4',
    borderRadius: 16,
    borderWidth: 0.587,
    flexShrink: 0,
    height: 133.144,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    width: 168.726,
    elevation: 2,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rightCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFD230',
    borderRadius: 16,
    borderWidth: 0.587,
    flexShrink: 0,
    height: 133.144,
    marginLeft: 10,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    width: 168.735,
    elevation: 2,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 12,
  },
  iconPillBlue: {
    alignItems: 'center',
    backgroundColor: '#E9F0FF',
    borderRadius: 10,
    height: 20,
    justifyContent: 'center',
    marginBottom: 14,
    width: 20,
  },
  targetIconMask: {
    flexShrink: 0,
    height: 19.993,
    overflow: 'hidden',
    width: 19.993,
  },
  targetIcon: {
    height: 24,
    left: -2,
    top: -2,
    width: 24,
  },
  queueIconContainer: {
    marginBottom: 0,
    position: 'relative',
    width: 39.995,
  },
  queueIconTile: {
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    height: 39.995,
    justifyContent: 'center',
    width: 39.995,
  },
  queuePersonIcon: {
    height: 19.993,
    position: 'relative',
    width: 19.993,
  },
  personHead: {
    borderColor: '#BB4D00',
    borderRadius: 4.5,
    borderWidth: 1.5,
    left: 6,
    position: 'absolute',
    top: 1,
    height: 9,
    width: 9,
  },
  personShoulders: {
    borderBottomWidth: 0,
    borderColor: '#BB4D00',
    borderRadius: 6,
    borderWidth: 1.5,
    left: 3,
    position: 'absolute',
    top: 11,
    height: 8,
    width: 14,
  },
  checkStrokeFirst: {
    backgroundColor: '#BB4D00',
    borderRadius: 1,
    height: 2,
    position: 'absolute',
    right: 3,
    top: 11,
    transform: [{rotate: '38deg'}],
    width: 5,
  },
  checkStrokeSecond: {
    backgroundColor: '#BB4D00',
    borderRadius: 1,
    height: 2,
    position: 'absolute',
    right: -1,
    top: 9,
    transform: [{rotate: '-46deg'}],
    width: 9,
  },
  queueDot: {
    backgroundColor: '#FE9A00',
    borderRadius: 19704000,
    height: 11.992,
    opacity: 0.6943,
    position: 'absolute',
    right: -2,
    top: -2,
    width: 11.992,
  },
  timeText: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 20,
    fontStyle: 'normal',
    fontWeight: '600',
    letterSpacing: -0.449,
    lineHeight: 28,
  },
  labelText: {
    color: '#8A8A8A',
    fontSize: 11,
    marginTop: 6,
  },
  queueCountText: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 20,
    fontStyle: 'normal',
    fontWeight: '600',
    letterSpacing: -0.449,
    lineHeight: 28,
  },
  queueLabelText: {
    color: '#CA5D00',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.15,
    lineHeight: 20,
    marginTop: 1,
  },
});
