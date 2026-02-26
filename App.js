import * as React from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// ==========================================
// 1. DADOS ESTÁTICOS (Apenas para visualização)
// ==========================================
const contatosEstaticos = [
  { id: '1', nome: 'Marcos Andrade', telefone: '81 988553424', email: 'mand@gmail.com' },
  { id: '2', nome: 'Patrícia Tavares', telefone: '81 998765332', email: 'patty@gmail.com' },
  { id: '3', nome: 'Rodrigo Antunes', telefone: '81 987765525', email: 'rodrigo@gmail.com' },
];

// ==========================================
// 2. TELAS DO APLICATIVO
// ==========================================

// TELA 1: LOGIN
function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Ionicons name="person-circle-outline" size={100} color="black" />
      
      <Text style={styles.label}>login</Text>
      <TextInput style={styles.input} />
      
      <Text style={styles.label}>senha</Text>
      <TextInput style={styles.input} secureTextEntry />
      
      <View style={styles.buttonContainer}>
        <Button title="Login" color="#1E90FF" onPress={() => navigation.navigate('Lista de Contatos')} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Cadastre-se" color="#FF0000" onPress={() => navigation.navigate('Cadastro de Usuários')} />
      </View>
    </View>
  );
}

// TELA 2: CADASTRO DE USUÁRIOS
function UserRegistrationScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>CADASTRO DE USUÁRIOS</Text>
      <Ionicons name="person" size={80} color="black" style={{ alignSelf: 'center' }} />

      <TextInput style={styles.input} placeholder="nome" />
      <TextInput style={styles.input} placeholder="cpf" keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="email" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="senha" secureTextEntry />

      <View style={styles.buttonContainer}>
        <Button title="Salvar" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

// TELA 3: LISTA DE CONTATOS
function ContactListScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Alteração/Exclusão de Contatos', { contact: item })}
    >
      <Text style={styles.cardTitle}>{item.nome}</Text>
      <Text>{item.telefone}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={contatosEstaticos}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

// TELA 4: CADASTRO DE CONTATO
function ContactRegistrationScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>CADASTRO DE CONTATO</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput style={styles.input} />

      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} keyboardType="email-address" />

      <Text style={styles.label}>Telefone</Text>
      <TextInput style={styles.input} keyboardType="phone-pad" />

      <View style={styles.buttonContainer}>
        <Button title="Salvar" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

// TELA 5: ALTERAÇÃO/EXCLUSÃO DE CONTATOS
function EditContactScreen({ route, navigation }) {
  const { contact } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>ALTERAÇÃO/EXCLUSÃO DE CONTATOS</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput style={styles.input} defaultValue={contact?.nome} />

      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} defaultValue={contact?.email} keyboardType="email-address" />

      <Text style={styles.label}>Telefone</Text>
      <TextInput style={styles.input} defaultValue={contact?.telefone} keyboardType="phone-pad" />

      <View style={styles.buttonContainer}>
        <Button title="Alterar" onPress={() => navigation.goBack()} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Excluir" color="#FF0000" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

// Tela principal do aplicativo

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />
        
        <Stack.Screen 
          name="Cadastro de Usuários" 
          component={UserRegistrationScreen} 
        />
        
        <Stack.Screen 
          name="Lista de Contatos" 
          component={ContactListScreen} 
          options={({ navigation }) => ({
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Cadastro de Contato')}>
                <Ionicons name="add-circle-outline" size={30} color="black" style={{ marginRight: 10 }} />
              </TouchableOpacity>
            ),
          })}
        />
        
        <Stack.Screen 
          name="Cadastro de Contato" 
          component={ContactRegistrationScreen} 
        />
        
        <Stack.Screen 
          name="Alteração/Exclusão de Contatos" 
          component={EditContactScreen} 
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Stylesheet

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  listContainer: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  buttonContainer: {
    marginTop: 10,
  },
  card: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'column',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});