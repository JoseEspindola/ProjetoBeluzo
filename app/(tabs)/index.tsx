import { useEffect } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, } from 'react-native';
import { router } from 'expo-router';
import styles from '../styles/indexStyle';

export default function HomeScreen() {

  useEffect(() => {
    document.title = "Estante Infinita";
  }, []);

  return (
    <ImageBackground
      source={require('../../assets/images/b.avif')}
      style={styles.image}
      resizeMode="cover">
      <View style={styles.container}>
        <Text style={styles.title}>Bem vindo(a)!</Text>

        <Text style={styles.subtitle}>
          Esta é a sua biblioteca pessoal.
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => router.replace('/livrosLidos')}>
          <Text style={styles.text}>
            Livros Lidos
          </Text>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
      
    </ImageBackground>
  
  );
}
