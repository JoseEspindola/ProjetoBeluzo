import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#ebdac7',
    },
    content: {
      alignItems: 'center',
      padding: 20,
    },
    avatar: {
      width: 110,
      height: 110,
      borderRadius: 55,
      marginBottom: 10,
      borderWidth: 3,
      borderColor: '#8b3327',
    },
    name: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 20,
      color: '#8b3327',
    },
    table: {
      width: '100%',
      backgroundColor: '#f5efe6',
      borderRadius: 12,
      paddingHorizontal: 15,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: '#e2d2bf',
    },
    label: {
      fontWeight: 'bold',
      color: '#8b3327',
    },
    value: {
      color: '#4b3a2f',
    },
    button: {
      marginTop: 30,
      padding: 15,
      width: '100%',
      backgroundColor: '#8b3327',
      alignItems: 'center',
      borderRadius: 10,
      elevation: 2,
    },
    buttonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
  });