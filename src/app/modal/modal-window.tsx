import ThemedText from '@/presentation/shared/ThemedText'
import ThemedView from '@/presentation/shared/ThemedView'
import ThemedButton from '@/presentation/shared/ThemedButton'
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import { router } from 'expo-router';

const ModalScreen = () => {
    return (
        <ThemedView className="flex-1 justify-center items-center" bgColor='#A52182'>
            <ThemedText type={'normal'} >Soy un modal</ThemedText>
            <ThemedButton
                onPress={() => router.push('/modal/modal-window2')}
            >
                Cerrar Modal
            </ThemedButton>
            <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
        </ThemedView>
    )
}

export default ModalScreen