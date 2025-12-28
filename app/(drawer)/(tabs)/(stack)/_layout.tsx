
import CustomHeaderLeft from '@/components/shared/shared/CustomHeaderLeft'
import { Stack, } from 'expo-router'

const StackLayout = () => {
  
  return (

    <Stack
      screenOptions={{
        //headerShown:false,
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: 'white',
        },
        headerLeft: () => <CustomHeaderLeft /> //diseño del stack personalizado para regresar
      }}
        >

      <Stack.Screen
        name='home/index'
        options={{
          title: 'Home '
        }} />
      <Stack.Screen
        name='products/index'
        options={{
          title: 'Productos '
        }} />
      <Stack.Screen
        name='profile/index'
        options={{
          title: 'Perfil '
        }} />
      <Stack.Screen
        name='setting/index'
        options={{
          title: 'Ajustes de Pantalla'
        }} />
    </Stack>
  )

}

export default StackLayout