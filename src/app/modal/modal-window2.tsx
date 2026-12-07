import ThemedButton from '@/presentation/shared/ThemedButton';
import { router } from 'expo-router';
import ThemedText from '@/presentation/shared/ThemedText'
import ThemedView from '@/presentation/shared/ThemedView'
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';

const ModalScreen = () => {
    return (
        <ThemedView className="flex-1 justify-center items-center" bgColor='#A52182'>
            <ThemedText type={'normal'} >Soy otro modal</ThemedText>
            <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
            <ThemedButton
                onPress={() => router.back()}
            >
                Cerrar Modal
            </ThemedButton>
        </ThemedView>
    )
}

export default ModalScreen