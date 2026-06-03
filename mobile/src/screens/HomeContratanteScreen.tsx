import React from 'react'
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

export default function HomeContratanteScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Home Contratante</Text>
        <Text style={styles.subtitle}>Bem-vindo à sua área de gestão. Veja oportunidades e acesse serviços disponíveis.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Visão Geral</Text>
          <Text style={styles.cardText}>Acompanhe pedidos, contatos e propostas em um único lugar.</Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Servicos')}>
            <Text style={styles.buttonText}>Ver Serviços</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.navigate('Trabalhos')}>
            <Text style={styles.buttonSecondaryText}>Buscar Oportunidades</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#021629' },
  container: { padding: 24, gap: 18 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#c4d0e7', fontSize: 16, lineHeight: 24 },
  card: {
    backgroundColor: '#10293f',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  cardTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 10 },
  cardText: { color: '#b8c8e4', lineHeight: 22 },
  buttonRow: { flexDirection: 'row', gap: 12, marginTop: 10 },
  button: {
    flex: 1,
    backgroundColor: '#4c8cff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: '#1f577b',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  buttonSecondaryText: { color: '#d5e3ff', fontWeight: '700' },
})
