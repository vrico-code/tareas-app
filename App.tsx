import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import ReactRouterNavigator from './src/navigation/ReactRouterNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ReactRouterNavigator />
      <StatusBar style="auto" />
    </GestureHandlerRootView>
  );
}
