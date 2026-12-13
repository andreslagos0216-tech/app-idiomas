// src/components/brand/FoxVariant.js
// Muestra el zorro de un tema con su accesorio. Usa las imágenes de public/variants.
import { Image, View, StyleSheet } from 'react-native';

const IMAGES = {
  compras: require('../../../public/variants/fox-compras.png'),
  restaurantes: require('../../../public/variants/fox-restaurantes.png'),
  viajes: require('../../../public/variants/fox-viajes.png'),
  salud: require('../../../public/variants/fox-salud.png'),
  trabajo: require('../../../public/variants/fox-trabajo.png'),
  casa: require('../../../public/variants/fox-casa.png'),
  cultura: require('../../../public/variants/fox-cultura.png'),
  deporte: require('../../../public/variants/fox-deporte.png'),
  amistad: require('../../../public/variants/fox-amistad.png'),
};

export default function FoxVariant({ topic, size = 64 }) {
  const img = IMAGES[topic];
  if (!img) return null;
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size * 0.22 }]}>
      <Image source={img} style={{ width: size, height: size }} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
});
