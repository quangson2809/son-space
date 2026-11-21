# Thiết kế dữ liệu và hợp đồng giao tiếp dự kiến

**Mô hình đích đề xuất; chưa tích hợp vào sản phẩm chính.** [Spike PW-15](../../spikes/pw15/README.md) có collection/API cho bài chữ, không phải toàn schema R1. Mô hình xuất phát từ [FR/use case](../01-product/requirements.md), không phải dữ kiện nghiệp vụ mới đã được Sơn xác nhận. Nếu PW-15 chọn công cụ khác, giữ hợp đồng hành vi và thay chi tiết adapter.

## Mô hình logic

```mermaid
erDiagram
    OWNER ||--o{ POST : edits
    POST ||--o{ POST_VERSION : keeps
    POST }o--o{ MEDIA : references
    PROJECT }o--o{ MEDIA : uses
    SITE_PROFILE ||--o{ PROJECT : highlights
```

Đây là quan hệ khái niệm. Không tự tạo join table/enumeration hoặc schema SQL thủ công trước khi chốt CMS; các bảng nội bộ auth/versions/relations do công cụ sinh và migration phải được review. SITE_PROFILE là cấu hình đơn, không phải nhiều hồ sơ người dùng.

## Từ điển dữ liệu đề xuất

| Đối tượng | Trường logic | Kiểu/ý nghĩa và ràng buộc dự kiến |
|---|---|---|
| Post | id | ID do kho nội dung quản lý; không cho client tự dùng để cấp quyền |
| Post | title, excerpt | Văn bản; yêu cầu trước public; nháp có thể chưa hoàn chỉnh |
| Post | slug | Đường dẫn duy nhất; kiểm ở server/DB, giữ sau lần public đầu |
| Post | body | Rich text có cấu trúc; chỉ bật node được renderer hỗ trợ, không HTML tùy ý |
| Post | publication state | Draft/Published của CMS; bản nháp mới tách khỏi bản public đang đọc |
| Post | publishedAt, createdAt, updatedAt | Mốc do server quản lý; không dùng updatedAt của nháp làm ngày cập nhật public |
| Post | public revision date | Ngày của phiên bản public, cập nhật khi publish; ánh xạ cụ thể sau spike |
| Post | topic labels, related links | Tùy chọn; không fix cứng sở thích thành bảng danh mục ngay |
| PostVersion | parent, snapshot, timestamp | Phiên bản phục vụ draft/preview; quyền riêng, thời gian giữ chưa chốt |
| Owner | CMS account fields | Tài khoản quản trị tối thiểu; password/session do CMS xử lý, không trả qua public |
| Project | slug, title, summary, body | Case study có cấu trúc, slug duy nhất |
| Project | projectState, contribution, evidence | Đã làm/đang làm, vai trò và bằng chứng; giá trị enum chính xác chốt với dữ liệu thật |
| Media | file reference, mime/size, alt/caption, access | Metadata và tham chiếu storage; quyền truy cập file nháp cần D-21 |
| SiteProfile | introduction, approved links, selected projects | Cấu hình đơn, chỉ thông tin được duyệt; không suy ra CV/điện thoại phải công khai |

Không chốt độ dài tối đa, enum chuyên môn, taxonomy, số ảnh, quota hoặc quy tắc xóa từ ví dụ. Khi triển khai, giới hạn kỹ thuật cần giải thích qua kích thước payload/khả năng UI và được ghi vào contract/config.

## Thao tác và ranh giới API

Nếu chọn Payload, ưu tiên Admin UI và API chuẩn; server website đọc bằng Local API. Không cần viết một REST backend bọc lại toàn bộ CMS. Bảng dưới là hành vi dự kiến cần kiểm, không phải danh sách endpoint đang có.

| Operation | Đường/cơ chế dự kiến | Quyền và kết quả cần giữ |
|---|---|---|
| List/read public posts | Server query; REST collection /api/posts nếu được expose | Chỉ bản published và các trường public; có phân trang/giới hạn truy vấn |
| Create/save draft | CMS Admin → POST/PATCH collection posts | Phiên chủ nội dung; trả ID, trạng thái và dữ liệu đã lưu; không tự publish |
| Read/edit draft | CMS Admin / Local API có user context | Chỉ chủ nội dung; version mới nhất, không cache public |
| Preview | Route riêng được xây sau chốt stack | Kiểm phiên/quyền ở server trước đọc nháp; dùng cùng renderer |
| Publish/update | Thao tác CMS được mapping rõ | Kiểm trường public, slug duy nhất, ghi bản công khai; không dùng cờ draft như quyền |
| Search | Truy vấn/projection nội dung công khai | Không chứa nháp/field admin; tìm tiếng Việt được thử trên dữ liệu đại diện |
| Login/logout/current user | API auth chuẩn của CMS | Cookie/session bảo vệ phù hợp; không tự lưu credential trong client |
| Bootstrap owner | Quy trình local/private trước mở quản trị ra Internet | Tạo chủ ban đầu, đóng khả năng tạo quản trị công khai và thử trực tiếp |
| Projects/profile | Collection/global sau S01 | Quyền ghi như chủ nội dung, projection public có chọn trường |

Với Payload, Local API phải xem rõ overrideAccess, user context, draft option và select/populate. Mặc định bỏ qua quyền phía server không được đi theo một đường nhận ID/slug từ người ngoài. Test cả REST và server-render, không chỉ ẩn Admin UI.

## Hợp đồng công khai ổn định

Danh sách chỉ cần id/slug/title/excerpt/publication date và thông tin media được cho phép. Chi tiết bổ sung body đã được xác thực. Dữ liệu account/session/versions không thuộc response public. Không serialize đối tượng CMS đầy đủ vào hydration hoặc search-index client.

Preview không phải một cờ URL đủ quyền. Query draft từ người không được phép phải bị chặn dù đoán đúng slug. Storage cần chính sách tương ứng cho file; private page không tự làm URL ảnh public thành private.

## Validation, lỗi và tính nhất quán

| Tình huống | Hành vi đề xuất | Test |
|---|---|---|
| Slug trùng / trường public thiếu | Không công khai; lỗi gắn trường và giữ nội dung nhập | T-07 |
| Khách ghi hoặc đọc nháp | Server từ chối; không có nội dung nháp trong error | T-03 |
| Không tìm thấy bài public | Public 404, không phân biệt ngầm một nháp tồn tại | T-04 |
| Kho dữ liệu/mạng lỗi khi lưu | Không báo đã lưu; không đổi bản public | T-02 |
| Block/link nguy hiểm | Không thực thi; trả lỗi phù hợp hoặc render an toàn theo policy | T-05 |
| DB lưu xong nhưng refresh dữ liệu đọc lỗi | Ghi nhận phần đã thành công; thử đồng bộ đúng thao tác | T-07 |
| Token hết hạn | Không ghi; yêu cầu xác thực lại, giữ bản đang nhập khi còn phiên trang | T-02/03 |

Mã HTTP và shape lỗi chuẩn phải xác minh theo version CMS ở PW-15; không tự đặt API envelope song song. Nếu phải viết custom route, hợp đồng request/response/error cần có trước code route đó.

## Migration và indexing

Collections/globals là nguồn schema ứng dụng; migration được sinh, đọc và commit cùng thay đổi. Ràng buộc slug duy nhất và index hỗ trợ đọc published được đối chiếu SQL sinh ra. Không để schema push tùy ý lên production.

Khi chuyển prototype: chỉ đưa bài mẫu vào fixture/test có nhãn; nội dung thật cần duyệt. Search được tạo từ projection public khi dữ liệu thay đổi, không giữ JSON sửa tay làm nguồn chuẩn. Export cần bảo toàn body structure, phiên bản cần giữ, file và quan hệ.

Quy tắc xóa/ẩn, đổi slug và giữ version là D-22; chưa làm chức năng phá hủy dữ liệu trước quyết định. [Runbook](deployment-and-operations.md) quy định migration, rollback code và restore riêng biệt.

## Ánh xạ đã chạy trong PW-15

Chỉ áp dụng thư mục spike và bộ phiên bản trong ADR 0003. Không thay contract của prototype hoặc tự đặt API wrapper.

| Nhiệm vụ | Cơ chế/đường thực tế | Giới hạn đã kiểm |
|---|---|---|
| Quản trị | `/admin`, collection `posts` của Payload | Chủ đăng nhập, Save Draft/Publish changes chuẩn |
| Lưu/mở lại | REST chuẩn `/api/posts`, `/api/posts/:id`; Local API | Auth/access ở server, nháp không đủ trường được lưu; lỗi không ghi |
| Preview | `/preview/:id` | Chưa login trả 404 trước query draft; chủ đọc draft mới nhất; private/no-store/noindex |
| Public | `/bai-viet/:slug`, list `/` của spike | Query có select public, `overrideAccess: false`, `user: null`, `draft: false` và published filter |
| Phiên bản | `/api/posts/versions` và readVersions | Khách bị chặn; không dùng draft=true để cấp quyền |
| Owner đầu | Lệnh bootstrap local, context nội bộ | Hook chặn create kể cả overrideAccess=true khi chưa có owner nhưng thiếu context; first-register/POST public không mở quyền |
| Mốc public | `publishedAt`, `publicUpdatedAt` | Server đặt lúc publish; save draft và mốc client không đổi ngày public |
| Export | Public hiện hành + working copy | Restore sang DB khác qua CMS; ID/ngày sinh lại, chưa là backup lịch sử/auth/media |

HTTP public/preview không thấy bài: 404. REST khách ghi/version bị từ chối; lỗi lưu mạng là request thất bại và toast lỗi, không phải response thành công giả. Bộ test kiểm cả list và đọc thẳng draft qua ID. Schema push chỉ bật cho DB local/test rỗng; migration để tích hợp vẫn thuộc S01-T02.
