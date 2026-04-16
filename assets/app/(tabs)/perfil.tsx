import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function Perfil() {
  const [nome, setNome] = useState("Ana Souza");
  const [sexo, setSexo] = useState("Feminino");
  const [nascimento, setNascimento] = useState("15/03/1990");
  const [endereco, setEndereco] = useState("Rua das Flores, 123");
  const [cidade, setCidade] = useState("São Paulo");
  const [estado, setEstado] = useState("SP");
  const [pais, setPais] = useState("Brasil");

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
          style={styles.avatar}
        />
        <Text>{nome}</Text>

        <View style={styles.table}>
          <View style={styles.row}>
            <Text style={styles.label}>Nome:</Text>
            <TextInput  
              value={nome} 
              onChangeText={setNome} 
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Sexo:</Text>
            <TextInput  
              value={sexo} 
              onChangeText={setSexo} 
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Nascimento:</Text>
            <TextInput  
              value={nascimento} 
              onChangeText={setNascimento} 
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Endereço:</Text>
            <TextInput  
              value={endereco} 
              onChangeText={setEndereco} 
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Cidade:</Text>
            <TextInput  
              value={cidade} 
              onChangeText={setCidade} 
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Estado:</Text>
            <TextInput  
              value={estado} 
              onChangeText={setEstado} 
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>País:</Text>
            <TextInput  
              value={pais} 
              onChangeText={setPais} 
            />
          </View>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text>Salvar Alterações</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  table: {
    width: '100%',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontWeight: 'bold',
  },
  button: {
    marginTop: 30,
    padding: 15,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    borderRadius: 5,
  },
});