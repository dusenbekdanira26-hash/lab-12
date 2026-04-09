import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const GridLayout = ({ children, columns }: { children: React.ReactNode; columns: number }) => {
  return <View style={[styles.grid, { flexDirection: 'row', flexWrap: 'wrap' }]}>{children}</View>;
};

export const Card = ({ title, subtitle }: { title: string; subtitle: string }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#f0f0f0',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
  },
});