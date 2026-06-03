import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import LoginScreen from './src/screens/LoginScreen'
import EscolhaPerfilScreen from './src/screens/EscolhaPerfilScreen'
import HomeContratanteScreen from './src/screens/HomeContratanteScreen'
import ServicosScreen from './src/screens/ServicosScreen'
import TrabalhosScreen from './src/screens/TrabalhosScreen'
import PerfilContratanteScreen from './src/screens/PerfilContratanteScreen'
import PerfilPrestadorScreen from './src/screens/PerfilPrestadorScreen'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4c8cff',
        tabBarInactiveTintColor: '#b9c3d8',
        tabBarStyle: { backgroundColor: '#021629', borderTopColor: '#0e2c4a' },
        tabBarLabelStyle: { fontSize: 12 },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home'

          if (route.name === 'Servicos') iconName = 'briefcase'
          if (route.name === 'Trabalhos') iconName = 'search'
          if (route.name === 'Perfil') iconName = 'person'

          return <Ionicons name={iconName} size={size} color={color} />
        },
      })}
    >
      <Tab.Screen name="HomeContratante" component={HomeContratanteScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="Servicos" component={ServicosScreen} options={{ title: 'Serviços' }} />
      <Tab.Screen name="Trabalhos" component={TrabalhosScreen} options={{ title: 'Buscas' }} />
      <Tab.Screen name="Perfil" component={PerfilContratanteScreen} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  )
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="EscolhaPerfil" component={EscolhaPerfilScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="PerfilPrestador" component={PerfilPrestadorScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
