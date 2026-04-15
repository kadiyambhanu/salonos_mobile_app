import React from 'react';
import {StyleSheet, View, ViewProps} from 'react-native';

type CardProps = ViewProps & {
  children: React.ReactNode;
};

export function Card({children, style, ...rest}: CardProps) {
  return (
    <View {...rest} style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
});
