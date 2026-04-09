import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const FeatureCard = ({ icon, title, description }: { icon: string; title: string; description: string }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#e6f7ff',
    padding: 16,
    borderRadius: 8,
    marginTop: 12,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    marginTop: 4,
    color: '#333',
  },
});