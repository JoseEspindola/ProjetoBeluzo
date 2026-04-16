import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TextInput } from 'react-native';
import styles from '../styles/lidosStyle';

export default function Lidos() {

  useEffect(() => {
      document.title = "Livros Lidos  ";
    }, []);
  
    const [nota1984, setNota1984] = useState('Ruim');
  const [notaDom, setNotaDom] = useState('Bom');
  const [notaAdmiravel, setNotaAdmiravel] = useState('Podia ser melhor');
  const [notaLaranja, setNotaLaranja] = useState('Péssimo');
  const [notaProcesso, setNotaProcesso] = useState('Tenho nojo');

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Meus Livros Lidos</Text>

      <View style={styles.card}>
        <View style={styles.topRow}>
          <Image source={require('../../assets/images/1984-edicao-especial.jpg')} style={styles.image}/>
          <View style={styles.info}>
            <Text style={styles.bookTitle}>1984</Text>
            <Text style={styles.author}>George Orwell</Text>
            <TextInput
              value={nota1984}
              onChangeText={setNota1984}
              placeholder="Digite sua nota..."
              style={styles.input}
            />
          </View>
        </View>

        <Text style={styles.opinion}>
          Achei a leitura cansativa e pesada. A ideia é interessante, mas o ritmo lento e o clima muito opressor tornaram a experiência pouco envolvente para mim.
        </Text>
      </View>


      <View style={styles.card}>
        <View style={styles.topRow}>
          <Image source={require('../../assets/images/dcasmurro.webp')} style={styles.image}/>
          <View style={styles.info}>
            <Text style={styles.bookTitle}>Dom Casmurro</Text>
            <Text style={styles.author}>Machado de Assis</Text>
            <TextInput
              value={notaDom}
              onChangeText={setNotaDom}
              placeholder="Digite sua nota..."
              style={styles.input}
            />
          </View>
        </View>

        <Text style={styles.opinion}>
          Gostei bastante da narrativa e da ambiguidade da história. A escrita é inteligente e faz refletir sobre confiança e ciúmes.
        </Text>
      </View>


      <View style={styles.card}>
        <View style={styles.topRow}>
          <Image source={require('../../assets/images/admn.webp')} style={styles.image}/>
          <View style={styles.info}>
            <Text style={styles.bookTitle}>Admirável Mundo Novo</Text>
            <Text style={styles.author}>Aldous Huxley</Text>
            <TextInput
              value={notaAdmiravel}
              onChangeText={setNotaAdmiravel}
              placeholder="Digite sua nota..."
              style={styles.input}
            />
          </View>
        </View>

        <Text style={styles.opinion}>
          O conceito é muito interessante, mas senti falta de maior desenvolvimento dos personagens. A leitura é boa, porém não me prendeu totalmente.
        </Text>
      </View>


      <View style={styles.card}>
        <View style={styles.topRow}>
          <Image source={require('../../assets/images/lm.jpg')} style={styles.image}/>
          <View style={styles.info}>
            <Text style={styles.bookTitle}>Laranja Mecânica</Text>
            <Text style={styles.author}>Anthony Burgess</Text>
            <TextInput
              value={notaLaranja}
              onChangeText={setNotaLaranja}
              placeholder="Digite sua nota..."
              style={styles.input}
            />
          </View>
        </View>

        <Text style={styles.opinion}>
          Não gostei da linguagem e da violência excessiva. A leitura foi difícil e não consegui me conectar com a história.
        </Text>
      </View>


      <View style={styles.card}>
        <View style={styles.topRow}>
          <Image source={require('../../assets/images/O-Processo-Franz-Kafka.webp')} style={styles.image}/>
          <View style={styles.info}>
            <Text style={styles.bookTitle}>O Processo</Text>
            <Text style={styles.author}>Franz Kafka</Text>
            <TextInput
              value={notaProcesso}
              onChangeText={setNotaProcesso}
              placeholder="Digite sua nota..."
              style={styles.input}
            />
          </View>
        </View>

        <Text style={styles.opinion}>
          Achei a história confusa e sem sentido. A narrativa é densa e o clima de angústia não me agradou.          
        </Text>
      </View>

    </ScrollView>
  );
}
