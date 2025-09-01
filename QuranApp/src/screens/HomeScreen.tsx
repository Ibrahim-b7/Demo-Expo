import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const quickActions = [
    { title: 'Read Quran', icon: 'book', color: '#4CAF50' },
    { title: 'Prayer Times', icon: 'time', color: '#2196F3' },
    { title: 'Duas', icon: 'heart', color: '#FF5722' },
    { title: 'Qibla', icon: 'compass', color: '#9C27B0' },
  ];

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#2E7D32', '#4CAF50']}
        style={styles.header}
      >
        <Text style={styles.greeting}>Assalamu Alaikum</Text>
        <Text style={styles.date}>{currentDate}</Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.actionCard}>
              <LinearGradient
                colors={[action.color, `${action.color}CC`]}
                style={styles.actionGradient}
              >
                <Ionicons name={action.icon as any} size={32} color="white" />
                <Text style={styles.actionText}>{action.title}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.todaySection}>
          <Text style={styles.sectionTitle}>Today's Reflection</Text>
          <View style={styles.reflectionCard}>
            <Text style={styles.arabicText}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</Text>
            <Text style={styles.translationText}>
              "In the name of Allah, the Most Gracious, the Most Merciful"
            </Text>
            <Text style={styles.verseReference}>Al-Fatiha 1:1</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  date: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    marginTop: 10,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 60) / 2,
    height: 120,
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
  },
  todaySection: {
    marginTop: 20,
  },
  reflectionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  arabicText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  translationText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  verseReference: {
    fontSize: 14,
    textAlign: 'center',
    color: '#999',
  },
});