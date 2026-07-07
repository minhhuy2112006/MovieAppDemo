// Cấu hình chung để gọi API của TMDB
export const TMDB_CONFIG = {
  // URL gốc của TMDB API version 3
  BASE_URL: 'https://api.themoviedb.org/3',

  // Lấy API token từ biến môi trường trong file .env
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,

  // Header gửi kèm mỗi request lên TMDB
  headers: {
    // Báo cho server biết app muốn nhận dữ liệu dạng JSON
    accept: 'application/json',

    // Gửi token để xác thực quyền truy cập API
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

// Hàm lấy danh sách phim từ TMDB
// Nếu có query thì tìm kiếm phim theo từ khóa
// Nếu không có query thì lấy danh sách phim phổ biến
export const fetchMovies = async ({ query }: { query: string }) => {
  // Tạo URL endpoint tùy theo việc người dùng có nhập từ khóa tìm kiếm hay không
  const endpoint = query
    ? // Có query: gọi API tìm kiếm phim
      // encodeURIComponent giúp xử lý khoảng trắng/ký tự đặc biệt trong từ khóa
      `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : // Không có query: gọi API lấy phim phổ biến, sắp xếp theo độ phổ biến giảm dần
      `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  // Gửi request GET đến endpoint đã tạo
  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  });

  // Nếu request thất bại thì báo lỗi
  if (!response.ok) {
    throw new Error(`Failed to fetch Movies: ${response.statusText}`);
  }

  // Chuyển dữ liệu trả về từ JSON thành object JavaScript
  const data = await response.json();

  // TMDB trả về nhiều thông tin, mình chỉ lấy mảng results chứa danh sách phim
  return data.results;
};

// Endpoint discover/movie dùng để lấy danh sách phim theo điều kiện,
// ví dụ: phim phổ biến, phim theo thể loại, phim theo năm phát hành...
