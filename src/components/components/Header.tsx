import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type HeaderProps = {
  greeting: string;
  location: string;
};

export function Header({greeting, location}: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.greetingText}>{greeting}</Text>
      <Text style={styles.locationText}>{location}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  greetingText: {
    color: '#1C1917',
    fontFamily: 'Inter',
    fontSize: 24,
    fontStyle: 'normal',
    fontWeight: '600',
    letterSpacing: 0.07,
    lineHeight: 32,
  },
  locationText: {
    color: '#686868',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});
