import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ImageSourcePropType } from 'react-native';

type CompactCardProps = {
  title: string;
  description: string;
  image?: ImageSourcePropType;
  onPress: () => void;
};

export function CompactCard({ title, description, image, onPress }: CompactCardProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        {image ? <Image source={image} style={styles.emojiImage} /> : <View style={styles.emoji} />}
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description} numberOfLines={1}>{description}</Text>
        </View>
        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    maxWidth: 380,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emoji: {
    fontSize: 24,
    marginRight: 16,
    backgroundColor: '#EEF2FF', // Lavanda claro
    padding: 8,
    borderRadius: 10,
  },
  emojiImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  content: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E3A8A', // Azul muy oscuro
    marginBottom: 4,
  },
  description: {
    color: '#2563EB', // Azul vivo
    fontSize: 14,
  },
  arrow: {
    fontSize: 20,
    color: '#0EA5E9', // Azul claro
    fontWeight: 'bold',
  },
});