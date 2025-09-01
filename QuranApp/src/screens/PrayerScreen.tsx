import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function PrayerScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const prayerTimes = [
    { name: 'Fajr', time: '05:30', icon: 'sunrise' },
    { name: 'Dhuhr', time: '12:45', icon: 'sunny' },
    { name: 'Asr', time: '15:30', icon: 'partly-sunny' },
    { name: 'Maghrib', time: '18:15', icon: 'sunset' },
    { name: 'Isha', time: '19:45', icon: 'moon' },
  ];

  const getCurrentPrayer = () => {
    const now = currentTime.getHours() * 60 + currentTime.getMinutes();
    const times = prayerTimes.map(prayer => {
      const [hours, minutes] = prayer.time.split(':').map(Number);
      return hours * 60 + minutes;
    });

    for (let i = 0; i < times.length; i++) {
      if (now < times[i]) {
        return i === 0 ? prayerTimes.length - 1 : i - 1;
      }
    }
    return prayerTimes.length - 1;
  };

  const currentPrayerIndex = getCurrentPrayer();

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#1565C0', '#42A5F5']}
        style={styles.header}
      >
        <Text style={styles.currentTime}>
          {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
        <Text style={styles.location}>📍 Your Location</Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Today's Prayer Times</Text>
        
        {prayerTimes.map((prayer, index) => (
          <TouchableOpacity
            key={prayer.name}
            style={[
              styles.prayerCard,
              index === currentPrayerIndex && styles.currentPrayerCard,
            ]}
          >
            <View style={styles.prayerIcon}>
              <Ionicons
                name={prayer.icon as any}
                size={24}
                color={index === currentPrayerIndex ? '#1565C0' : '#666'}
              />
            </View>
            <View style={styles.prayerInfo}>
              <Text style={[
                styles.prayerName,
                index === currentPrayerIndex && styles.currentPrayerText,
              ]}>
                {prayer.name}
              </Text>
              <Text style={[
                styles.prayerTime,
                index === currentPrayerIndex && styles.currentPrayerText,
              ]}>
                {prayer.time}
              </Text>
            </View>
            {index === currentPrayerIndex && (
              <View style={styles.currentIndicator}>
                <Text style={styles.currentText}>Current</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        <View style={styles.dhikrSection}>
          <Text style={styles.sectionTitle}>Daily Dhikr</Text>
          <View style={styles.dhikrCard}>
            <Text style={styles.dhikrArabic}>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</Text>
            <Text style={styles.dhikrTranslation}>
              "Glory be to Allah and praise be to Him"
            </Text>
            <TouchableOpacity style={styles.dhikrCounter}>
              <Text style={styles.counterText}>Tap to count</Text>
              <Text style={styles.counterNumber}>0</Text>
            </TouchableOpacity>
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
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  currentTime: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  location: {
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
  prayerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  currentPrayerCard: {
    backgroundColor: '#E3F2FD',
    borderLeftWidth: 4,
    borderLeftColor: '#1565C0',
  },
  prayerIcon: {
    width: 50,
    alignItems: 'center',
  },
  prayerInfo: {
    flex: 1,
    marginLeft: 10,
  },
  prayerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  prayerTime: {
    fontSize: 16,
    color: '#666',
  },
  currentPrayerText: {
    color: '#1565C0',
  },
  currentIndicator: {
    backgroundColor: '#1565C0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  currentText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dhikrSection: {
    marginTop: 20,
  },
  dhikrCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dhikrArabic: {
    fontSize: 22,
    color: '#2E7D32',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  dhikrTranslation: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 15,
  },
  dhikrCounter: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  counterText: {
    color: 'white',
    fontSize: 14,
    marginBottom: 5,
  },
  counterNumber: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});