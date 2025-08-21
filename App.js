import { Image, StyleSheet, Text, View } from 'react-native';
import { TextInput, Button, ScrollView } from 'react-native-web';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Hello, World!</Text>
        <a href='https://youtu.be/dQw4w9WgXcQ?si=48eM7Jn8KOryV5lv'><Image source={{ uri: 'https://picsum.photos/300' }}
          style={styles.Image} /></a>
        <TextInput placeholder="Digite algo"
          style={styles.input} />
        <Button title="Enviar" onPress={() => alert('Botão clicado!')} style={styles.Button}/>
        <View style={{ flexDirection: 'row', marginTop: 24 }}>
          <a href='https://youtu.be/dQw4w9WgXcQ?si=48eM7Jn8KOryV5lv'><View style={[styles.box, { backgroundColor: '#f66' }]} /></a>
          <a href='https://youtu.be/dQw4w9WgXcQ?si=48eM7Jn8KOryV5lv'><View style={[styles.box, { backgroundColor: '#6f6' }]} /></a>
          <a href='https://youtu.be/dQw4w9WgXcQ?si=48eM7Jn8KOryV5lv'><View style={[styles.box, { backgroundColor: '#66f' }]} /></a>
        </View>
        <a href='https://youtu.be/dQw4w9WgXcQ?si=48eM7Jn8KOryV5lv'>
        <Ionicons name="checkmark-circle" size={32} color="#ff4" style={{ marginTop: 24 }}/></a>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
  Image: {
    height: 200,
    width: 200,
    borderRadius: 100,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    marginTop: 16,
  },
  box: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginTop: 10,
    marginHorizontal: 4,
  },
  Button: {
    marginTop:40,
    borderRadius: 6,
  }
});