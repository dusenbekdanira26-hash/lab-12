import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import { GridLayout, Card } from './src/components/GridLayout';
import { ResponsiveHeader } from './src/components/ResponsiveHeader';
import { FeatureCard } from './src/components/AdaptiveLayout';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Жоғарғы Header */}
      <ResponsiveHeader title="Lab 12 Project" />

      {/* Негізгі контент */}
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <GridLayout columns={2}>
          <Card title="Card 1" subtitle="Subtitle 1" />
          <Card title="Card 2" subtitle="Subtitle 2" />
          <Card title="Card 3" subtitle="Subtitle 3" />
          <Card title="Card 4" subtitle="Subtitle 4" />
        </GridLayout>

        <FeatureCard
          icon="⭐"
          title="Responsive Design"
          description="Flexbox және SafeArea қолданылған адаптивті дизайн үлгісі"
        />
      </ScrollView>

      {/* Төменгі Footer */}
      <ResponsiveHeader title="Footer Section" />
    </SafeAreaView>
  );
}