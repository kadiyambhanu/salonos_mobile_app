import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export function TopAppBar() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.brandRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>SO</Text>
          </View>
          <Text style={styles.brandText}>SalonOS</Text>
        </View>

        <View style={styles.actionsRow}>
          <View style={styles.iconButton}>
            <View style={styles.globe}>
              <View style={styles.globeVertical} />
              <View style={styles.globeHorizontal} />
            </View>
          </View>
          <View style={styles.iconButton}>
            <View style={styles.bell}>
              <View style={styles.bellTop} />
              <View style={styles.bellBody} />
              <View style={styles.bellClapper} />
            </View>
            <View style={styles.badgeWrap}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#F4F4F4',
    marginBottom: 12,
  },
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    paddingHorizontal: 14,
    paddingTop: 8,
  },
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  logoCircle: {
    alignItems: 'center',
    backgroundColor: '#2B2927',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  brandText: {
    color: '#1F1F1F',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 12,
  },
  actionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: '#EEEEEE',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  globe: {
    alignItems: 'center',
    borderColor: '#4C4743',
    borderRadius: 8,
    borderWidth: 2,
    height: 16,
    justifyContent: 'center',
    width: 16,
  },
  globeVertical: {
    backgroundColor: '#4C4743',
    height: 12,
    position: 'absolute',
    width: 1.5,
  },
  globeHorizontal: {
    backgroundColor: '#4C4743',
    height: 1.5,
    position: 'absolute',
    width: 11,
  },
  bell: {
    alignItems: 'center',
    height: 18,
    justifyContent: 'flex-start',
    width: 16,
  },
  bellTop: {
    backgroundColor: '#4C4743',
    borderRadius: 1.5,
    height: 3,
    width: 4,
  },
  bellBody: {
    borderColor: '#4C4743',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 2,
    height: 12,
    marginTop: 1,
    width: 14,
  },
  bellClapper: {
    backgroundColor: '#4C4743',
    borderRadius: 1.5,
    height: 3,
    marginTop: 1,
    width: 6,
  },
  badgeWrap: {
    position: 'absolute',
    right: -3,
    top: -3,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: '#FF343B',
    borderColor: '#F4F4F4',
    borderRadius: 10,
    borderWidth: 2,
    height: 20,
    justifyContent: 'center',
    width: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  divider: {
    backgroundColor: '#D9D9D9',
    height: 1,
  },
});
