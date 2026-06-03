import React from 'react'
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

const opportunities = [
  { title: 'Projeto de design', detail: 'Precisa-se de designer para identidade visual.' },
  { title: 'Instalação de rede', detail: 'Serviço de cabeamento para escritório.' },
  { title: 'Revisão fiscal', detail: 'Suporte contábil para pequenas empresas.' },
]

export default function TrabalhosScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Buscas</Text>
        <Text style={styles.subtitle}>Oportunidades abertas para profissionais e prestadores.</Text>

        {opportunities.map((item) => (
          <View key={item.title} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardText}>{item.detail}</Text>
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
  safe: { flex: 1, backgroundColor: '#081424' },
  container: { padding: 24, gap: 16 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#aec9e7', marginBottom: 12, lineHeight: 22 },
  card: {
    backgroundColor: '#0f354d',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  cardTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  cardText: { color: '#d5e3f7', lineHeight: 20 },
  button: {
    marginTop: 20,
    backgroundColor: '#4c8cff',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
})
