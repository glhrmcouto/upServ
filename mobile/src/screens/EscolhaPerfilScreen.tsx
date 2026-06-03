import React from 'react'
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

export default function EscolhaPerfilScreen({ navigation }: Props) {
  function selectPerfil(type: 'contratante' | 'prestador') {
    if (type === 'prestador') {
      navigation.replace('PerfilPrestador')
    } else {
      navigation.replace('MainTabs')
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Escolha sua Jornada!</Text>
        <Text style={styles.subtitle}>Selecione o perfil que melhor descreve sua intenção no universo Upserv.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sou Contratante</Text>
          <Text style={styles.cardDescription}>
            Encontre prestadores qualificados e gerencie serviços com segurança.
          </Text>
          <TouchableOpacity style={styles.actionButton} onPress={() => selectPerfil('contratante')}>
            <Text style={styles.actionButtonText}>Selecionar Contratante</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sou Prestador</Text>
          <Text style={styles.cardDescription}>
            Ofereça seus serviços com visibilidade e receba propostas rápidas.
          </Text>
          <TouchableOpacity style={styles.actionButton} onPress={() => selectPerfil('prestador')}>
            <Text style={styles.actionButtonText}>Selecionar Prestador</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#021629' },
  container: { padding: 24, gap: 18 },
  title: { color: '#fff', fontSize: 34, fontWeight: '800', marginBottom: 8 },
  subtitle: { color: '#b9c3d8', marginBottom: 20, fontSize: 16, lineHeight: 24 },
  card: {
    backgroundColor: '#10293f',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  cardTitle: { color: '#fff', fontSize: 22, fontWeight: '700', marginBottom: 10 },
  cardDescription: { color: '#c3d0e7', marginBottom: 18, lineHeight: 22 },
  actionButton: {
    backgroundColor: '#4c8cff',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonText: { color: '#fff', fontWeight: '700' },
})
