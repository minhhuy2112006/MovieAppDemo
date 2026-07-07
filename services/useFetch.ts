// Import 2 hook có sẵn của React
// useState: dùng để lưu trạng thái như data, loading, error
// useEffect: dùng để tự chạy code sau khi component render lần đầu
import { useEffect, useState } from 'react';

// Custom hook dùng để gọi API và quản lý data/loading/error
// <T> là kiểu dữ liệu mà API sẽ trả về
// fetchFunction là hàm gọi API, trả về Promise<T>
// autoFetch mặc định là true, nghĩa là tự gọi API khi component mở lên
const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch = true) => {
  // data dùng để lưu dữ liệu API trả về
  // ban đầu là null vì chưa có dữ liệu
  const [data, setData] = useState<T | null>(null);

  // loading cho biết API có đang được gọi hay không
  const [loading, setLoading] = useState(false);

  // error dùng để lưu lỗi nếu gọi API thất bại
  const [error, setError] = useState<Error | null>(null);

  // Hàm thực hiện việc gọi API
  const fetchData = async () => {
    try {
      // Bắt đầu gọi API nên bật loading
      setLoading(true);

      // Xóa lỗi cũ trước khi gọi API mới
      setError(null);

      // Gọi hàm API được truyền vào và chờ kết quả
      const result = await fetchFunction();

      // Nếu gọi API thành công, lưu dữ liệu vào state data
      setData(result);
    } catch (err) {
      // Nếu có lỗi, lưu lỗi vào state error
      // Nếu err không phải Error thật thì tạo Error mới
      setError(err instanceof Error ? err : new Error('An error occurred'));
    } finally {
      // Dù thành công hay thất bại thì cũng tắt loading
      setLoading(false);
    }
  };

  // Hàm reset đưa hook về trạng thái ban đầu
  const reset = () => {
    // Xóa dữ liệu hiện tại
    setData(null);

    // Tắt trạng thái loading
    setLoading(false);

    // Xóa lỗi hiện tại
    setError(null);
  };

  // Chạy sau lần render đầu tiên của component
  useEffect(() => {
    // Nếu autoFetch = true thì tự động gọi API
    if (autoFetch) {
      fetchData();
    }
  }, []);

  // Trả các giá trị và hàm ra ngoài để component sử dụng
  return {
    data, // dữ liệu API trả về
    loading, // trạng thái đang tải
    error, // lỗi nếu có
    refetch: fetchData, // hàm gọi lại API, đổi tên từ fetchData thành refetch
    reset, // hàm reset data/loading/error
  };
};

// Export hook để các file khác import và sử dụng
export default useFetch;
