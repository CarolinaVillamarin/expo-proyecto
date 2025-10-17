import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ImageSourcePropType } from 'react-native';

type DefaultCardProps = {
  title: string;
  description: string;
  image?: ImageSourcePropType;
  onPress: () => void;
};

export function DefaultCard({ title, description, image, onPress }: DefaultCardProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        {image ? (
          <Image source={image} style={styles.media} resizeMode="cover" />
        ) : (
          <View style={styles.mediaPlaceholder} />
        )}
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
    backgroundColor: '#F8FAFC',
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
  emoji: {
    fontSize: 40,
    marginBottom: 16,
    textAlign: 'center',
  },
  media: {
    width: '100%',
    height: 140,
    borderRadius: 12,
    marginBottom: 16,
  },
  mediaPlaceholder: {
    width: '100%',
    height: 140,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#EEF2FF',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111827',
    textAlign: 'center',
  },
  description: {
    color: '#6b7280',
    marginBottom: 20,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#7DD3FC', // Azul claro cómodo
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#0369A1', // Azul profundo para contraste
    fontWeight: 'bold',
    fontSize: 16,
  },
});