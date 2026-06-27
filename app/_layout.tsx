import { Stack } from 'expo-router'
import "../global.css"

export default function RootLayOut(){
    return <Stack>
    {/* Ẩn tên thư mục hiển thị trên đầu trang */}
        <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
        />
        <Stack.Screen   
            name="movies/[id]"
            options={{ headerShown: false }}
            />
    </Stack>
}
