import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import ThemedTextInput from '@/presentation/shared/ThemedTextInput';
import ThemedCard from '@/presentation/shared/ThemedCard';
import ThemedText from '@/presentation/shared/ThemedText';
import ThemedView from '@/presentation/shared/ThemedView';

const TextInputsScreen = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const isIOS = Platform.OS === 'ios';

  return (
    <KeyboardAvoidingView behavior={isIOS ? "height" : undefined} style={{ flex: 1 }}>
      <ScrollView>
        <ThemedView margin className='flex'>
          <ThemedCard>
            <ThemedTextInput
              value={form.name}
              placeholder="Nombre"
              autoCorrect={false}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />
            <ThemedTextInput
              value={form.email}
              placeholder="Correo electrónico"
              autoCorrect={false}
              keyboardType="email-address"
              onChangeText={(text) => setForm({ ...form, email: text })}
            />
            <ThemedTextInput
              value={form.phone}
              placeholder="Teléfono"
              keyboardType="phone-pad"
              onChangeText={(text) => setForm({ ...form, phone: text })}
            />
          </ThemedCard>

          <ThemedCard>
            <ThemedText type={'normal'} >
              Name: {form.name}
              {'\n'}
              Email: {form.email}
              {'\n'}
              Phone: {form.phone}
            </ThemedText>
          </ThemedCard>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default TextInputsScreen;
