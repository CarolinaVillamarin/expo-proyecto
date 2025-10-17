import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ImageSourcePropType } from 'react-native';

type FeaturedCardProps = {
  title: string;
  description: string;
  image?: ImageSourcePropType;
  onPress: () => void;
  badge?: string;
};

export function FeaturedCard({ title, description, image, onPress, badge = 'DESTACADO' }: FeaturedCardProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
        {image ? <Image source={image} style={styles.media} resizeMode="cover" /> : <View style={styles.mediaPlaceholder} />}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={onPress}
        >
          <Text style={styles.buttonText}>Ver más</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#EDF2FF', // Azul muy claro agradable
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 380,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  badgeContainer: {
    backgroundColor: '#BFDBFE', // Azul pastel medio
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 16,
  },
  badgeText: {
    color: '#0F172A', // Texto más oscuro para buen contraste
    fontWeight: 'bold',
    fontSize: 14,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
    textAlign: 'center',
  },
  media: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 16,
  },
  mediaPlaceholder: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#FEF3C7',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A', // Azul muy oscuro
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    color: '#1E40AF', // Azul oscuro
    marginBottom: 20,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#60A5FA', // Conservamos un azul agradable
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});