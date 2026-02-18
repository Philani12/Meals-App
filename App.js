import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CategoriesScreen from './screens/CategoriesScreen';
import MOScreen from './screens/MOScreen'
import MDScreen from './screens/MDScreen'

const Stack = createNativeStackNavigator();

export default function App() {
  return (<>
    <StatusBar style="light" />
    <NavigationContainer >
    <Stack.Navigator screenOptions={{ headerStyle: {backgroundColor: "#223e78"}, 
      headerTintColor: "#92dfff", contentStyle: {backgroundColor: '#000830'}}}>
      <Stack.Screen name="MealsCategories" component={CategoriesScreen} options={{title: "Home",}}/>
      <Stack.Screen name="MealOverview" component={MOScreen} />
      <Stack.Screen name="MealDetail" component={MDScreen} />
    </Stack.Navigator>
    </NavigationContainer>
    </>
  );
}
