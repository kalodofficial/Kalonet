
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const purple = '#9855F5';

  const Button = ({ title, action }) => (
    <TouchableOpacity style={styles.button} onPress={action}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  if (screen === 'home') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <ScrollView>
          <Text style={styles.logo}>
            KALO<Text style={{ color: purple }}>NET</Text>
          </Text>
          <Text style={styles.subtitle}>CONNECTER LE MONDE.</Text>

          <View style={styles.card}>
            <Text style={styles.heading}>Bienvenue sur KALONET !</Text>
            <Text style={styles.description}>
              Partage tes idées, découvre le monde et rejoins
              une communauté sans frontières.
            </Text>
            <Button
              title="Découvrir KALONET"
              action={() => setScreen('signup')}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>
          KALO<Text style={{ color: purple }}>NET</Text>
        </Text>
        <Text style={styles.subtitle}>CONNECTER LE MONDE.</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>
            {screen === 'signup' ? 'Créer un compte' : 'Bon retour !'}
          </Text>

          <Text style={styles.description}>
            {screen === 'signup'
              ? 'Rejoins notre communauté mondiale.'
              : 'Connecte-toi à ton compte KALONET.'}
          </Text>

          {screen === 'signup' && (
            <TextInput
              style={styles.input}
              placeholder="Nom complet"
              placeholderTextColor="#A69AAF"
              value={name}
              onChangeText={setName}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="Adresse e-mail"
            placeholderTextColor="#A69AAF"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            placeholderTextColor="#A69AAF"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Button
            title={screen === 'signup' ? 'Créer mon compte' : 'Se connecter'}
            action={() => {
              if (
                !email.includes('@') ||
                password.length < 6 ||
                (screen === 'signup' && !name.trim())
              ) {
                alert('Vérifie les informations saisies.');
                return;
              }

              setScreen('home');
            }}
          />

          <TouchableOpacity
            onPress={() =>
              setScreen(screen === 'signup' ? 'login' : 'signup')
            }
            style={{ marginTop: 22 }}
          >
            <Text style={styles.switch}>
              {screen === 'signup'
                ? 'Déjà membre ? Se connecter'
                : 'Pas encore membre ? Créer un compte'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© 2026 KALONET</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100D16',
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 2,
  },
  subtitle: {
    color: '#B7A5C9',
    textAlign: 'center',
    letterSpacing: 3,
    marginBottom: 38,
    marginTop: 6,
    fontSize: 11,
  },
  card: {
    backgroundColor: '#211A2B',
    padding: 23,
    borderRadius: 22,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    color: '#B7A9C5',
    fontSize: 14,
    marginBottom: 24,
    lineHeight: 21,
  },
  input: {
    backgroundColor: '#30263C',
    borderRadius: 12,
    padding: 16,
    color: '#FFFFFF',
    marginBottom: 14,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#9855F5',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  switch: {
    color: '#BB91FF',
    textAlign: 'center',
    fontSize: 14,
  },
  footer: {
    color: '#796C87',
    textAlign: 'center',
    marginTop: 35,
  },
});
