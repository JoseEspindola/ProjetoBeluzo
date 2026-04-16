import React, { useState, useEffect} from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { router } from 'expo-router';
import styles from '../styles/perfilStyle';

export default function Perfil() {

    useEffect(() => {
      document.title = "Perfil";
    }, []);

    const [nome, setNome] = useState('Jeniffer Turin');
    const [sexo, setSexo] = useState('Feminino');
    const [nascimento, setNascimento] = useState('10/06/2007');
    const [livrosLidos, setLivrosLidos] = useState('6');
    const [generoFavorito, setGeneroFavorito] = useState('Ação');
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/80.jpg' }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{nome}</Text>

          <View style={styles.table}>
            <View style={styles.row}><Text style={styles.label}>Nome:</Text><TextInput
          value={nome}
          onChangeText={setNome}
          placeholder="Digite algo..."
        /></View>
            <View style={styles.row}><Text style={styles.label}>Sexo:</Text><TextInput
          value={sexo}
          onChangeText={setSexo}
          placeholder="Digite algo..."
        /></View>
            <View style={styles.row}><Text style={styles.label}>Nascimento:</Text><TextInput
          value={nascimento}
          onChangeText={setNascimento}
          placeholder="Digite algo..."
        /></View>
            <View style={styles.row}><Text style={styles.label}>Livros lidos:</Text><TextInput
          value={livrosLidos.toString()}
          onChangeText={(text) => setLivrosLidos(text)}
          placeholder="Digite algo..."
        /></View>
            <View style={styles.row}><Text style={styles.label}>Gênero favorito:</Text><TextInput
          value={generoFavorito}
          onChangeText={setGeneroFavorito}
          placeholder="Digite algo..."
        /></View>
          </View>

          <TouchableOpacity style={styles.button} onPress={() => router.replace('/')}>
            <Text style={styles.buttonText}>Confirmar Informações</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }
