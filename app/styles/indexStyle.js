import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    width: '85%',
    alignSelf: 'center',
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(39, 23, 12, 0.77)',
  },

  title: { 
    fontSize: 43,
    fontWeight: 'bold', 
    marginBottom: 6,
    color: '#fad7c2',
  },

  subtitle: {
    fontSize: 24, 
    color: '#fad7c2',
    fontWeight: 'bold', 
    marginBottom: 30,
    textAlign: 'center',
  },

  button: {
    width: 320,
    height: 120,
    backgroundColor: '#ebdac7',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },

  text: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'rgba(39, 23, 12)',
    
  },

  arrow: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#000000',
  },
  
  image:{
    flex: 1,
    justifyContent:'center', 
    alignItems:'center'
  }

});