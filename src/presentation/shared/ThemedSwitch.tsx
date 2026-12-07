import { Platform, Pressable, Switch, View } from 'react-native'
import ThemedText from './ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';

interface Props {
    text?: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
    className?: string;
}

const isAndroid = Platform.OS === 'android';

const ThemedSwitch = ({ text, value, onValueChange, className }: Props) => {
    const switchActiveColor = useThemeColor({}, 'primary');
    return (
        <Pressable
            className={`flex flex-row items-center justify-between active:opacity-80 ${className}`}
            onPress={() => onValueChange(!value)}
        >
            {
                text ? (
                    <ThemedText type={'normal'} >
                        {text}
                    </ThemedText>
                )
                    : <View />
            }
            <Switch
                value={value}
                onValueChange={onValueChange}
                className={className}
                thumbColor={isAndroid ? (value ? switchActiveColor : '#f4f3f4') : undefined}
                trackColor={{ false: '#f4f3f4', true: switchActiveColor }}
            >
            </Switch>
        </Pressable>
    )
}

export default ThemedSwitch