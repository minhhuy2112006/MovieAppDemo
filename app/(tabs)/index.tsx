// Hook điều hướng của Expo Router
import { useRouter } from 'expo-router';

// Import React
import React from 'react';

// Import các component của React Native
import {
  ActivityIndicator, // Vòng xoay loading
  FlatList, // Hiển thị danh sách tối ưu
  Image,
  ScrollView,
  Text,
  View,
} from 'react-native';

// Thanh tìm kiếm
import SearchBar from '../../components/SearchBar';

// Icon và hình ảnh
import { icons } from '../../constants/icons';
import { images } from '../../constants/images';

// Custom Hook dùng để gọi API
import useFetch from '../../services/useFetch';

// Component hiển thị từng bộ phim
import MovieCard from '@/components/movieCard';

// Hàm gọi API lấy danh sách phim
import { fetchMovies } from '@/services/api';

// Import Tailwind (NativeWind)
import '../../global.css';

const App = () => {
  // Hook dùng để chuyển trang
  const router = useRouter();

  // Gọi API lấy danh sách phim
  const {
    data: movies, // Danh sách phim
    loading: moviesLoading, // Trạng thái loading
    error: moviesError, // Lỗi nếu có
  } = useFetch(() => fetchMovies({ query: '' }));

  return (
    // View chính chiếm toàn màn hình
    <View className="flex-1 bg-primary">
      {/* Ảnh nền */}
      <Image source={images.bg} className="absolute z-0 w-full" />

      {/* Scroll toàn bộ màn hình */}
      <ScrollView
        // Chiếm toàn bộ không gian còn lại
        className="flex-1 px-5"
        // Ẩn thanh cuộn
        showsVerticalScrollIndicator={false}
        // Style cho phần nội dung bên trong ScrollView
        contentContainerStyle={{
          minHeight: '100%',
          paddingBottom: 10,
        }}>
        {/* Logo */}
        <Image source={icons.logo} className="mx-auto mb-5 mt-20 h-10 w-12" />

        {/* Nếu đang loading */}
        {moviesLoading ? (
          <ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center" />
        ) : /* Nếu có lỗi */

        moviesError ? (
          <Text>Error: {moviesError?.message}</Text>
        ) : (
          /* Nếu lấy dữ liệu thành công */

          <View className=" flex-1">
            {/* Thanh tìm kiếm */}
            <SearchBar
              // Khi bấm sẽ chuyển sang trang search
              onPress={() => router.push('/search')}
              placeholder="Search movies..."
            />

            {/* Tiêu đề */}

            <Text className="mb-3 mt-5 text-lg font-bold text-white">Latest Movies</Text>

            {/* Danh sách phim */}

            <FlatList
              // Dữ liệu
              data={movies}
              // Mỗi phần tử sẽ hiển thị bằng MovieCard
              renderItem={({ item }) => <MovieCard {...item} />}
              // Mỗi item phải có key duy nhất
              keyExtractor={(item) => item.id.toString()}
              // Hiển thị 3 cột
              numColumns={3}
              // Style cho từng hàng
              columnWrapperStyle={{
                justifyContent: 'flex-start',
                gap: 20,
                paddingRight: 5,
                marginBottom: 10,
              }}
              // Margin phía trên và khoảng trống dưới
              className="mt-2 pb-32"
              // Tắt cuộn của FlatList
              // Vì ScrollView bên ngoài đã cuộn rồi
              scrollEnabled={false}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default App;
