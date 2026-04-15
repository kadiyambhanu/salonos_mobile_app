import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

type QuickActionButtonProps = {
  title: string;
  icon: string;
  isPrimary?: boolean;
};

export function QuickActionButton({
  title,
  icon,
  isPrimary = false,
}: QuickActionButtonProps) {
  const isCheckInButton = title === 'Check In Client';
  const isBillCloseButton = title === 'Bill & Close';
  const isCallNextButton = title === 'Call Next Client';

  return (
    <Pressable style={[styles.button, isPrimary && styles.primaryButton]}>
      {isPrimary ? (
        <View style={styles.primaryIcon}>
          <View style={styles.primaryIconHead} />
          <View style={styles.primaryIconBody} />
          <View style={styles.primaryIconPlusVertical} />
          <View style={styles.primaryIconPlusHorizontal} />
        </View>
      ) : isCheckInButton ? (
        <View style={styles.checkInIcon}>
          <View style={styles.checkInPerson}>
            <View style={styles.checkInHead} />
            <View style={styles.checkInBody} />
          </View>
          <View style={styles.checkInCheck}>
            <View style={styles.checkInTickStem} />
            <View style={styles.checkInTickArm} />
          </View>
        </View>
      ) : isBillCloseButton ? (
        <View style={styles.billCloseIcon}>
          <View style={styles.billCloseInnerLine} />
        </View>
      ) : isCallNextButton ? (
        <View style={styles.callIcon}>
          <View style={styles.callArcOuter} />
          <View style={styles.callArcInner} />
        </View>
      ) : (
        <Text style={styles.iconText}>{icon}</Text>
      )}
      <Text style={[styles.buttonText, isPrimary && styles.primaryButtonText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E7E5E4',
    borderRadius: 16,
    borderWidth: 1.762,
    flexDirection: 'row',
    flexShrink: 0,
    gap: 7.992,
    height: 55.997,
    justifyContent: 'center',
    paddingLeft: 13.726,
    paddingRight: 13.736,
    width: 170.735,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#1C1917',
    borderColor: '#1C1917',
    borderRadius: 16,
    flexShrink: 0,
    gap: 7.992,
    height: 55.997,
    justifyContent: 'center',
    paddingLeft: 22.672,
    paddingRight: 22.682,
    width: 170.726,
  },
  buttonText: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 16,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.312,
    lineHeight: 24,
    textAlign: 'center',
  },
  iconText: {
    color: '#646464',
    fontSize: 12,
  },
  checkInIcon: {
    alignItems: 'flex-end',
    height: 20,
    position: 'relative',
    width: 20,
  },
  checkInPerson: {
    alignItems: 'flex-start',
    height: 20,
    justifyContent: 'flex-start',
    width: 20,
  },
  checkInHead: {
    borderColor: '#1C1917',
    borderRadius: 3.8,
    borderWidth: 2,
    height: 7.6,
    marginLeft: 1.5,
    width: 7.6,
  },
  checkInBody: {
    borderColor: '#1C1917',
    borderTopLeftRadius: 7.5,
    borderTopRightRadius: 7.5,
    borderWidth: 2,
    borderBottomWidth: 0,
    height: 8.5,
    marginTop: 2.4,
    width: 13.5,
  },
  checkInCheck: {
    alignItems: 'center',
    height: 8,
    justifyContent: 'center',
    position: 'absolute',
    right: -0.5,
    top: 10,
    width: 8,
  },
  checkInTickStem: {
    backgroundColor: '#1C1917',
    borderRadius: 1,
    height: 4,
    left: 1.3,
    position: 'absolute',
    top: 2.6,
    transform: [{rotate: '-42deg'}],
    width: 1.8,
  },
  checkInTickArm: {
    backgroundColor: '#1C1917',
    borderRadius: 1,
    height: 1.8,
    left: 2.5,
    position: 'absolute',
    top: 3.7,
    transform: [{rotate: '40deg'}],
    width: 5.8,
  },
  billCloseIcon: {
    alignItems: 'center',
    borderColor: '#1C1917',
    borderRadius: 3.5,
    borderWidth: 1.666,
    height: 12.6,
    justifyContent: 'center',
    width: 18.661,
  },
  billCloseInnerLine: {
    backgroundColor: '#1C1917',
    borderRadius: 1,
    height: 1.666,
    width: 18.661,
  },
  callIcon: {
    flexShrink: 0,
    height: 19.993,
    marginTop: 1,
    position: 'relative',
    width: 19.993,
  },
  callArcOuter: {
    borderColor: '#1C1917',
    borderRadius: 9,
    borderWidth: 1.8,
    height: 14,
    left: 3.5,
    position: 'absolute',
    top: 3,
    transform: [{rotate: '45deg'}],
    width: 10,
  },
  callArcInner: {
    backgroundColor: '#1C1917',
    borderRadius: 1,
    height: 2.4,
    left: 8.2,
    position: 'absolute',
    top: 8.8,
    transform: [{rotate: '45deg'}],
    width: 4.2,
  },
  primaryIcon: {
    height: 20,
    marginTop: 1,
    position: 'relative',
    width: 20,
  },
  primaryIconHead: {
    borderColor: '#FFFFFF',
    borderRadius: 4,
    borderWidth: 2.2,
    height: 8,
    left: 3,
    position: 'absolute',
    top: 1,
    width: 8,
  },
  primaryIconBody: {
    borderColor: '#FFFFFF',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderWidth: 2.2,
    borderBottomWidth: 0,
    height: 8,
    left: 1,
    position: 'absolute',
    top: 11,
    width: 14,
  },
  primaryIconPlusVertical: {
    backgroundColor: '#FFFFFF',
    borderRadius: 1.1,
    height: 8,
    position: 'absolute',
    right: 1,
    top: 1,
    width: 2.2,
  },
  primaryIconPlusHorizontal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 1.1,
    height: 2.2,
    position: 'absolute',
    right: -1.9,
    top: 3.9,
    width: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
  },
});
