import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { DefaultCard } from '../components/Cards/DefaultCard';
import { FeaturedCard } from '../components/Cards/FeaturedCard';
import { CompactCard } from '../components/Cards/CompactCard';

export default function CardsScreen() {
  const handlePress = (cardName: string) => {
    Alert.alert('Card Pressed', `You pressed the ${cardName} card!`);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      {/* Header */}
      <View style={{ padding: 16, marginBottom: 8, alignItems: 'center' }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#0F172A', marginBottom: 4 }}>
          Muestra de Tarjetas
        </Text>
        <Text style={{ fontSize: 16, color: '#475569' }}>
          Variantes y estilos de tarjeta
        </Text>
      </View>

      {/* Default Cards Section */}
      <View style={{ 
        padding: 16,
        alignItems: 'center',
        maxWidth: 500,
        width: '100%',
        alignSelf: 'center'
      }}>
  <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, alignSelf: 'flex-start' }}>Tarjetas Estándar</Text>
          <DefaultCard
            title="React Native"
            description="Framework para crear aplicaciones móviles multiplataforma"
            image={{ uri: 'https://picsum.photos/seed/reactnative/800/400' }}
            onPress={() => handlePress('React Native')}
          />
          <DefaultCard
            title="Desarrollo Web"
            description="Aprende las tecnologías más demandadas en desarrollo web"
            image={{ uri: 'https://picsum.photos/seed/webdev/800/400' }}
            onPress={() => handlePress('Desarrollo Web')}
          />
      </View>

      {/* Featured Cards Section */}
      <View style={{ 
        padding: 16,
        alignItems: 'center',
        maxWidth: 500,
        width: '100%',
        alignSelf: 'center'
      }}>
  <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, alignSelf: 'flex-start' }}>Tarjetas Destacadas</Text>
          <FeaturedCard
            title="Curso Full Stack"
            description="¡Conviértete en desarrollador full stack! Aprende frontend, backend y bases de datos"
            image={{ uri: 'https://picsum.photos/seed/fullstack/800/400' }}
            badge="DESTACADO"
            onPress={() => handlePress('Curso Full Stack')}
          />
      </View>

      {/* Compact Cards Section */}
      <View style={{ 
        padding: 16,
        alignItems: 'center',
        maxWidth: 500,
        width: '100%',
        alignSelf: 'center'
      }}>
  <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, alignSelf: 'flex-start' }}>Tarjetas Compactas</Text>
          <CompactCard
            title="HTML & CSS"
            description="Fundamentos del desarrollo web"
            image={{ uri: 'https://picsum.photos/seed/htmlcss/200/200' }}
            onPress={() => handlePress('HTML & CSS')}
          />
          <CompactCard
            title="JavaScript"
            description="El lenguaje de la web"
            image={{ uri: 'https://picsum.photos/seed/javascript/200/200' }}
            onPress={() => handlePress('JavaScript')}
          />
          <CompactCard
            title="Base de Datos"
            description="SQL y NoSQL"
            image={{ uri: 'https://picsum.photos/seed/database/200/200' }}
            onPress={() => handlePress('Base de Datos')}
          />
      </View>
    </ScrollView>
  );
}