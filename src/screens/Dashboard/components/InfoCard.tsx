import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type InfoCardProps = {
  value: string | number;
  label: string;
  icon: string;
  highlight?: boolean;
  showAlertDot?: boolean;
};

export function InfoCard({
  value,
  label,
  icon,
  highlight = false,
  showAlertDot = false,
}: InfoCardProps) {
  return (
    <View style={[styles.container, highlight && styles.highlightContainer]}>
      <View style={[styles.iconWrap, highlight && styles.highlightIconWrap]}>
        <Text style={[styles.iconText, highlight && styles.highlightIconText]}>
          {icon}
        </Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.valueText}>{value}</Text>
        {showAlertDot ? <View style={styles.alertDot} /> : null}
      </View>
      <Text style={styles.labelText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    minHeight: 102,
    paddingHorizontal: 10,
    paddingVertical: 10,
    shadowColor: '#111827',
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  highlightContainer: {
    borderColor: '#F7D9B2',
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: '#E8F0FE',
    borderRadius: 10,
    height: 18,
    justifyContent: 'center',
    marginBottom: 8,
    width: 18,
  },
  highlightIconWrap: {
    backgroundColor: '#FFF1E6',
  },
  iconText: {
    color: '#5B8DEF',
    fontSize: 10,
  },
  highlightIconText: {
    color: '#F59E0B',
  },
  valueRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  valueText: {
    color: '#0F172A',
    fontSize: 21,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  alertDot: {
    backgroundColor: '#FB923C',
    borderRadius: 3,
    height: 6,
    marginLeft: 4,
    marginTop: 1,
    width: 6,
  },
  labelText: {
    color: '#9CA3AF',
    fontSize: 9.5,
    fontWeight: '500',
    marginTop: 2,
  },
});
