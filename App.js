import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, FlatList } from 'react-native';
import * as Contacts from 'expo-contacts';
import * as SMS from 'expo-sms';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useState } from 'react';
import { Alert } from 'react-native';

export default function App() {


  const [contact, setContact] = useState({});
  const [contactList, setContactList] = useState([]);

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync(
        { fields: [Contacts.Fields.PhoneNumbers] }
      );

      if (data.length > 0) {
        setContact(data[0]);
 //       console.log(data[0]);
        setContactList(data);
      }
      else {
        Alert.alert("Warning", "No contacts found.");
      }
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={{ padding: 20, width: '100%', height: '93%' }}>
        <FlatList
          data={contactList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
              <Text style={{ fontSize: 18 }}>{item.name}</Text>
              {item.phoneNumbers?.[0] && (
                <Text style={{ fontSize: 16, color: 'gray' }}>{item.phoneNumbers[0].number}</Text>
              )}
            </View>
          )}
        />
      </View>
      <StatusBar style="auto" />
      <View style={[styles.container, { height: '7%' }]}>
        <Button title="Get Contacts" onPress={getContacts} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 0,
    padding: 0,
  },
});
