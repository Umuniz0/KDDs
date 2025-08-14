import React from 'react';
import { View, Text, StyleSheet, Switch, Pressable } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useAppSettings } from '@/context/AppSettingsContext';

export default function ProfileScreen() {
  const { language, setLanguage, isPremium, setIsPremium, alertsEnabled, setAlertsEnabled } = useAppSettings();

  const toggleLang = () => setLanguage(language === 'es' ? 'en' : 'es');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <View style={styles.item}>
        <View>
          <Text style={styles.itemTitle}>Idioma</Text>
          <Text style={styles.itemSub}>{language === 'es' ? 'Español' : 'English'}</Text>
        </View>
        <Pressable onPress={toggleLang} style={styles.action}><Text style={styles.actionText}>Cambiar</Text></Pressable>
      </View>

      <View style={styles.item}>
        <View>
          <Text style={styles.itemTitle}>Plan</Text>
          <Text style={styles.itemSub}>{isPremium ? 'Premium' : 'Gratis'}</Text>
        </View>
        <Pressable onPress={() => setIsPremium(!isPremium)} style={styles.action}><Text style={styles.actionText}>{isPremium ? 'Desactivar' : 'Activar'}</Text></Pressable>
      </View>

      <View style={styles.item}>
        <View>
          <Text style={styles.itemTitle}>Alertas</Text>
          <Text style={styles.itemSub}>{alertsEnabled ? 'Activadas' : 'Desactivadas'}</Text>
        </View>
        <Switch value={alertsEnabled} onValueChange={setAlertsEnabled} thumbColor={alertsEnabled ? Colors.dark.secondary : '#444'} trackColor={{ true: '#401a2d', false: '#222' }} />
      </View>

      <Text style={styles.hint}>Ajustes simulados. El cambio de idioma no persiste cadenas en esta versión.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background, padding: 16 },
  title: { color: Colors.dark.text, fontFamily: 'Poppins_600SemiBold', fontSize: 20, marginBottom: 16 },
  item: {
    backgroundColor: Colors.dark.surface,
    borderWidth: 1,
    borderColor: '#1E1E1E',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemTitle: { color: Colors.dark.text, fontFamily: 'Poppins_600SemiBold' },
  itemSub: { color: Colors.dark.textLow, fontFamily: 'Poppins_400Regular' },
  action: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#0F0F10', borderWidth: 1, borderColor: '#1E1E1E' },
  actionText: { color: Colors.dark.primary, fontFamily: 'Poppins_600SemiBold' },
  hint: { color: Colors.dark.textLow, fontFamily: 'Poppins_400Regular', marginTop: 8 },
});