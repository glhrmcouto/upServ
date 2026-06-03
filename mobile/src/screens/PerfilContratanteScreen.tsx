import React from 'react'
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

export default function PerfilContratanteScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Perfil Contratante</Text>
        <Text style={styles.subtitle}>Você escolheu o perfil de contratante. Aqui você pode encontrar e contratar os melhores prestadores.</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Sobre o perfil</Text>
          <Text style={styles.infoText}>Acesso a propostas, histórico de serviços e contatos dos prestadores.</Text>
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
  safe: { flex: 1, backgroundColor: '#102844' },
  container: { flex: 1, padding: 24, gap: 18 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#c2d7ee', lineHeight: 22 },
  infoCard: {
    backgroundColor: '#0f2a48',
    borderRadius: 16,
    padding: 18,
  },
  infoTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  infoText: { color: '#d2e1f9', lineHeight: 22 },
  button: {
    backgroundColor: '#4c8cff',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  secondaryButton: {
    marginTop: 10,
    backgroundColor: '#1f577b',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: { color: '#d5e9ff', fontWeight: '700' },
})
