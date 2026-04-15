import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type DailyTargetCardProps = {
  goalAmount: number;
  achievedAmount: number;
  progressPercentage: number;
  note: string;
};

const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export function DailyTargetCard({
  goalAmount,
  achievedAmount,
  progressPercentage,
  note,
}: DailyTargetCardProps) {
  const progress = Math.min(Math.max(progressPercentage, 0), 100);
  const remainingAmount = Math.max(goalAmount - achievedAmount, 0);

  return (
    <LinearGradient
      colors={['#FBF8EA', '#F3E9C7']}
      end={{x: 1, y: 1}}
      start={{x: 0, y: 0}}
      style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.leftHeader}>
          <View style={styles.iconWrap}>
            <View style={styles.targetRingOuter}>
              <View style={styles.targetRingMiddle}>
                <View style={styles.targetRingInner} />
              </View>
            </View>
          </View>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>Daily Target</Text>
            <Text style={styles.subtitle}>Keep going!</Text>
          </View>
        </View>
        <View style={styles.amountBlock}>
          <Text style={styles.goalLabel}>Goal: {formatCurrency(goalAmount)}</Text>
          <Text style={styles.achievedText}>{formatCurrency(achievedAmount)}</Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, {width: `${progress}%`}]} />
      </View>

      <Text style={styles.remainingText}>
        {`${formatCurrency(remainingAmount)} to reach your goal`}
      </Text>

      <View style={styles.insightPill}>
        <View style={styles.noteIconWrap}>
          <View style={styles.noteBulbTop} />
          <View style={styles.noteBulbBase} />
          <View style={styles.noteBulbRayLeft} />
          <View style={styles.noteBulbRayRight} />
        </View>
        <Text style={styles.noteText}>{note}</Text>
      </View>

      <Pressable style={styles.coachButton}>
        <Text style={styles.coachButtonText}>Open AI Coach</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'stretch',
    alignSelf: 'stretch',
    borderColor: 'rgba(150, 131, 69, 0.25)',
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'column',
    gap: 18,
    marginTop: 12,
    minHeight: 270,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 22,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  leftHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  titleBlock: {
    marginLeft: 12,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: '#FC9A00',
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  targetRingOuter: {
    alignItems: 'center',
    borderColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2.2,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  targetRingMiddle: {
    alignItems: 'center',
    borderColor: '#FFFFFF',
    borderRadius: 7,
    borderWidth: 2.2,
    height: 14,
    justifyContent: 'center',
    width: 14,
  },
  targetRingInner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 2.6,
    height: 5.2,
    width: 5.2,
  },
  title: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 18,
    fontStyle: 'normal',
    fontWeight: '600',
    letterSpacing: -0.35,
    lineHeight: 25,
  },
  subtitle: {
    color: '#57534D',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.1,
    lineHeight: 20,
    marginTop: 1,
  },
  amountBlock: {
    alignItems: 'flex-end',
  },
  goalLabel: {
    color: '#57534D',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.15,
    lineHeight: 20,
  },
  achievedText: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 18,
    fontStyle: 'normal',
    fontWeight: '700',
    letterSpacing: -0.45,
    lineHeight: 27,
    marginTop: 0,
  },
  progressTrack: {
    backgroundColor: '#ECE8DB',
    borderRadius: 999,
    height: 14,
    overflow: 'hidden',
    width: '100%',
  },
  progressFill: {
    backgroundColor: '#F18A00',
    borderRadius: 999,
    height: '100%',
  },
  remainingText: {
    color: '#57534D',
    fontFamily: 'Inter',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.15,
    lineHeight: 20,
  },
  insightPill: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderRadius: 30,
    flexDirection: 'row',
    minHeight: 54,
    paddingHorizontal: 18,
    width: '100%',
  },
  noteIconWrap: {
    height: 22,
    marginRight: 12,
    position: 'relative',
    width: 20,
  },
  noteBulbTop: {
    borderColor: '#E07000',
    borderRadius: 8,
    borderWidth: 2,
    height: 13,
    left: 2,
    position: 'absolute',
    top: 0,
    width: 13,
  },
  noteBulbBase: {
    backgroundColor: '#E07000',
    borderRadius: 1,
    height: 6,
    left: 7,
    position: 'absolute',
    top: 14,
    width: 3,
  },
  noteBulbRayLeft: {
    backgroundColor: '#E07000',
    borderRadius: 1,
    height: 2,
    left: 0,
    position: 'absolute',
    top: 9,
    width: 4,
  },
  noteBulbRayRight: {
    backgroundColor: '#E07000',
    borderRadius: 1,
    height: 2,
    position: 'absolute',
    right: 0,
    top: 9,
    width: 4,
  },
  noteText: {
    color: '#4A4742',
    flex: 1,
    fontFamily: 'Inter',
    fontSize: 16,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.25,
    lineHeight: 24,
  },
  coachButton: {
    alignItems: 'center',
    backgroundColor: '#171311',
    borderRadius: 28,
    justifyContent: 'center',
    marginTop: 2,
    minHeight: 64,
    width: '100%',
  },
  coachButtonText: {
    color: '#FFFFFF',
    fontFamily: 'Inter',
    fontSize: 18,
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.25,
    lineHeight: 27,
  },
});
