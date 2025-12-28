import CustomButton from '@/components/shared/shared/CustomButton'
import { DrawerActions } from '@react-navigation/native'
import { Link, router, useNavigation } from 'expo-router'
import React from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Home = () => {

    const navigation = useNavigation();

    //abre el menu de navegación
    const onToggleDrawer = () => {
        navigation.dispatch(DrawerActions.toggleDrawer)
    }

return (
    <SafeAreaView>
        <View className='px-10 '>

            <CustomButton
                color='primary'
                className='mb-2'
                onPress={() => router.push('/(drawer)/(tabs)/(stack)/products')}>
                Productos
            </CustomButton>
            <CustomButton
                color='secondary'
                className='mb-2'
                onPress={() => router.push('/profile')}>
                Profile
            </CustomButton>

            <CustomButton
                color='tertiary'
                className='mb-2'
                onPress={() => router.push('/setting')}>
                Ajustes
            </CustomButton>

            <Link href='/products' asChild>
                <CustomButton variant='text-only' color='primary' className='mb-10'>Productos</CustomButton>
            </Link>

            <CustomButton onPress={onToggleDrawer}>Abrir Menu</CustomButton>

        </View>
    </SafeAreaView>
)
}

export default Home