import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ClassItem } from '../types';

type Props = {
  item: ClassItem;
  onQuickBook: (id: string) => void;
};

const ClassCard: React.FC<Props> = ({ item, onQuickBook }) => {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.meta}>{item.level} • {item.instructor} • {item.center}</Text>
      </View>
      <TouchableOpacity
        style={[styles.button, item.isBooked ? styles.buttonBooked : null]}
        onPress={() => onQuickBook(item.id)}
        disabled={!!item.isBooked}
      >
        <Text style={styles.buttonText}>{item.isBooked ? 'Booked' : 'Quick Book'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { marginTop: 6, color: '#555' },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#2b6cb0',
    borderRadius: 6,
  },
  buttonBooked: { backgroundColor: '#9ae6b4' },
  buttonText: { color: '#fff', fontWeight: '600' },
});

export default ClassCard;
