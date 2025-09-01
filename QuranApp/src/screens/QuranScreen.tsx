import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function QuranScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const surahs = [
    { number: 1, name: 'Al-Fatiha', englishName: 'The Opening', verses: 7 },
    { number: 2, name: 'Al-Baqarah', englishName: 'The Cow', verses: 286 },
    { number: 3, name: 'Aal-E-Imran', englishName: 'The Family of Imran', verses: 200 },
    { number: 4, name: 'An-Nisa', englishName: 'The Women', verses: 176 },
    { number: 5, name: 'Al-Maidah', englishName: 'The Table', verses: 120 },
    { number: 6, name: 'Al-Anam', englishName: 'The Cattle', verses: 165 },
    { number: 7, name: 'Al-Araf', englishName: 'The Heights', verses: 206 },
    { number: 8, name: 'Al-Anfal', englishName: 'The Spoils of War', verses: 75 },
    { number: 9, name: 'At-Tawbah', englishName: 'The Repentance', verses: 129 },
    { number: 10, name: 'Yunus', englishName: 'Jonah', verses: 109 },
  ];

  const filteredSurahs = surahs.filter(
    surah =>
      surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      surah.englishName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Surahs..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView style={styles.surahList}>
        {filteredSurahs.map((surah) => (
          <TouchableOpacity key={surah.number} style={styles.surahCard}>
            <View style={styles.surahNumber}>
              <Text style={styles.surahNumberText}>{surah.number}</Text>
            </View>
            <View style={styles.surahInfo}>
              <Text style={styles.surahName}>{surah.name}</Text>
              <Text style={styles.surahEnglishName}>{surah.englishName}</Text>
              <Text style={styles.verseCount}>{surah.verses} verses</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  surahList: {
    flex: 1,
    paddingHorizontal: 15,
  },
  surahCard: {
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
  surahNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  surahNumberText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  surahEnglishName: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  verseCount: {
    fontSize: 12,
    color: '#999',
  },
});