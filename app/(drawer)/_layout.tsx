import CustomDrawer from '@/components/shared/shared/CustomDrawer'
import { Ionicons } from '@expo/vector-icons'
import { Drawer } from 'expo-router/drawer'

const DrawerLayout = () => {

    return (
        <Drawer
            screenOptions={{
                overlayColor: 'rgba(0,0,0,0.4)',
                drawerActiveTintColor: 'indigo',
                headerShadowVisible: false,
                sceneStyle: {
                    backgroundColor: 'white',
                }
            }}
            drawerContent={CustomDrawer} //DrawePersonalizado
            >
            <Drawer.Screen
                name="(tabs)"
                options={{
                    headerShown: false,
                    drawerLabel: 'TABS + STACK',
                    title: 'TABS + STACK',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name='albums-outline'
                            size={size} color={color} />
                    )
                }}
            />

            <Drawer.Screen
                name="user/index"
                options={{
                    drawerLabel: 'User',
                    title: 'usuario',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name='person-circle-outline'
                            size={size} color={color} />
                    )
                }}
            />
            <Drawer.Screen
                name="schedule/index"
                options={{
                    drawerLabel: 'Horario',
                    title: 'Horario',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name='calendar-outline'
                            size={size} color={color} />
                    )
                }}
            />
        </Drawer>

    )

}

export default DrawerLayout