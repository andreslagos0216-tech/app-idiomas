// src/components/brand/MowiFox.js
// El zorro oficial de Mówi, usado dentro de la app (bienvenida y cabecera).
import { Image, View, StyleSheet } from 'react-native';

const foxImage = require('../../../public/icon-512.png');

export default function MowiFox({ size = 96 }) {
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size * 0.22 }]}>
      <Image source={foxImage} style={{ width: size, height: size, borderRadius: size * 0.22 }} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden', backgroundColor: '#E0F2FE' },
});
