import { allRoutes } from '@/constants/Routes';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { ThemeChangerProvider } from '@/presentation/context/ThemeChangerContext';
import '../global.css';

export default function TabLayout() {
  const backgroundColor = useThemeColor({}, 'background');
  return (
    <GestureHandlerRootView style={{ backgroundColor: backgroundColor, flex: 1 }}>
      <ThemeChangerProvider>
        <Stack
          screenOptions={{
            headerShadowVisible: false,
            contentStyle: {
              backgroundColor: backgroundColor
            },
            headerStyle: {
              backgroundColor
            }
          }}
        >
          <Stack.Screen
            name='index'
            options={{
              title: ''
            }}
          />

          {
            allRoutes.map(route => (
              <Stack.Screen
                key={route.name}
                name={route.name}
                options={{
                  title: route.title,
                  headerShown: !route.title.includes('Slide')
                }}
              />
            ))
          }
        </Stack>
      </ThemeChangerProvider>
    </GestureHandlerRootView>
  );
}
