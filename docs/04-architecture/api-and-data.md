# Thiết kế dữ liệu và hợp đồng giao tiếp dự kiến

Cập nhật26/11: [Media và quyền file](../02-research/media-reading-20261126.md) đã có source/schema native. Media private mặc định; server cho public đúng ảnh khi publish nội dung; file qua access Payload trên bucket Supabase riêng tư. Posts có coverImage optional. Các phần Media còn ghi Proposed bên dưới là thiết kế lịch sử; live upload vẫn BLOCKED: khóa Preview đã có nhưng S3 trả SignatureDoesNotMatch403, xem [kiểm30/11](cms-images-20261130.md). Video API đã được Sơn hoãn.

**Users/Posts/Projects/SiteProfile đã có schema/API ở src root; hợp đồng triển khai V1 được ghi cuối tài liệu.** Các mục media/import và những phần đích khác vẫn là đề xuất. Bằng chứng và phần còn mở ở [delivery register](../05-agile/delivery-register.md); không coi toàn bộ hợp đồng bên dưới đã triển khai. Mô hình xuất phát từ [FR/use case](../01-product/requirements.md), không phải dữ kiện nghiệp vụ mới đã được Sơn xác nhận.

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
| Projects/profile | Collection projects / global site-profile chuẩn Payload, đã tích hợp | Quyền ghi như chủ nội dung, projection public có chọn trường |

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

## Ranh giới nhập và chuyển đổi nội dung

Bổ sung cho REQ-08; chưa có endpoint/schema import của ứng dụng trong source. [ADR 0004](adr/0004-content-import.md) đã chọn Notion API block cho nguồn đầu tiên; API của CMS khác chưa được thiết kế.

| Thao tác logic | Đầu vào | Kết quả cần đặc tả trước triển khai |
|---|---|---|
| Chuẩn hóa nội dung dán | Clipboard ở editor, bộ định dạng được hỗ trợ | Cấu trúc sửa được, xử lý markup nguy hiểm và phần không hỗ trợ |
| Chuyển đổi .docx | File từ chủ nội dung có quyền | Nội dung theo mô hình editor, cảnh báo/phần thiếu và lỗi file/chuyển đổi |
| Đọc nguồn đã chọn | Notion page ID + internal connection Read content; link chỉ để nhận ID | Lấy page/block qua API chính thức, pagination/children, ánh xạ/cảnh báo và lỗi nguồn/quyền |
| Lưu kết quả đã rà soát | Nội dung nhập được chủ nội dung chọn lưu | Đi qua validation/access/draft của CMS như bài soạn trực tiếp |

Chọn tách đọc/chuyển đổi, rà soát/chọn lưu thành nháp mới và publish thành các thao tác rõ. Nhập lại cũng là nháp mới, không merge/overwrite. Các bộ nhập dùng cùng mô hình editor/renderer, không tạo một schema bài riêng cho từng provider.

Kết quả chuyển đổi và cảnh báo không tự là bản ghi đã lưu. Khi chọn hợp đồng cụ thể cần nêu rõ giữ dữ liệu tạm ở đâu, khi nào ghi bền, lỗi giữ phần nào và có rollback/cleanup gì nếu đã tạo file. Theo ADR 0004, raw source/.docx dùng tạm, không giữ lâu dài mặc định; lưu metadata nguồn tối thiểu trong dữ liệu bài nhập (loại nguồn, ID/tham chiếu ổn định khi có, mốc nhập), không cần bảng log tổng quát. Metadata chỉ phục vụ quản trị mặc định; không lưu token/URL ký tạm vào projection public. Schema cụ thể được khóa với CMS sau PW-15.

Link từ người dùng không được dùng để đọc tùy ý các tài nguyên mạng ngoài phạm vi đã chọn. Phải kiểm nguồn/đích, quyền, thời gian và giới hạn tài nguyên theo giải pháp trước triển khai server fetch. File/media của bài nhập chịu cùng chính sách D-21; không mặc định ảnh nháp có thể public.

Test intent T-14/T-15/T-16 chưa được chạy. [Content authoring](../01-product/content-authoring.md) và ADR 0004 giữ quyết định thiết kế cùng giới hạn; [UC-09/UC-10](../01-product/use-cases.md) mô tả luồng. Media provider/secret/source live chưa được cấp và không có test tích hợp đã đạt.

## Migration và indexing

Collections/globals là nguồn schema ứng dụng; migration được sinh, đọc và commit cùng thay đổi. Ràng buộc slug duy nhất và index hỗ trợ đọc published được đối chiếu SQL sinh ra. Không để schema push tùy ý lên production.

Khi chuyển prototype: chỉ đưa bài mẫu vào fixture/test có nhãn; nội dung thật cần duyệt. Search được tạo từ projection public khi dữ liệu thay đổi, không giữ JSON sửa tay làm nguồn chuẩn. Export cần bảo toàn body structure, phiên bản cần giữ, file và quan hệ.

Quy tắc xóa/ẩn, đổi slug và giữ version là D-22; chưa làm chức năng phá hủy dữ liệu trước quyết định. [Runbook](deployment-and-operations.md) quy định migration, rollback code và restore riêng biệt.

## Ánh xạ đã triển khai trong PW-15

/bai-viet/[slug] đọc chỉ published qua projection title/excerpt/body; /xem-truoc/[id] xác thực cookie Payload ở server trước đọc draft bằng user context và overrideAccess=false. Hai đường dùng Article/RichText chung, dynamic/no public cache; tài khoản không đi trong props của renderer. Admin preview dùng ID bài đã lưu. REST gốc Payload được kiểm trực tiếp bằng cookie; type dữ liệu sinh từ collections/globals ở src/payload-types.ts. Phần bổ sung V1 bên dưới mô tả hiện trạng tiếp theo; media/import còn là thiết kế.

## Hợp đồng triển khai V1 — trước bước 6

Theo chỉ dẫn triển khai các bước 1–5 ngày 25/11/2026, runtime được đưa về root. Bài viết và dự án dùng draft/publish chuẩn của Payload; slug được giữ sau publish. publishedAt và publicUpdatedAt do hook server quản lý, không nhận mốc do client tự đặt. Dữ liệu cũ được backfill từ phiên bản published có thật, không suy ngày publish từ updatedAt nháp.

searchText là trường dẫn xuất chỉ ở server, không trả trong projection public. Chuẩn hóa dấu và đ/Đ; query tối đa 200 ký tự, page 1–1000, mỗi trang 12 kết quả để giới hạn tài nguyên đầu vào/đầu ra. Các giá trị này là lựa chọn kỹ thuật của lát hiện tại, không phải quota nghiệp vụ. Dùng query contains native, chưa thêm extension/engine tìm kiếm; danh sách/tìm kiếm chỉ xét bản published. Không tải toàn bộ body vào chỉ mục client.

Projects có title/slug/summary/projectState/contribution/body/evidence và mốc publish. projectState là văn bản do chủ nội dung nhập, chưa tạo enum trạng thái nghiệp vụ mới. SiteProfile là một global có name/headline/introduction/body/interests/approvedLinks/selectedProjects; access update/readVersions chỉ owner. afterRead trả projection public khi trạng thái published, trả đối tượng rỗng cho draft từ khách trên cả Local API/REST. Trang chưa có dữ liệu được publish có empty state thật; không lấy dữ kiện mẫu hoặc email đăng nhập để điền.

Migration 20261124_173558_v1_content do Payload sinh, thêm bảng/column/index/FK theo schema và guard RLS/revoke cho 12 bảng mới. Không xóa trường/nội dung cũ; chuẩn hóa dữ liệu tìm kiếm và mốc publish trong cùng native migration. Không thực hiện down/reset trên DB dev chứa bài thật.

Payload chặn query trên field không có read access. Hàm tìm kiếm public dùng context Local API riêng v1PublicSearch để query searchText nhưng vẫn overrideAccess=false, draft=false và select projection public. Context này chỉ do server đặt, không lấy từ query/body REST; field không được trả qua API public. Kiểm hồi quy gồm giả mạo context bằng query REST phải bị từ chối, cùng các kiểm không lộ working copy.

## Metadata và canonical trong bước 6

publicMetadata tạo title/description/OpenGraph/Twitter từ trường public. Bài dùng title/excerpt/mốc public, dự án dùng title/summary; không đọc draft hoặc account để tạo metadata. generateMetadata và page dùng reader published chung, theo đúng params của từng bề mặt trong Next 16.4.6: page giữ xử lý URL đã kiểm trước đó, metadata nhận slug đã được giải mã và không decode lần nữa.

SITE_URL là origin server tùy chọn, chỉ đặt sau khi chọn domain; không nhận credentials/query/path. Production yêu cầu HTTPS nếu cấu hình origin. Preview có thể dùng hostname VERCEL_URL; khi chưa có origin thì không tự tạo canonical localhost. Index vẫn bị chặn bởi robots/noindex hiện có, biến SITE_URL không bật index.

Kiểm SSR cho bot facebookexternalhit xác nhận title/description trong head, canonical giữ slug Unicode/khoảng trắng/literal percent và public revision khi sửa nháp. Đây là test bot trong production server loopback, không phải trình duyệt thực hoặc crawler Internet đã truy cập deployment được bảo vệ.

## ContactMessages — lựa chọn26/11

Sơn đã chọn nhận form vào CMS. Collection contact-messages lưu name/email/organization/topic/message, handled, submissionID unique và timestamps. Next server action kiểm FormData rồi gọi native Local API với context nội bộ cho phép create; REST guest không được ghi hoặc đọc hộp thư. Owner đọc/cập nhật/xóa qua native Admin; field/topic/độ dài ở config/contact.ts. Thông báo client không trả record/ID hoặc lỗi SQL. RLS/revoke giữ mô hình app role truy cập server. [Thiết kế](../02-research/contact-inbox-layout-20261126.md) ghi replay, giới hạn cửa sổ email và job migration/fixture riêng; build web mặc định tiếp tục chỉ đọc.

## Hợp đồng không gian nội dung —26/11

Spaces là collection native có title/slug/introduction/body và versions/drafts. Ba slug cố định do config/spaces.ts quản lý; owner sửa nội dung, không thêm/xóa hoặc đổi slug qua Admin/API chuẩn. Posts/Projects thêm spaces: relationship hasMany đến spaces, không bắt buộc để giữ nội dung cũ/chung. Public API và Local reader áp overrideAccess=false/draft=false; reader chọn projection cần thiết. Quan hệ trên native versions giữ snapshot phân loại.

/khong-gian/:slug có metadata riêng, /bai-viet và /du-an nhận query khong-gian; mã sai/lặp/chưa public trả404. Kết hợp điều kiện space ID với search/selected IDs tại DB trước paginate/count. Chi tiết nhận context nếu nội dung thuộc không gian ấy, backlink giữ context; canonical vẫn URL chi tiết cũ không query. /xem-truoc/khong-gian/:id xác thực phiên trước đọc draft.

Native migration20261126_061532_content_spaces thêm6 bảng và cột nullable locked relation; RLS/revoke giữ app-owner model. Khởi tạo ba giới thiệu tối thiểu một lần. Backfill chỉ quan hệ FIDO22 → phần mềm; bài9 sau đọc nội dung AI/kỹ năng/tự học → phần mềm và con người; đồng bộ quan hệ các phiên bản, không đổi trường cũ hoặc publish working copy. Bài/dự án khác chưa phân loại không bị mặc định. Job thử được gọi riêng, web build không migrate/seed/fixture; không thêm API wrapper hoặc provider.
