import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList, Button, TouchableOpacity } from 'react-native';
import { useApp } from '../store/AppProvider';
import ClassCard from '../components/ClassCard';
import { uniqueInstructors } from '../data/mockClasses';

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;

export default function HomeScreen({ navigation }: any) {
  const { classes, loading, filters, setLevelFilter, setInstructorFilter, clearFilters, quickBook } = useApp();

  const filtered = useMemo(() => {
    return classes.filter(c => {
      if (filters.level && filters.level !== 'All' && c.level !== filters.level) return false;
      if (filters.instructor && filters.instructor !== '' && c.instructor !== filters.instructor) return false;
      return true;
    });
  }, [classes, filters]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 12 }}>Loading classes...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Classes</Text>
        <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
      </View>

      <View style={styles.filterRow}>
        {levels.map(l => (
          <TouchableOpacity key={l} style={[styles.chip, filters.level === l ? styles.chipActive : null]} onPress={() => setLevelFilter(l === 'All' ? 'All' : (l as any))}>
            <Text style={filters.level === l ? styles.chipTextActive : styles.chipText}>{l}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.instructorPicker} onPress={() => setInstructorFilter(filters.instructor ? undefined : uniqueInstructors[0])}>
          <Text>{filters.instructor ? `Instructor: ${filters.instructor}` : 'Instructor: All'}</Text>
        </TouchableOpacity>

        <Button title="Clear" onPress={clearFilters} />
      </View>

      {filtered.length === 0 ? (
        <View style={styles.center}>
          <Text>No classes match your filters.</Text>
          <Button title="Clear Filters" onPress={clearFilters} />
        </View>
      ) : (
        <FlatList data={filtered} keyExtractor={i => i.id} renderItem={({ item }) => <ClassCard item={item} onQuickBook={quickBook} />} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '700' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, alignItems: 'center', gap: 8, flexWrap: 'wrap' as any },
  chip: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 20, backgroundColor: '#eee', marginRight: 8, marginVertical: 6 },
  chipActive: { backgroundColor: '#2b6cb0' },
  chipText: { color: '#333' },
  chipTextActive: { color: '#fff' },
  instructorPicker: { padding: 8, marginLeft: 8 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
