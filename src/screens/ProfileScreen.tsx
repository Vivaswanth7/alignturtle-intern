import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';
import { useApp } from '../store/AppProvider';

export default function ProfileScreen() {
  const { profile, saveProfile } = useApp();
  const [name, setName] = useState(profile?.name ?? '');

  const onSave = async () => {
    if (!profile) return;
    const updated = { ...profile, name };
    await saveProfile(updated);
    alert('Saved');
  };

  if (!profile) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />

      <Text style={styles.label}>Mobile</Text>
      <TextInput value={profile.mobile} editable={false} style={[styles.input, { backgroundColor: '#f5f5f5' }]} />

      <Text style={styles.label}>Credits</Text>
      <Text style={{ marginBottom: 12 }}>{profile.credits}</Text>

      <Button title="Save" onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  label: { fontWeight: '700', marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 6, marginTop: 6 },
});
