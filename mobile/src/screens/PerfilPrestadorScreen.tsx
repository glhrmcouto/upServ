import React from 'react'
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

export default function PerfilPrestadorScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Perfil Prestador</Text>
        <Text style={styles.subtitle}>Você escolheu o perfil de prestador. Aqui você encontra clientes e publica seus serviços.</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Sobre o perfil</Text>
          <Text style={styles.infoText}>Gerencie propostas, apresente seu portfólio e receba contatos de contratantes.</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Servicos')}>
          <Text style={styles.buttonText}>Ver Serviços</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('HomeContratante')}>
          <Text style={styles.secondaryButtonText}>Ir para Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0c3c76' },
  container: { flex: 1, padding: 24, gap: 18 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#d7e5fb', lineHeight: 22 },
  infoCard: {
    backgroundColor: '#0a2d57',
    borderRadius: 16,
    padding: 18,
  },
  infoTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  infoText: { color: '#d3e3fb', lineHeight: 22 },
  button: {
    backgroundColor: '#4c8cff',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  secondaryButton: {
    marginTop: 10,
    backgroundColor: '#1d4f7c',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: { color: '#d7ecff', fontWeight: '700' },
})
