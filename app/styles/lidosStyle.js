import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#ebdac7',
    padding: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8b3327',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#f5efe6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },

  topRow: {
    flexDirection: 'row',
    gap: 12,
  },

  image: {
    width: 80,
    height: 120,
    borderRadius: 8,
  },

  info: {
    flex: 1,
    justifyContent: 'center',
  },

  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8b3327',
  },

  author: {
    fontSize: 14,
    color: '#4b3a2f',
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: '#e2d2bf',
    padding: 6,
    borderRadius: 6,
    backgroundColor: '#fff',
  },

  opinion: {
    marginTop: 12,
    fontSize: 14,
    color: '#4b3a2f',
  },
});