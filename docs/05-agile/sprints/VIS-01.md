# VIS-01 — Nghiên cứu tham chiếu và cải thiện visual V1

**Kế hoạch đề xuất / Forecast, chưa Active.** Sơn yêu cầu lập sprint này sau khi có khung nội dung mẫu. Không đổi tên S01/S02 hoặc ngụ ý các sprint đó đã hoàn thành. Timebox đề xuất: 2 tuần; ngày lịch, capacity và phần việc cam kết còn phải chốt ở Planning, không tự gán giờ làm/velocity của Sơn.

## Sprint Goal

Từ cùng bộ nội dung mẫu có nhãn, tạo một trải nghiệm thống nhất để người xem hiểu Sơn đang trình bày điều gì, tìm được dự án và đọc bài thoải mái; có cá tính từ tham chiếu nhưng giữ luồng rõ trên desktop/mobile/bàn phím. Chứng minh cải thiện bằng before/after và kiểm hành vi, không chỉ bằng tên hiệu ứng.

## Đầu vào đã có

- [Nghiên cứu cập nhật](../../02-research/visual-reference-review-20261125.md) đối chiếu Dennis/Lynn/Code Dạo/Wecommit; các tương tác động chưa được nhận đã kiểm.
- Native CMS/template có Posts/Projects/SiteProfile; một bài thật được bảo toàn.
- Seed Preview có 1 hồ sơ 5 mục, 3 dự án, 2 bài mẫu, 3 kênh minh họa. Nội dung mẫu không phải tiểu sử/thành tích/kênh liên hệ thật.
- [UI/token hiện hành](../../03-design/ui-and-design-system.md), [requirements](../../01-product/requirements.md), [test strategy](../test-strategy.md).
- [Readiness](../v1-launch-readiness.md) còn mở browser/performance, media/production/recovery; sprint visual không tự đóng các cổng đó.

## Phạm vi theo lát sử dụng

| Lát | Liên quan | Đầu ra | Ưu tiên |
|---|---|---|---|
| VIS-A — Hiểu con người và khám phá công việc | PW-03/04/13/34 | Header/hero, selected work và case entry dùng dữ liệu CMS, có phân cấp và cover nguyên gốc | Must |
| VIS-B — Tìm và đọc | PW-07/11/18/19/20/34 | List/article typography, điều hướng, theme và trạng thái đọc nhất quán | Must |
| VIS-C — Giới thiệu và kết nối | PW-05/13/18/19 | About/contact nhóm rõ, CTA đúng loại kênh, giữ nhãn mẫu | Should; token/focus/theme của trang vẫn thuộc Must |
| Một chi tiết cá tính kiểu editorial/playful | PW-17/18/19/20 | Một module phụ nguyên gốc, có đường truy cập thông thường và bản tĩnh | Could; bỏ trước nếu không đủ capacity/performance |

Đây là phạm vi đề xuất cho Planning, chưa kéo toàn bộ các story liên quan vào cam kết. Story status vẫn chỉ ở backlog. Không đổi PW-17 Later thành yêu cầu bắt buộc của V1.

## Nhiệm vụ và điều kiện chuyển bước

| Task | Công việc | Đầu ra để review | Phụ thuộc / cách kiểm |
|---|---|---|---|
| VIS01-T01 | Capture baseline sau seed trên Preview: home, projects, article, about/contact | Bộ before có source/URL, viewport 360/768/1280, light/dark và dữ liệu dùng | Browser phải hoạt động; không thay screenshot bằng HTTP |
| VIS01-T02 | Kiểm sâu tham chiếu: layout, type, spacing, cover, hover/touch/focus, chuyển trang | Ma trận observed–áp dụng–không áp dụng, nguồn và lý do | T01; phân biệt Dennis 2022 và bản live, Lynn case và tương tác thực |
| VIS01-T03 | Đề xuất hai composition cho hero/selected work, chốt một hệ token chung | Moodboard có nguồn, desktop/mobile composition, type/spacing/color/motion tokens | T02; Sơn review bản cụ thể; font Việt/giấy phép rõ trước dùng |
| VIS01-T04 | Tích hợp lát hero/header bằng CMS | Một trang chủ có hierarchy, CTA/context và mobile navigation thực | T03; keyboard/touch, chữ dài, theme; không hardcode tiểu sử |
| VIS01-T05 | Tích hợp trưng bày dự án/case entry | Selected work có cover/preview nguyên gốc, role/state và đường đọc case | T03/T04; asset có nguồn và fallback, credit/mẫu rõ; không copy ảnh đối thủ |
| VIS01-T06 | Tích hợp list/article reading system | Title/excerpt/date, cột đọc, headings/list/quote/code/link và back navigation nhất quán | T03; bài thật slug đặc biệt + bài mẫu ngắn/dài, không regress search/publish |
| VIS01-T07 | Áp hệ visual cho About/contact | Section nhóm rõ, nhịp chữ và liên hệ trung thực trên hai theme | T04; không đổi link mẫu thành cam kết nhận tin, không thêm form/provider |
| VIS01-T08 | Prototype một chi tiết cá tính phụ nếu còn capacity | Demo có mục đích và bản giảm chuyển động/tĩnh | T04–T07 đạt; không méo chữ/khóa cuộn/custom cursor bắt buộc |
| VIS01-T09 | Verify từng lát và hồi quy phần ảnh hưởng | Before/after cùng dữ liệu; keyboard/touch/zoom, light/dark/reduced motion; số đo performance | Đi cùng T04–T08; ghi FAIL/NOT_RUN thật, sửa vấn đề chặn |
| VIS01-T10 | Demo/review và cập nhật tài liệu/backlog | Phản hồi của Sơn, phần giữ/bỏ/sửa và backlog tiếp theo | Có bản chạy + bằng chứng; không ghi UAT khi chưa có người thử |

## Nhịp đề xuất trong timebox

| Chặng | Trọng tâm | Cổng |
|---|---|---|
| Đầu sprint | T01/T02: baseline và nghiên cứu động | Có nguồn/ảnh/đoạn quan sát thật để chọn hướng |
| Chọn hướng | T03: composition và token, chốt lát vừa capacity | Không triển khai đồng loạt khi chưa có hướng thống nhất |
| Triển khai theo lát | T04/T05 rồi T06/T07; T09 đi cùng mỗi lát | Mỗi lát có Preview dùng được, giữ nội dung/quyền/metadata |
| Cuối sprint | T09/T10; T08 chỉ khi điều kiện cho phép | Demo, phản hồi và trạng thái trung thực; không tự ra mắt |

Nếu capacity thấp, giảm phạm vi sang hero/selected work + reading trước, đưa contact polish/chi tiết phụ sang kỳ sau. Không cắt kiểm mobile/phím/nhãn mẫu để nhận visual Done.

## Tiêu chí nghiệm thu visual

1. Một hệ token/type/spacing chung; main/secondary hierarchy và nhịp section có lý do, không ghép bốn thương hiệu.
2. Dữ liệu CMS và nhãn mẫu vẫn rõ. Không public số liệu, credit, khách hàng hoặc thông tin cá nhân bịa như dữ kiện thật.
3. Viewport kiểm 360/768/1280px và các điểm phát hiện vỡ: không mất nội dung/chức năng, không tràn ngang ngoài thành phần có chủ đích như code.
4. Điều hướng/CTA dùng được bằng bàn phím và chạm, focus rõ, tên truy cập đúng; không chỉ có hover.
5. Light/dark/system và reduced motion có kết quả thực; chuyển động không che nội dung hoặc chặn đọc. Có phiên bản tĩnh cho module phụ.
6. Trước/sau dùng cùng dữ liệu, môi trường và hành trình. Đo browser/performance thật rồi xử lý regression có căn cứ; warm SSR cũ không thay Web Vitals.
7. Kiểm server/HTTP liên quan vẫn qua: draft/access/publish/search/slug đặc biệt/metadata/canonical; không đổi contract chỉ để vượt kiểm.
8. Asset/font do mình tạo hoặc có quyền dùng; có fallback/alt phù hợp. Mặc định prototype dùng CSS/SVG nguyên gốc; cần model media/upload thì refinement D-21 trước code, không tự thêm provider.
9. Có review bản chạy và ghi phản hồi; chưa browser/UAT thì không ghi Done.

## Ranh giới

Chưa đưa newsletter/bình luận/taxonomy/series mới, nhập Word/Notion, form gửi mail, 3D nặng hoặc thư viện motion/UI mới vào Must. Không mở Production/index, tự chọn ngân sách hoặc cam kết thêm dịch vụ. Không clone toàn bộ giao diện, font, mã, ảnh, logo hay nội dung của nguồn.


## Hai hướng composition để dựng ở T03

| Hướng | Màn hình đầu và nhịp trang | Điều cần Sơn đánh giá trên prototype |
|---|---|---|
| A — Editorial studio | Tên/headline lớn, intro lệch cột, selected work có cover lớn và vai trò; bài viết chuyển sang nhịp yên tĩnh | Có nhìn ra con người và đường vào dự án; cover đủ thông tin, không chỉ là nền trang trí |
| B — Notebook/workspace | Chất liệu giấy nhẹ, số chương, một minh họa CSS/SVG nguyên gốc và thẻ công việc; đọc bài giữ cột ổn định | Cá tính có gắn nội dung; chi tiết phụ không làm chậm hoặc che luồng đọc |

Chọn một hướng làm nền, không ghép hai hero và cả bộ hiệu ứng. Đây là phương án thiết kế cho Sơn, chưa phải hình đã dựng hoặc được duyệt.

## Danh mục visual/interaction ứng viên

| Hạng mục | Mức đề xuất | Điều kiện nghiệm thu |
|---|---|---|
| Hero typography và nhịp bất đối xứng | Must | Cùng token, tiếng Việt/chữ dài không bị cắt, mobile sắp lại có chủ đích |
| Selected work có cover lớn, role/state và CTA case | Must | Cover CSS/SVG nguyên gốc trong prototype, alt/decorative đúng; dữ liệu và nhãn mẫu không đổi |
| Preview ảnh khi hover trên desktop | Should, sau quan sát T02 | Touch luôn có cover, focus có thông tin tương đương; không bắt con trỏ đặc biệt hoặc phụ thuộc hover |
| Paper/dark texture nhẹ và dấu chương | Must nếu chọn B, tiết chế nếu chọn A | Nội dung vẫn đọc rõ, không sao chép texture/font nguồn, hai theme và reduced motion được kiểm |
| Nút/chỉ dấu có phản hồi nhẹ | Should | Idle/hover/focus/touch đầy đủ; trạng thái không chỉ biểu đạt bằng chuyển động |
| Magnetic button hoặc transition giữa trang | Could, phải kiểm nguồn hiện tại trước | Không khóa cuộn/trì hoãn link; bản tĩnh; đo ảnh hưởng và dùng CSS/DOM sẵn có trước cân nhắc library |

Không khẳng định các hiệu ứng ứng viên đã được chạy trên website nguồn. Thư viện mới cần có nhu cầu và quyết định tương ứng; tên công nghệ mà đối thủ dùng không tự là lý do cài vào dự án.

## Phân công và kiểm soát

Codex: nghiên cứu, đề xuất thiết kế, source/verify và bằng chứng trong phiên được giao. Sơn: quyết định hướng trên bản cụ thể, nội dung được công khai và feedback/UAT; chưa gán lịch cho Sơn hoặc ghi đã review. Chốt start/end/capacity ở Planning mới đổi Forecast sang Active; mọi phần còn mở giữ tại [current iteration](../current-iteration.md) và [backlog](../product-backlog.md).

## Thực hiện bản thử theo yêu cầu tiếp tục — 25/11/2026

Sơn yêu cầu tiếp tục sau bản kế hoạch. Đã dựng hai composition read-only T03 trên Preview để có kết quả cụ thể chọn hướng; [bảng so sánh và bản chạy](../../03-design/visual-proposals-20261125.md), bằng chứng E-VIS-PROTOTYPE-08 trong [delivery register](../delivery-register.md).

| Task | Phần có đầu ra / phần còn thiếu |
|---|---|
| VIS01-T01 | BLOCKED browser: môi trường local unavailable trước khi capture; chưa có bộ before 360/768/1280 |
| VIS01-T02 | Có desk research/case/CSS và bổ sung đối chiếu; tương tác live của nguồn chưa kiểm browser |
| VIS01-T03 | Có hai home composition bằng CMS và token chung để review; chưa chốt hướng hoặc nghiệm thu responsive/visual |
| VIS01-T09 | Source/build/HTTP route/guard được kiểm theo receipt; không thay keyboard/touch/zoom/theme/reduced-motion/browser performance |

Đây là tiến hành phần độc lập của T03 theo task trực tiếp, không đổi phụ thuộc/cổng nghiệm thu để nhận các bước trước đã đạt. VIS-01 vẫn Forecast, chưa gán ngày/capacity của Sơn. T04–T07 tích hợp hướng chủ đạo chờ lựa chọn trên hai bản thử; chưa nhận toàn site đã redesign hoặc Done.

## Studio đã chọn và phản hồi cảm xúc — 25/11/2026

Sơn chọn A/Studio, đồng thời yêu cầu sửa cảm giác AI, bổ sung cảm xúc con người và motion/hover. T03 đã có lựa chọn hướng; không hỏi lại A/B. T04/T05 đã có Studio tích hợp homepage, artwork nguyên gốc và motion theo [đặc tả](../../03-design/studio-motion-20261125.md). T06/T07 toàn bộ trang còn lại và T01/T02/T09 browser/UAT chưa nhận hoàn tất. Lựa chọn hướng không là nghiệm thu bản sửa.

Giữ Forecast vì chưa có lịch/capacity; thực hiện theo task trực tiếp, không tự đổi story thành Done. Source/CI/HTTP và giới hạn mới ở E-STUDIO-MOTION-09 trong delivery register.
