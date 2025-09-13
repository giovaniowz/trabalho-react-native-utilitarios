import Magic8Ball from './Telas/Magic8Ball'; 
import CalculadoraKML from './Telas/CalculadoraKML';
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='magic8ball' > 
        
        <Stack.Screen name="magic8ball" component={Magic8Ball} options={{headerShown: false}} />

        <Stack.Screen name="calculadoraKML" component={CalculadoraKML} options={{title: 'Média de Consumo (km/l)'}}/>
      
      </Stack.Navigator>
    </NavigationContainer>
  );
}

