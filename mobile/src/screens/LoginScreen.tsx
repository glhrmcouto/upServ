import React, { useState } from 'react'
import {
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('usuario@upserv.com')
  const [password, setPassword] = useState('123456')

  function handleLogin() {
    if (email.trim().toLowerCase() === 'usuario@upserv.com' && password === '123456') {
      navigation.replace('EscolhaPerfil')
      return
    }
    alert('Credenciais inválidas. Use usuario@upserv.com / 123456.')
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.logoArea}>
          <Text style={styles.logoTitle}>Upserv</Text>
          <Text style={styles.logoSub}>Entre e conecte serviços</Text>
        </View>

        <View style={styles.formArea}>
          <Text style={styles.label}>Seu e-mail</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="usuario@upserv.com"
            placeholderTextColor="#7a8fab"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Digite sua senha"
            placeholderTextColor="#7a8fab"
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#021629' },
  container: { flex: 1, justifyContent: 'space-between' },
  logoArea: { padding: 40, alignItems: 'center' },
  logoTitle: { color: '#8eaaf9', fontSize: 38, fontWeight: '800' },
  logoSub: { color: '#9e9e9e', marginTop: 8, fontSize: 16, textAlign: 'center' },
  formArea: { paddingHorizontal: 24, paddingBottom: 24 },
  label: { color: '#c8d0e7', marginBottom: 10, marginTop: 16 },
  input: {
    backgroundColor: '#24374f',
    color: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#4c8cff',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
})
