import React from 'react'
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

const services = [
  { title: 'Limpeza residencial', subtitle: 'Profissionais qualificados para limpeza rápida e segura.' },
  { title: 'Reparos elétricos', subtitle: 'Assistência especializada para consertos em casa.' },
  { title: 'Aulas particulares', subtitle: 'Encontre profissionais para aulas de reforço e idiomas.' },
]

export default function ServicosScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Serviços</Text>
        <Text style={styles.subtitle}>Navegue por serviços disponíveis e encontre o que precisa rapidamente.</Text>

        {services.map((item) => (
          <View key={item.title} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardText}>{item.subtitle}</Text>
          </View>
        ))}

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('HomeContratante')}>
          <Text style={styles.buttonText}>Voltar para Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#051022' },
  container: { padding: 24, gap: 16 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#afc9ee', marginBottom: 12, lineHeight: 22 },
  card: {
    backgroundColor: '#0f2b47',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 4,
  },
  cardTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  cardText: { color: '#d1dff6', lineHeight: 20 },
  button: {
    marginTop: 20,
    backgroundColor: '#4c8cff',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
})
