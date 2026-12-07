import { Href, router } from 'expo-router';
import { View, Pressable } from 'react-native'
import type { ComponentProps } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import ThemedText from '../shared/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';

interface Props {
    title: string;
    icon: string;
    name: string;

    isFirts?: boolean;
    isLast?: boolean;
}

const MenuItem = ({ title, icon, name, isFirts = false, isLast = false }: Props) => {
    const routerName = name.split('/')[0];
    const primaryColor = useThemeColor({}, 'primary')
    return (
        <Pressable
            onPress={() => router.push(routerName as Href)}
            className={[
                'flex-row items-center gap-3 bg-white px-5 py-3 dark:bg-black/15',
                isFirts ? 'rounded-t-lg pt-4' : '',
                isLast ? 'rounded-b-lg pb-4' : '',
            ].join(' ')}
        >
            <View className='w-10 items-center justify-center'>
                <Ionicons name={icon as ComponentProps<typeof Ionicons>['name']} size={30} color={primaryColor} />
            </View>
            <ThemedText type='h2' className='mt-0'>
                {title}
            </ThemedText>
        </Pressable>
    )
}

export default MenuItem