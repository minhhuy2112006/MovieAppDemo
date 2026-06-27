import React from 'react'
import { Tabs } from 'expo-router'
import {Text, Image, ImageBackground, View} from 'react-native'
import { images } from "../../constants/images"
import { icons } from "../../constants/icons"


// Layout tab 
const TabIcon= ({ focused, icon, title }: any) => {
    if (focused){
        return (
            /* Nền bên ngoài*/
            <ImageBackground source={images.highlight} // nền tím bên ngoài
    
                            // Icon nằm cạnh chữ, chiếm hết chiều rộng
                            // độ rộng tối thiểu 112px, độ cao tối thiểu 56px, cách trên 4
                            // căn giữa ngang dọc
                            // bo tròn hết mức, cắt các cạnh dư
                             className='min-w-[112px] min-h-16 mt-4
                                        flex flex-row w-full flex-1
                                        justify-center items-center
                                        rounded-full overflow-hidden'>
    
                {/* Biểu tượng từng tab */}
                <Image source={icon}
                        tintColor="#151312"
                        className='size-5'/>
    
                {/* Tên từng tab */}
                <Text className='font-semibold text-base ml-2 text-secondary'>{title}</Text>
            </ImageBackground>
        );
    }
    return (
        <View className='mt-4 justify-center items-center rounded-full size-full'>
            <Image source={icon}
            tintColor="#A8B5DB"
            className='size-5'/>
        </View>
    )
}

const _layout = () => {
  return (
    // focused: đã nhấn hay chưa
    // icon: biểu tượng từng tab
    // title: tên từng tab
    <Tabs
        screenOptions={{
            // Tắt chú thích label
            tabBarShowLabel: false,
            
            // Thiết kế định dạng các tab
            tabBarItemStyle: {
                height: "100%",
                width: "100%",
                justifyContent: "center",
                alignItems: "center"
            },
            
            // Thiết kế định dạng thanh tab bên dưới
            tabBarStyle: {
                backgroundColor: "#0f0D23",
                borderRadius: 50,
                marginHorizontal: 20,
                marginBottom: 36,
                height: 53,
                position: 'absolute',
                overflow: "hidden",
                borderWidth: 1,
                borderColor: "#0f0D23"
            }
        }}
    >
        <Tabs.Screen
            name="index"
            options={{
                title: "Home",
                /* Ẩn tên file hiển thị trên đầu trang */
                headerShown: false,
                tabBarIcon: ({ focused}) => (
                    <TabIcon focused={ focused }
                            icon={icons.person}
                            title="Home"
                    />
                )
            }}
        />
        <Tabs.Screen
            name="search"
            options={{
                title: "Search",
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon focused = { focused}
                             icon = { icons.search }
                             title = "Search" />
                )
            }}
        />
        <Tabs.Screen
            name="saved"
            options={{
                title: "Saved",
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon focused = { focused }
                             icon = { icons.save }
                             title = "Saved"/>
                )
            }}
        />
        <Tabs.Screen
            name="profile"
            options={{
                title: "Profile",
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon focused = { focused } 
                             icon = { icons.person }
                             title = "Profile"/>
                )
            }}
        />
    </Tabs>
  )
}

export default _layout
