import { useAnimation } from '@/hooks/useAnimation';
import { useState } from 'react';
import { ActivityIndicator, StyleProp, ImageStyle, Animated } from 'react-native'

interface Props {
    url: string;
    style?: StyleProp<ImageStyle>;
}

const FadeInImage = ({ url, style }: Props) => {
    const [isLoading, setIsLoading] = useState(true);
    const { animatedOpacity, fadeIn } = useAnimation()
    return (
        <Animated.View style={{
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            {isLoading && <ActivityIndicator />}
            <Animated.Image
                source={{ uri: url }} style={[style, { opacity: animatedOpacity }]}
                onLoadEnd={() => {
                    setIsLoading(false)
                    fadeIn({})
                }}
            />
        </Animated.View>
    )
}

export default FadeInImage