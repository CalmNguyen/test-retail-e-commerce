"use client";
import { format } from 'date-fns';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  formattedDate: string;
  category: string;
  tags: string[];
  featuredImage: string;
  summary: string;
  content: string;
}

const posts: BlogPost[] = [
  {
    id: '1',
    title: 'Khám phá 10 địa điểm du lịch hàng đầu Việt Nam năm 2023',
    slug: 'kham-pha-10-dia-diem-du-lich-hang-dau-viet-nam-2023',
    author: {
      name: 'Nguyễn Văn An',
      avatar: '/placeholder.svg'
    },
    date: '2023-09-15',
    formattedDate: '15 tháng 9, 2023',
    category: 'Du lịch',
    tags: ['Việt Nam', 'Du lịch', 'Khám phá'],
    featuredImage: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80',
    summary: 'Cùng khám phá những địa điểm du lịch tuyệt vời nhất Việt Nam trong năm 2023, từ vẻ đẹp hoang sơ của Phú Quốc đến sự nhộn nhịp của Hà Nội.',
    content: `
# Khám phá 10 địa điểm du lịch hàng đầu Việt Nam năm 2023

Việt Nam được biết đến với cảnh quan thiên nhiên tuyệt đẹp, văn hóa phong phú và ẩm thực đa dạng. Năm 2023 là thời điểm tuyệt vời để khám phá đất nước hình chữ S này với nhiều điểm đến hấp dẫn.

## 1. Vịnh Hạ Long - Quảng Ninh

Vịnh Hạ Long, di sản thiên nhiên thế giới được UNESCO công nhận, tiếp tục là điểm đến không thể bỏ qua khi đến Việt Nam. Với hàng nghìn hòn đảo đá vôi nhô lên từ mặt biển xanh ngọc, tạo nên một khung cảnh kỳ vĩ mà không nơi nào có được.

Năm 2023, các dịch vụ du lịch tại đây đã được nâng cấp đáng kể, mang đến trải nghiệm sang trọng và thân thiện với môi trường hơn cho du khách.

## 2. Phố cổ Hội An - Quảng Nam

Phố cổ Hội An với những ngôi nhà cổ kính, đèn lồng đầy màu sắc và không khí trầm mặc của một thời đã qua luôn khiến du khách mê mẩn. Năm 2023, Hội An đã bổ sung thêm nhiều hoạt động văn hóa và nghệ thuật, giúp du khách hiểu sâu hơn về lịch sử phong phú của thành phố này.

Đừng quên tham gia lễ hội đèn lồng vào ngày rằm hàng tháng - khi cả phố cổ chỉ được thắp sáng bằng ánh đèn lồng, tạo nên khung cảnh như trong cổ tích.

## 3. Sapa - Lào Cai

Với những thửa ruộng bậc thang tuyệt đẹp và văn hóa độc đáo của người dân tộc thiểu số, Sapa luôn là điểm đến yêu thích của nhiều du khách. Năm 2023, hệ thống cáp treo Fansipan đã được nâng cấp, giúp du khách dễ dàng chinh phục "nóc nhà Đông Dương" và ngắm nhìn toàn cảnh khu vực Tây Bắc hùng vĩ.

## 4. Phú Quốc - Kiên Giang

Đảo ngọc Phú Quốc với bãi biển cát trắng mịn, nước biển trong xanh là thiên đường nghỉ dưỡng lý tưởng. Năm 2023, đảo đã phát triển thêm nhiều khu nghỉ dưỡng cao cấp nhưng vẫn giữ được vẻ đẹp hoang sơ vốn có.

Bạn có thể tham gia các hoạt động như lặn biển ngắm san hô, câu cá, khám phá rừng quốc gia hoặc đơn giản là thư giãn trên bãi biển và thưởng thức hải sản tươi ngon.

## 5. Đà Lạt - Lâm Đồng

Thành phố ngàn hoa Đà Lạt với khí hậu mát mẻ quanh năm tiếp tục là điểm nghỉ dưỡng lý tưởng. Năm 2023, Đà Lạt đã phát triển thêm nhiều điểm tham quan mới như vườn hoa lavender, các quán cà phê view đồi núi tuyệt đẹp.

Đặc biệt, lễ hội hoa Đà Lạt năm nay dự kiến sẽ hoành tráng hơn với nhiều hoạt động văn hóa nghệ thuật đặc sắc.

## 6. Huế - Thừa Thiên Huế

Cố đô Huế với hệ thống di tích lịch sử của triều đại nhà Nguyễn luôn là điểm đến hấp dẫn với những ai yêu thích lịch sử và văn hóa. Năm 2023, Huế đã tổ chức nhiều chương trình tái hiện không gian cung đình Huế xưa, giúp du khách có cái nhìn sinh động về đời sống hoàng cung thời xưa.

## 7. Hang Sơn Đoòng - Quảng Bình

Được công nhận là hang động lớn nhất thế giới, Sơn Đoòng tiếp tục là điểm đến mơ ước của nhiều nhà thám hiểm. Với hệ sinh thái riêng biệt bên trong, hang động này mang đến trải nghiệm độc đáo mà không nơi nào có được.

Năm 2023, tour khám phá Sơn Đoòng đã được cải thiện để đảm bảo an toàn hơn cho du khách, đồng thời vẫn giữ được tính nguyên sơ của hang động.

## 8. Hà Nội

Thủ đô ngàn năm văn hiến với sự kết hợp hài hòa giữa nét truyền thống và hiện đại luôn có sức hút đặc biệt. Năm 2023, Hà Nội đã phát triển thêm nhiều không gian văn hóa sáng tạo, biến những khu công nghiệp cũ thành các điểm sinh hoạt văn hóa, nghệ thuật sôi động.

Đừng quên thưởng thức ẩm thực đường phố Hà Nội với những món ăn đặc trưng như phở, bún chả, chả cá...

## 9. Ninh Bình

Được mệnh danh là "Hạ Long trên cạn", Ninh Bình với hệ thống núi đá vôi, đồng lúa và đầm lầy tạo nên khung cảnh thiên nhiên tuyệt đẹp. Năm 2023, Ninh Bình đã phát triển thêm nhiều tour du lịch sinh thái, cho phép du khách khám phá vẻ đẹp hoang sơ của nơi đây một cách thân thiện với môi trường.

## 10. Côn Đảo - Bà Rịa Vũng Tàu

Từ một địa danh gắn liền với lịch sử đau thương, Côn Đảo giờ đây đã trở thành điểm nghỉ dưỡng yên bình với bãi biển đẹp hoang sơ. Năm 2023, Côn Đảo đã phát triển du lịch theo hướng bền vững, hạn chế số lượng khách để bảo tồn hệ sinh thái biển quý giá.

---

Trên đây là 10 địa điểm du lịch hàng đầu Việt Nam năm 2023 mà bạn không nên bỏ lỡ. Mỗi địa điểm đều mang một vẻ đẹp và trải nghiệm riêng biệt, phản ánh sự đa dạng trong văn hóa và thiên nhiên của Việt Nam.
    `
  },
  {
    id: '2',
    title: 'Cách làm 5 món ăn ngon từ nguyên liệu đơn giản',
    slug: 'cach-lam-5-mon-an-ngon-tu-nguyen-lieu-don-gian',
    author: {
      name: 'Trần Thị Mai',
      avatar: '/placeholder.svg'
    },
    date: '2023-10-20',
    formattedDate: '20 tháng 10, 2023',
    category: 'Ẩm thực',
    tags: ['Nấu ăn', 'Ẩm thực', 'Món ngon'],
    featuredImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80',
    summary: 'Khám phá cách chế biến 5 món ăn ngon miệng từ những nguyên liệu đơn giản có sẵn trong bếp nhà bạn. Tiết kiệm thời gian và chi phí nhưng vẫn đảm bảo dinh dưỡng.',
    content: `
# Cách làm 5 món ăn ngon từ nguyên liệu đơn giản

Trong cuộc sống bận rộn hiện nay, việc nấu nướng đôi khi trở thành gánh nặng, đặc biệt khi bạn không có nhiều thời gian để chuẩn bị nguyên liệu phức tạp. Bài viết này sẽ giới thiệu 5 món ăn ngon mà bạn có thể chế biến từ những nguyên liệu đơn giản thường có sẵn trong nhà.

## 1. Cơm chiên trứng

**Nguyên liệu:**
- 2 chén cơm nguội
- 2 quả trứng gà
- 1/2 củ hành tây
- 1 cây hành lá
- Gia vị: muối, hạt nêm, tiêu

**Cách làm:**
1. Đập trứng vào tô, đánh đều
2. Phi thơm hành tây đã băm nhỏ
3. Cho trứng vào chảo, đảo đều
4. Thêm cơm nguội đã tơi, đảo đều với lửa lớn
5. Nêm gia vị vừa ăn
6. Rắc hành lá cắt nhỏ trước khi tắt bếp

Món cơm chiên trứng đơn giản nhưng rất ngon miệng và đủ chất dinh dưỡng. Bạn có thể thêm một số nguyên liệu tùy thích như đậu Hà Lan, cà rốt, thịt nguội... để món ăn phong phú hơn.

## 2. Canh rau củ nấu thịt bằm

**Nguyên liệu:**
- 200g thịt heo bằm
- 2 quả cà chua
- Rau cải thảo hoặc bắp cải
- 1 củ cà rốt
- Gia vị: muối, hạt nêm, tiêu

**Cách làm:**
1. Phi thơm cà chua đã cắt hạt lựu
2. Cho thịt bằm vào xào chín
3. Thêm nước, đun sôi
4. Cho cà rốt đã cắt hạt lựu vào nấu chín
5. Cuối cùng cho rau cải vào
6. Nêm gia vị vừa ăn

Món canh này dễ nấu, nhiều rau củ, giàu dinh dưỡng và phù hợp với cả gia đình.

## 3. Đậu hũ sốt cà chua

**Nguyên liệu:**
- 1 bìa đậu hũ
- 2 quả cà chua
- 1 củ hành tây
- 2 tép tỏi
- Gia vị: nước mắm, đường, ớt, hành lá

**Cách làm:**
1. Cắt đậu hũ thành miếng vuông, chiên vàng
2. Phi thơm tỏi băm và hành tây
3. Thêm cà chua đã cắt hạt lựu, xào nhuyễn
4. Đổ chút nước, nêm gia vị tạo sốt
5. Cho đậu hũ vào, đảo đều
6. Rắc hành lá và ớt trước khi tắt bếp

Đậu hũ sốt cà chua là món chay ngon, dễ làm, giàu đạm thực vật.

## 4. Mì xào rau củ

**Nguyên liệu:**
- 1 gói mì tôm hoặc mì trứng
- Rau củ sẵn có: cà rốt, cải thảo, ớt chuông...
- 1 quả trứng gà
- Gia vị: dầu hào, nước tương, tiêu

**Cách làm:**
1. Luộc mì chín tái, để ráo
2. Xào rau củ đã cắt sợi với dầu ăn
3. Đánh trứng, tráng mỏng, cắt sợi
4. Cho mì vào xào cùng rau củ
5. Thêm gia vị, đảo đều
6. Thêm trứng cắt sợi, đảo đều

Món mì xào này giúp tận dụng rau củ trong tủ lạnh, nhanh gọn cho bữa sáng hoặc bữa tối.

## 5. Gà rang muối

**Nguyên liệu:**
- 500g cánh gà hoặc đùi gà
- 4 tép tỏi
- 2 trái ớt
- 1 nhánh gừng
- Gia vị: muối hột, tiêu, dầu ăn

**Cách làm:**
1. Ướp gà với muối, tiêu khoảng 15 phút
2. Chiên gà vàng giòn
3. Phi thơm tỏi băm, gừng băm, ớt cắt nhỏ
4. Cho gà đã chiên vào, đảo đều với gia vị
5. Thêm một ít muối hột, đảo đều

Gà rang muối giòn, thơm, vị đậm đà là món khoái khẩu của nhiều người.

---

Trên đây là 5 món ăn ngon từ những nguyên liệu đơn giản mà bạn có thể dễ dàng chế biến tại nhà. Những món ăn này không chỉ tiết kiệm thời gian và chi phí mà còn đảm bảo dinh dưỡng cho cả gia đình. Hy vọng bạn sẽ thích thử nghiệm những công thức này!
    `
  },
  {
    id: '3',
    title: '7 mẹo nhỏ giúp tiết kiệm pin cho smartphone hiệu quả',
    slug: '7-meo-nho-giup-tiet-kiem-pin-cho-smartphone-hieu-qua',
    author: {
      name: 'Lê Minh Tuấn',
      avatar: '/placeholder.svg'
    },
    date: '2023-11-05',
    formattedDate: '5 tháng 11, 2023',
    category: 'Công nghệ',
    tags: ['Smartphone', 'Pin', 'Mẹo hay'],
    featuredImage: 'https://images.unsplash.com/photo-1585398999889-57d54d919695?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80',
    summary: 'Khám phá 7 cách đơn giản giúp kéo dài thời lượng pin cho smartphone của bạn, áp dụng được cho cả iPhone và Android.',
    content: `
# 7 mẹo nhỏ giúp tiết kiệm pin cho smartphone hiệu quả

Thời lượng pin luôn là mối quan tâm hàng đầu của người dùng smartphone. Dù công nghệ pin đã được cải thiện đáng kể trong những năm gần đây, nhưng với cường độ sử dụng cao, nhiều người vẫn gặp tình trạng hết pin giữa ngày. Bài viết này sẽ giới thiệu 7 mẹo đơn giản giúp kéo dài thời lượng pin cho smartphone của bạn.

## 1. Giảm độ sáng màn hình

Màn hình là bộ phận tiêu thụ năng lượng nhiều nhất trên smartphone. Việc giảm độ sáng màn hình xuống mức vừa phải không chỉ giúp bảo vệ mắt mà còn tiết kiệm pin đáng kể.

**Cách thực hiện:**
- Kéo thanh trạng thái xuống và điều chỉnh độ sáng
- Bật chế độ điều chỉnh độ sáng tự động
- Sử dụng Dark Mode khi có thể (đặc biệt hiệu quả với màn hình OLED)

## 2. Tắt các dịch vụ không cần thiết

Nhiều ứng dụng và dịch vụ chạy ngầm tiêu tốn pin mà bạn không nhận ra. Hãy tắt những dịch vụ không cần thiết khi không sử dụng.

**Những dịch vụ nên tắt:**
- Bluetooth
- Wi-Fi (khi không sử dụng)
- NFC
- GPS/Định vị
- Dữ liệu di động (khi có Wi-Fi)

## 3. Kiểm soát ứng dụng chạy nền

Nhiều ứng dụng tiếp tục hoạt động ngay cả khi bạn không sử dụng, gây tốn pin đáng kể.

**Cách kiểm soát:**
- **Trên Android**: Vào Cài đặt > Ứng dụng > Quản lý ứng dụng > chọn ứng dụng > Dữ liệu nền và hạn chế hoạt động
- **Trên iPhone**: Cài đặt > Chung > Làm mới ứng dụng nền và tắt với các ứng dụng không cần thiết

## 4. Sử dụng chế độ tiết kiệm pin

Cả Android và iPhone đều có chế độ tiết kiệm pin, giúp kéo dài thời lượng pin khi cần thiết.

**Cách bật:**
- **Android**: Cài đặt > Pin > Tiết kiệm pin
- **iPhone**: Cài đặt > Pin > Chế độ tiết kiệm pin

Khi bật chế độ này, điện thoại sẽ hạn chế các hoạt động ngầm, giảm hiệu năng và đồng bộ hóa để tiết kiệm pin.

## 5. Cập nhật phần mềm thường xuyên

Các bản cập nhật phần mềm thường bao gồm các cải tiến về hiệu suất và tối ưu hóa pin. Luôn cập nhật điện thoại lên phiên bản mới nhất để tận dụng những cải tiến này.

**Kiểm tra cập nhật:**
- **Android**: Cài đặt > Hệ thống > Cập nhật phần mềm
- **iPhone**: Cài đặt > Chung > Cập nhật phần mềm

## 6. Sử dụng Wi-Fi thay vì dữ liệu di động

Wi-Fi tiêu thụ ít năng lượng hơn dữ liệu di động. Khi có thể, hãy kết nối với mạng Wi-Fi thay vì sử dụng 4G/5G.

Tuy nhiên, nếu tín hiệu Wi-Fi yếu, điện thoại sẽ tiêu tốn nhiều pin để duy trì kết nối. Trong trường hợp này, sử dụng dữ liệu di động có thể hiệu quả hơn.

## 7. Điều chỉnh thời gian tự khóa màn hình

Đặt thời gian tự khóa màn hình ngắn hơn sẽ giúp tiết kiệm pin khi bạn không sử dụng điện thoại.

**Cách thiết lập:**
- **Android**: Cài đặt > Màn hình > Thời gian chờ màn hình
- **iPhone**: Cài đặt > Màn hình & Độ sáng > Tự động khóa

Nên đặt thời gian từ 30 giây đến 1 phút để cân bằng giữa tiện dụng và tiết kiệm pin.

## Mẹo bổ sung: Sạc pin đúng cách

Mặc dù không trực tiếp tiết kiệm pin ngay lập tức, nhưng sạc pin đúng cách sẽ giúp duy trì tuổi thọ pin lâu dài:

- Tránh để pin xuống dưới 20% hoặc sạc đầy 100% thường xuyên
- Sử dụng bộ sạc chính hãng
- Tránh sử dụng điện thoại khi đang sạc
- Tháo ốp lưng khi sạc nếu điện thoại quá nóng

---

Áp dụng 7 mẹo trên sẽ giúp bạn kéo dài đáng kể thời lượng pin cho smartphone. Tùy thuộc vào model điện thoại và thói quen sử dụng, bạn có thể thấy sự cải thiện từ 20% đến 50% thời lượng pin. Hãy thử áp dụng và chia sẻ kết quả bạn nhận được nhé!
    `
  },
  {
    id: '4',
    title: 'Cách giữ vườn rau sạch tại nhà luôn tươi tốt',
    slug: 'cach-giu-vuon-rau-sach-tai-nha-luon-tuoi-tot',
    author: {
      name: 'Phạm Thị Hoa',
      avatar: '/placeholder.svg'
    },
    date: '2023-12-10',
    formattedDate: '10 tháng 12, 2023',
    category: 'Làm vườn',
    tags: ['Rau sạch', 'Làm vườn', 'Nông nghiệp đô thị'],
    featuredImage: 'https://images.unsplash.com/photo-1585668137526-b8ee91b2c06f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80',
    summary: 'Hướng dẫn chi tiết cách chăm sóc vườn rau sạch tại nhà, từ việc chọn giống, làm đất đến phòng trừ sâu bệnh bằng phương pháp hữu cơ.',
    content: `
# Cách giữ vườn rau sạch tại nhà luôn tươi tốt

Trồng rau sạch tại nhà đang trở thành xu hướng được nhiều gia đình đô thị yêu thích. Việc này không chỉ giúp đảm bảo nguồn rau an toàn cho gia đình mà còn mang lại niềm vui và sự thư giãn. Bài viết này sẽ hướng dẫn chi tiết cách chăm sóc vườn rau sạch tại nhà để cây luôn tươi tốt.

## 1. Chọn vị trí phù hợp cho vườn rau

Vị trí đặt vườn rau rất quan trọng, ảnh hưởng trực tiếp đến sự phát triển của cây.

**Lưu ý khi chọn vị trí:**
- Nơi có ánh sáng mặt trời ít nhất 6 giờ/ngày
- Tránh gió lớn trực tiếp
- Thuận tiện cho việc tưới nước và chăm sóc
- Có thể là ban công, sân thượng, bệ cửa sổ hoặc một góc sân vườn

Đối với những không gian hẹp, bạn có thể tận dụng các giải pháp trồng theo chiều dọc như giàn treo, kệ nhiều tầng hoặc tường xanh.

## 2. Lựa chọn loại rau phù hợp

Không phải loại rau nào cũng phù hợp để trồng trong điều kiện hạn chế. Hãy chọn những loại rau dễ trồng và phù hợp với điều kiện của bạn.

**Rau dễ trồng cho người mới bắt đầu:**
- **Rau ăn lá**: xà lách, cải ngọt, cải thìa, rau muống, rau dền
- **Rau gia vị**: húng quế, húng lủi, tía tô, rau mùi
- **Củ và quả**: ớt, cà chua cherry, hành lá, củ cải

Nên trồng xen kẽ các loại rau khác nhau để tận dụng không gian và tăng khả năng chống sâu bệnh tự nhiên.

## 3. Chuẩn bị đất và chậu trồng

Đất trồng rau cần thoáng khí, giàu dinh dưỡng và thoát nước tốt.

**Công thức trộn đất trồng rau:**
- 60% đất mùn
- 20% phân trùn quế hoặc phân ủ hoai
- 20% xơ dừa hoặc trấu hun
- Có thể thêm một ít vỏ trứng nghiền, tro bếp để bổ sung khoáng chất

**Chọn chậu trồng:**
- Chậu nhựa, chậu đất nung hoặc thùng xốp đều được
- Đảm bảo có lỗ thoát nước ở đáy
- Kích thước phù hợp với loại rau (15-20cm sâu cho rau ăn lá, 30cm trở lên cho rau ăn củ/quả)

## 4. Tưới nước đúng cách

Tưới nước là yếu tố quan trọng nhất trong việc chăm sóc vườn rau.

**Nguyên tắc tưới nước:**
- Tưới vào sáng sớm hoặc chiều muộn, tránh tưới lúc nắng gắt
- Tưới đủ ẩm nhưng không để úng nước
- Tưới vào gốc, tránh tưới lên lá (trừ những ngày nắng nóng)
- Tần suất tưới tùy theo thời tiết và loại rau:
  * Mùa nóng: 1-2 lần/ngày
  * Mùa mát: 1 lần/1-2 ngày

Có thể dùng bình xịt phun sương để tăng độ ẩm trong những ngày nắng nóng.

## 5. Bón phân hữu cơ định kỳ

Để rau phát triển tốt, cần bổ sung dinh dưỡng định kỳ.

**Các loại phân bón hữu cơ an toàn:**
- Phân trùn quế
- Phân ủ từ rác thải nhà bếp
- Nước ủ chuối, vỏ trứng
- Bã cà phê
- Nước vo gạo (để lắng 1-2 ngày)

**Lịch bón phân:**
- Bón lót trước khi trồng
- Bón thúc sau khi cây mọc được 2-3 tuần
- Tiếp theo bón 2-3 tuần/lần với liều lượng nhẹ

## 6. Phòng trừ sâu bệnh tự nhiên

Để đảm bảo rau sạch, hãy sử dụng các phương pháp phòng trừ sâu bệnh hữu cơ.

**Phòng bệnh:**
- Trồng xen kẽ các loại rau khác nhau
- Trồng một số cây có mùi như húng quế, tỏi để đuổi côn trùng
- Đảm bảo thông gió tốt, tránh quá ẩm
- Loại bỏ lá bị bệnh ngay khi phát hiện

**Trị sâu bệnh hữu cơ:**
- Nước ớt, tỏi ngâm (phun khi có sâu)
- Xà phòng loãng (1% xà phòng trong nước) để diệt rệp, bọ trĩ
- Bẫy dính vàng để bắt côn trùng
- Nhặt sâu bằng tay vào buổi sáng sớm

## 7. Thu hoạch và chăm sóc liên tục

Thu hoạch đúng cách giúp kéo dài thời gian thu hoạch của vườn rau.

**Kỹ thuật thu hoạch:**
- Thu hoạch vào buổi sáng sớm khi rau còn tươi
- Với rau ăn lá: hái lá ngoài, để lại lá trong tiếp tục phát triển
- Cắt tỉa thường xuyên để kích thích cây phát triển
- Không để cây ra hoa (trừ khi muốn lấy hạt)

Sau khi thu hoạch xong một đợt, có thể bổ sung thêm đất mới và phân bón để chuẩn bị cho vụ sau.

---

Việc chăm sóc vườn rau sạch tại nhà đòi hỏi sự kiên nhẫn và chăm chỉ, nhưng kết quả thu được hoàn toàn xứng đáng. Không chỉ có rau sạch để sử dụng, bạn còn có được niềm vui khi thấy thành quả lao động của mình từng ngày. Hãy bắt đầu với quy mô nhỏ và mở rộng dần khi đã có kinh nghiệm. Chúc bạn thành công với vườn rau sạch của mình!
    `
  },
  {
    id: '5',
    title: 'Top 5 điểm đến du lịch lý tưởng cho dịp Tết Nguyên đán',
    slug: 'top-5-diem-den-du-lich-ly-tuong-cho-dip-tet-nguyen-dan',
    author: {
      name: 'Hoàng Minh',
      avatar: '/placeholder.svg'
    },
    date: '2023-01-15',
    formattedDate: '15 tháng 1, 2023',
    category: 'Du lịch',
    tags: ['Tết', 'Du lịch', 'Lễ hội'],
    featuredImage: 'https://images.unsplash.com/photo-1562602833-0f4ab2fc46e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80',
    summary: 'Gợi ý 5 điểm đến tuyệt vời cho kỳ nghỉ Tết Nguyên đán, từ những địa điểm truyền thống đến những điểm du lịch mới nổi đầy hấp dẫn.',
    content: `
# Top 5 điểm đến du lịch lý tưởng cho dịp Tết Nguyên đán

Tết Nguyên đán không chỉ là thời gian sum họp gia đình mà còn là dịp lý tưởng để khám phá những vùng đất mới, trải nghiệm không khí Tết khắp mọi miền đất nước. Bài viết này sẽ giới thiệu top 5 điểm đến du lịch lý tưởng cho dịp Tết, giúp bạn có kỳ nghỉ đáng nhớ cùng người thân.

## 1. Hà Nội - Trải nghiệm Tết cổ truyền đậm đà bản sắc

Thủ đô Hà Nội mang đến không khí Tết truyền thống đậm đà nhất, đặc biệt là ở khu phố cổ và các làng nghề lân cận.

**Điểm tham quan không thể bỏ qua:**
- Phố hàng Mã với đèn lồng, đồ trang trí Tết đỏ rực
- Chợ hoa Hàng Lược - phiên chợ hoa Tết nổi tiếng nhất miền Bắc
- Hồ Hoàn Kiếm và đền Ngọc Sơn
- Làng gốm Bát Tràng
- Chùa Trấn Quốc, Chùa Hương để cầu may đầu năm

**Trải nghiệm độc đáo:**
- Thưởng thức ẩm thực ngày Tết như bánh chưng, giò chả, củ kiệu...
- Tham gia lễ hội Khai ấn đền Trần hoặc lễ hội chùa Hương
- Khám phá các không gian văn hóa như Hoàng thành Thăng Long

Lưu ý rằng nhiều bảo tàng và di tích có thể đóng cửa vào những ngày Tết chính, nên bạn cần lên kế hoạch trước.

## 2. Hội An - Trải nghiệm Tết giữa lòng phố cổ

Hội An khoác lên mình vẻ đẹp huyền ảo với hàng nghìn đèn lồng đỏ rực trong dịp Tết, tạo nên khung cảnh cổ kính và lãng mạn.

**Điểm tham quan không thể bỏ qua:**
- Phố cổ Hội An với các ngôi nhà cổ được trang hoàng đèn lồng
- Chợ hoa Tết tại khu vực cầu An Hội
- Làng gốm Thanh Hà
- Làng rau Trà Quế
- Bãi biển An Bàng để thư giãn

**Trải nghiệm độc đáo:**
- Tham gia lễ hội đèn lồng hoặc lễ hội chùa Ông
- Học làm đèn lồng với người dân địa phương
- Thưởng thức ẩm thực đặc sắc miền Trung như cao lầu, mì Quảng, bánh đập

Nhiều cửa hàng có thể đóng cửa vào mùng 1-3 Tết, nhưng Hội An vẫn rất đáng để khám phá với không khí lễ hội đặc biệt.

## 3. Đà Lạt - Tết trong khí hậu se lạnh

Với khí hậu mát mẻ quanh năm, Đà Lạt là điểm đến lý tưởng cho những ai muốn trải nghiệm không khí Tết trong tiết trời se lạnh, đặc biệt khi miền Bắc quá lạnh và miền Nam quá nóng.

**Điểm tham quan không thể bỏ qua:**
- Chợ hoa Đà Lạt với hàng trăm loài hoa đua sắc
- Vườn hoa thành phố
- Hồ Xuân Hương
- Đồi Robin, Đồi chè Cầu Đất
- Ga Đà Lạt cổ kính

**Trải nghiệm độc đáo:**
- Dạo quanh hồ Xuân Hương vào sáng sớm với làn sương mù
- Thưởng thức cà phê trong không khí lạnh
- Tham quan các vườn dâu, vườn hoa và mua hoa quả tươi về làm quà

Đà Lạt thường đông khách vào dịp Tết, nên bạn cần đặt phòng sớm và chuẩn bị cho việc giá cả có thể cao hơn bình thường.

## 4. Phú Quốc - Tết trên đảo Ngọc

Nếu bạn không thích không khí Tết truyền thống ồn ào mà muốn một kỳ nghỉ thư giãn thực sự, Phú Quốc là lựa chọn hoàn hảo với bãi biển cát trắng và nước biển trong xanh.

**Điểm tham quan không thể bỏ qua:**
- Bãi Sao - một trong những bãi biển đẹp nhất Việt Nam
- Vườn quốc gia Phú Quốc
- Bãi Dài, Bãi Khem
- Vinpearl Safari
- Làng chài Hàm Ninh

**Trải nghiệm độc đáo:**
- Lặn biển ngắm san hô tại Hòn Thơm
- Tham quan các cơ sở sản xuất nước mắm truyền thống
- Đi cáp treo Hòn Thơm - cáp treo vượt biển dài nhất thế giới
- Tham quan nhà tù Phú Quốc để hiểu thêm về lịch sử

Phú Quốc là điểm đến rất được ưa chuộng vào dịp Tết, nên giá cả có thể tăng cao. Hãy đặt vé máy bay và khách sạn từ sớm để được giá tốt.

## 5. Nha Trang - Tết bên bờ biển

Nha Trang nổi tiếng với những bãi biển đẹp, ẩm thực hải sản phong phú và hệ thống resort sang trọng, là lựa chọn tuyệt vời cho kỳ nghỉ Tết bên bờ biển.

**Điểm tham quan không thể bỏ qua:**
- Bãi biển Nha Trang
- Vịnh Ninh Vân
- Tháp bà Ponagar
- Vinpearl Land trên đảo Hòn Tre
- Làng chài Trí Nguyên

**Trải nghiệm độc đáo:**
- Tour 4 đảo khám phá các đảo trong vịnh Nha Trang
- Tắm bùn khoáng tại các khu tắm bùn nổi tiếng
- Thưởng thức hải sản tươi ngon tại chợ đêm Nha Trang
- Lặn biển khám phá đời sống dưới đáy đại dương

Nha Trang có nhiều hoạt động giải trí cả ngày lẫn đêm, phù hợp với những ai muốn kỳ nghỉ Tết sôi động, nhiều trải nghiệm.

## Lưu ý khi du lịch dịp Tết

- Đặt vé máy bay, tàu xe và khách sạn sớm (ít nhất 2-3 tháng trước Tết)
- Chuẩn bị ngân sách dư dả vì giá cả thường tăng cao trong dịp Tết
- Một số nhà hàng, dịch vụ có thể đóng cửa vào những ngày Tết chính
- Mang theo thuốc men cơ bản vì trung tâm y tế có thể hạn chế hoạt động
- Kiểm tra thời tiết trước khi khởi hành để chuẩn bị trang phục phù hợp

---

Dù bạn thích không khí Tết truyền thống hay muốn một kỳ nghỉ thư giãn bên bờ biển, những điểm đến trên đây sẽ mang đến cho bạn và gia đình một kỳ nghỉ Tết Nguyên đán đáng nhớ. Hãy lên kế hoạch sớm và tận hưởng trọn vẹn không khí năm mới tại những điểm đến tuyệt vời này!
    `
  },
  {
    id: '6',
    title: 'Bí quyết giữ sức khỏe tốt trong mùa đông lạnh giá',
    slug: 'bi-quyet-giu-suc-khoe-tot-trong-mua-dong-lanh-gia',
    author: {
      name: 'Bác sĩ Trần Văn Nam',
      avatar: '/placeholder.svg'
    },
    date: '2024-01-20',
    formattedDate: '20 tháng 1, 2024',
    category: 'Sức khỏe',
    tags: ['Mùa đông', 'Sức khỏe', 'Dinh dưỡng'],
    featuredImage: 'https://images.unsplash.com/photo-1574763384697-0a18265bc8b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80',
    summary: 'Những lời khuyên từ chuyên gia về cách giữ gìn sức khỏe trong mùa đông, từ chế độ ăn uống, tập luyện đến giữ ấm cơ thể hiệu quả.',
    content: `
# Bí quyết giữ sức khỏe tốt trong mùa đông lạnh giá

Mùa đông với thời tiết lạnh giá và khô hanh không chỉ ảnh hưởng đến tâm trạng mà còn tác động lớn đến sức khỏe của chúng ta. Nhiều người thường mắc các bệnh về đường hô hấp, cảm lạnh, cúm hoặc các vấn đề về da trong mùa này. Bài viết dưới đây sẽ cung cấp những lời khuyên thiết thực giúp bạn và gia đình duy trì sức khỏe tốt trong suốt mùa đông.

## 1. Tăng cường hệ miễn dịch thông qua chế độ ăn uống

Mùa đông là thời điểm cần bổ sung các thực phẩm giàu dưỡng chất để tăng cường hệ miễn dịch.

**Những thực phẩm nên ưu tiên:**
- **Thực phẩm giàu vitamin C**: cam, quýt, bưởi, ớt chuông, bông cải xanh
- **Thực phẩm giàu kẽm**: hải sản, các loại hạt, thịt bò
- **Thực phẩm chứa selenium**: các loại hạt Brazil, cá, trứng
- **Các loại củ quả có màu sắc đậm**: cà rốt, bí đỏ, khoai lang (giàu beta-carotene)
- **Tỏi và gừng**: có tính kháng viêm và kháng khuẩn tự nhiên

**Thói quen ăn uống cần duy trì:**
- Uống đủ nước mỗi ngày (ít nhất 2 lít) - mùa đông dễ bị thiếu nước do ít khát
- Ăn đủ bữa, không bỏ bữa sáng
- Hạn chế đồ uống có cồn và đồ ngọt
- Ưu tiên các món súp, cháo nóng giàu dinh dưỡng

## 2. Giữ ấm cơ thể đúng cách

Giữ ấm cơ thể không chỉ là mặc nhiều lớp quần áo mà cần có phương pháp phù hợp.

**Các nguyên tắc giữ ấm hiệu quả:**
- **Mặc nhiều lớp quần áo mỏng** thay vì một lớp dày - không khí giữa các lớp áo sẽ giữ nhiệt tốt hơn
- **Đặc biệt bảo vệ các bộ phận dễ mất nhiệt**: đầu, cổ, bàn tay, bàn chân
- **Giữ ấm chân**: mang tất dày, giày chống nước khi ra ngoài trời mưa
- **Mặc áo/quần lót giữ nhiệt** làm lớp đầu tiên tiếp xúc với da
- **Tránh ra ngoài khi tóc còn ướt** - dễ bị cảm lạnh

**Giữ ấm trong nhà:**
- Duy trì nhiệt độ phòng ở mức 20-22°C
- Tránh gió lùa trong nhà, đặc biệt là phòng ngủ
- Sử dụng chăn bông hoặc chăn lông vũ khi ngủ

## 3. Duy trì hoạt động thể chất đều đặn

Thời tiết lạnh thường khiến nhiều người ngại vận động, nhưng việc duy trì hoạt động thể chất lại vô cùng quan trọng.

**Lợi ích của việc tập luyện mùa đông:**
- Tăng cường tuần hoàn máu
- Giúp cơ thể sản sinh nhiệt
- Cải thiện hệ miễn dịch
- Giảm nguy cơ trầm cảm mùa đông

**Các hoạt động phù hợp:**
- **Tập trong nhà**: yoga, pilates, bài tập cardio nhẹ nhàng
- **Đi bộ nhanh** 30 phút mỗi ngày (vào lúc có nắng ấm)
- **Leo cầu thang** thay vì đi thang máy
- **Các môn thể thao trong nhà**: bơi lội trong bể bơi nước ấm, cầu lông, bóng bàn

**Lưu ý khi tập luyện ngoài trời:**
- Khởi động kỹ trước khi tập
- Mặc quần áo phù hợp, có khả năng thấm hút mồ hôi
- Uống đủ nước trước, trong và sau khi tập
- Không tập quá sức khi thời tiết quá lạnh

## 4. Phòng ngừa các bệnh thường gặp mùa đông

Mùa đông thường là thời điểm bùng phát các bệnh về đường hô hấp như cảm cúm, viêm họng...

**Biện pháp phòng ngừa hiệu quả:**
- **Rửa tay thường xuyên** với xà phòng hoặc dung dịch sát khuẩn
- **Tránh chạm tay vào mắt, mũi, miệng** khi chưa rửa tay
- **Đeo khẩu trang** khi đi đến nơi đông người, đặc biệt trong mùa dịch
- **Hạn chế tiếp xúc gần** với người đang mắc bệnh hô hấp
- **Tiêm vaccine cúm hàng năm** (đặc biệt quan trọng với người già, trẻ em)
- **Vệ sinh mũi họng** hàng ngày với nước muối sinh lý

**Khi có dấu hiệu bệnh:**
- Nghỉ ngơi, uống nhiều nước
- Dùng thuốc theo chỉ định của bác sĩ
- Tránh lây lan cho người khác

## 5. Chăm sóc da trong mùa đông

Khí hậu lạnh và khô khiến da dễ bị khô, nứt nẻ nếu không được chăm sóc đúng cách.

**Các bước chăm sóc da cơ bản:**
- Tắm với nước ấm (không quá nóng), thời gian không quá 10 phút
- Dùng sữa tắm dịu nhẹ, không chứa nhiều hóa chất tẩy rửa
- Thoa kem dưỡng ẩm ngay sau khi tắm khi da còn ẩm
- Sử dụng kem dưỡng da tay và môi thường xuyên
- Uống đủ nước để cung cấp độ ẩm từ bên trong
- Dùng máy tạo độ ẩm trong phòng nếu không khí quá khô

## 6. Đảm bảo giấc ngủ chất lượng

Giấc ngủ tốt giúp tăng cường hệ miễn dịch và cải thiện sức khỏe tổng thể.

**Các biện pháp cải thiện giấc ngủ:**
- Duy trì lịch trình ngủ đều đặn
- Tạo môi trường ngủ thoải mái: nhiệt độ phòng 18-20°C, yên tĩnh, tối
- Tránh sử dụng thiết bị điện tử trước khi ngủ 1 giờ
- Không uống cà phê, rượu bia trước khi ngủ
- Tập thói quen thư giãn trước khi ngủ: đọc sách, nghe nhạc nhẹ, tập thở sâu

## 7. Chú ý đến sức khỏe tinh thần

Mùa đông với ít ánh sáng mặt trời có thể ảnh hưởng đến tâm trạng, thậm chí gây rối loạn cảm xúc theo mùa (SAD).

**Cách cải thiện sức khỏe tinh thần:**
- Dành thời gian ngoài trời khi có nắng
- Duy trì kết nối xã hội, không tự cô lập
- Thực hành các kỹ thuật giảm stress: thiền, yoga, thở sâu
- Tham gia các hoạt động yêu thích, phát triển sở thích mới
- Sử dụng đèn trị liệu ánh sáng nếu cần thiết

---

Mùa đông không nhất thiết phải là thời gian của bệnh tật và tâm trạng u ám. Với những biện pháp chăm sóc sức khỏe đúng đắn, bạn hoàn toàn có thể tận hưởng mùa lạnh một cách khỏe mạnh và tích cực. Hãy áp dụng những lời khuyên trên và chia sẻ với người thân để cùng nhau vượt qua mùa đông an toàn và khỏe mạnh!
    `
  }
];

// Handle slugify function if needed later
export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return posts.find(post => post.slug === slug);
};

export const getRecentPosts = (count: number = 3): BlogPost[] => {
  // Sort by date (newest first) and take the first 'count' posts
  return [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
};

export const getPostsByCategory = (category: string): BlogPost[] => {
  return posts.filter(post => post.category === category);
};

export const getCategories = (): string[] => {
  const categoriesSet = new Set(posts.map(post => post.category));
  return Array.from(categoriesSet);
};

export default posts;