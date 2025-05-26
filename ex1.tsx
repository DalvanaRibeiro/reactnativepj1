import React from 'react';
import { View, Text, Image, TextInput, ScrollView, Button } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, padding: 40, backgroundColor: '#d0e8f2' }}>
      {/* Imagem no topo */}
      <Image
        source={require('../../assets/images/image_232n_assets.webp')}
        style={{ width: 150, height: 150, alignSelf: 'center', marginBottom: 20 }}
      />

      {/* Título da tela */}
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }}>
        Login no App 232N
      </Text>

      {/* Campo de e-mail */}
      <TextInput
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        style={{
          borderWidth: 2,
          borderColor: '#333',
          padding: 10,
          borderRadius: 8,
          marginBottom: 10,
          backgroundColor: '#fff',
        }}
      />

      {/* Campo de senha */}
      <TextInput
        placeholder="Digite sua senha"
        secureTextEntry
        style={{
          borderWidth: 2,
          borderColor: '#333',
          padding: 10,
          borderRadius: 8,
          marginBottom: 20,
          backgroundColor: '#fff',
        }}
      />

      {/* Botão de login */}
      <Button title="Entrar" onPress={() => alert('Login realizado!')} />

      {/* Dicas adicionais */}
      <ScrollView style={{ marginTop: 30 }}>
        <Text style={{ marginBottom: 5 }}>💡 Dica: use um e-mail válido</Text>
        <Text style={{ marginBottom: 5 }}>🔒 Sua senha deve ter pelo menos 6 caracteres</Text>
        <Text style={{ marginBottom: 5 }}>⚠️ Não compartilhe suas credenciais com ninguém</Text>
        <Text style={{ marginBottom: 5 }}>📲 Caso esqueça sua senha, clique em "Esqueci minha senha"</Text>
        <Text style={{ marginBottom: 5 }}>🧠 Mantenha seu login em local seguro</Text>
        <Text style={{ marginBottom: 5 }}>🚀 Bora codar com segurança!</Text>
        <Text style={{ marginBottom: 5 }}>💡 Dica: use um e-mail válido</Text>
        <Text style={{ marginBottom: 5 }}>🔒 Sua senha deve ter pelo menos 6 caracteres</Text>
        <Text style={{ marginBottom: 5 }}>⚠️ Não compartilhe suas credenciais com ninguém</Text>
        <Text style={{ marginBottom: 5 }}>📲 Caso esqueça sua senha, clique em "Esqueci minha senha"</Text>
        <Text style={{ marginBottom: 5 }}>🧠 Mantenha seu login em local seguro</Text>
        <Text style={{ marginBottom: 5 }}>🚀 Bora codar com segurança!</Text>
      </ScrollView>
    </View>
  );
}
