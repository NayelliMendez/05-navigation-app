import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer'
import React from 'react'
import { Text, View } from 'react-native'

//Las props ya vienen por defecto
//El drawerItemList es para que aparezca el diseño y los demas drawers
//El drawerContentScrell se puede quitar el scroll por si no se desea

const CustomDrawer = (props: DrawerContentComponentProps) => {
    return (
        <DrawerContentScrollView>
            <View className="flex justify-center items-center mx-3 p-q0 mb-10 h-[150px] rounded-xl bg-primary">
                <View className="flex justify-center items-center bg-white rounded-full h-24 w-24">
                    <Text className='text-primary font-work-black text-3xl'>NM</Text>
                </View>
            </View>

            <DrawerItemList {...props}/>
        </DrawerContentScrollView>
    )
}

export default CustomDrawer