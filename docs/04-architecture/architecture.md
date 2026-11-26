# Kiến trúc hệ thống

## Hiện trạng source sau tích hợp V1

Runtime Next.js/React/Payload nằm ở root: src/app, src/collections, src/globals và src/content. Prototype 13 HTML được giữ tại prototype/src, có lệnh kiểm/build riêng. Root vercel.json dùng Next.js và kiểm Preview; không đổi cấu hình/env hoặc alias Production.

Posts giữ draft/publish, slug ổn định, mốc publish và searchText dẫn xuất ở server. Projects là collection có versions/drafts; SiteProfile là global có versions/drafts và projection public, chặn nội dung draft qua afterRead. Server public dùng Local API overrideAccess=false/draft=false và chỉ select trường công khai. Không có email recovery, media provider hoặc importer mới trong đợt này.

Source có chức năng không đồng nghĩa đã nghiệm thu/ra mắt. Kiểm browser được Sơn tạm hoãn; kiểm chứng thực tế/source/Preview nằm tại delivery register.

## Kiến trúc đích đề xuất

Một ứng dụng có các mô-đun rõ, triển khai cùng nhau. Next.js phụ trách website/server rendering; Payload phụ trách quản trị, dữ liệu, validation và quyền; PostgreSQL lưu nội dung; storage lưu media khi có nhu cầu được chọn. Không tách microservices hoặc xây backend Java chỉ vì portfolio là của người phát triển phần mềm.

```mermaid
flowchart TD
    Visitor["Người đọc"] --> Public["Website công khai"]
    Owner["Sơn"] --> Admin["Quản trị và editor"]
    Public --> Reader["Truy vấn dữ liệu công khai"]
    Admin --> CMS["CMS: quyền, validation, biên tập"]
    Reader --> CMS
    CMS --> DB[("Kho nội dung")]
    CMS --> Media["Kho media theo chính sách"]
```

Next.js/Payload/PostgreSQL đã được Sơn chọn để kiểm chứng; Supabase PostgreSQL cho DB thử và GitHub Actions cũng đã chọn. CMS/DB dev đã tích hợp; chưa có bằng chứng vận hành Production. Chi tiết tại [technology stack](technology-stack.md). Sơn giao tiếp tục tích hợp bước 1–5 trong khi hoãn browser PW-15; không tự đổi ADR thành Accepted hoặc đánh dấu UAT đã qua.

## Ranh giới và trách nhiệm

| Thành phần | Sở hữu | Không sở hữu |
|---|---|---|
| Trang/component public | Bố cục, điều hướng, trạng thái đọc | Không tự lấy nháp hoặc tính quyền bằng cách ẩn nút |
| Renderer bài | Chuyển cấu trúc được hỗ trợ thành nội dung an toàn | Không chạy HTML/script tùy ý |
| Mô-đun nội dung server | Truy vấn public, ánh xạ dữ liệu đọc, preview có quyền | Không truy cập DB trực tiếp từ client |
| CMS collections/globals | Schema logic, validation, access, draft/publish | Không tạo thêm API/auth song song khi cơ chế chuẩn đáp ứng |
| Adapter DB | Persistence và migration | Không dùng localStorage làm kho bài chính |
| Adapter media | File, metadata, quyền/khả năng truy cập file | Không mặc định mọi file nháp được public |
| Công cụ vận hành | Build, kiểm tra, deploy, backup/restore và log | Không coi rollback code là restore dữ liệu |

Giữ tên miền/schema nghiệp vụ nhỏ: bài, dự án, hồ sơ và chủ nội dung. Không thêm framework nghiệp vụ, generic repository hoặc event bus trước khi có vấn đề thật.

## Luồng dữ liệu

Public: request URL → server lấy bản công khai với access được áp dụng → renderer → HTML đọc được → JavaScript chỉ cho tương tác cần thiết. Không chuyển cả record admin hoặc body nháp sang client rồi lọc.

Biên tập: phiên quản trị → CMS kiểm quyền → validate theo thao tác nháp/publish → DB → trả kết quả thật → UI cập nhật trạng thái. Preview đọc nháp qua server có phiên/quyền, không cache public.

Xuất bản: ghi bản public thành công → đồng bộ bề mặt đọc/danh sách/tìm kiếm/metadata. Ở lát đầu ưu tiên đọc dữ liệu hiện hành trực tiếp để giảm nguy cơ cache sai. Nếu dùng cache ở bản sau, phải thiết kế invalidation và thử lỗi đồng bộ.

## Tổ chức source sau khi chốt stack

Bố trí dưới đây là thiết kế ban đầu; source hiện thực dùng src/app/(frontend), src/app/(payload), src/collections, src/globals, src/content và src/components. Không tạo thư mục module rỗng để khớp sơ đồ:

| Vị trí dự kiến | Trách nhiệm |
|---|---|
| src/app/(site) | Route và layout công khai |
| src/app/(cms) | Route Admin/API chuẩn của CMS |
| src/features/content | Query public/preview và renderer |
| src/features/projects | Truy vấn và trình bày dự án |
| src/components | Các UI dùng chung thực sự |
| src/cms/collections, src/cms/globals | Schema/access/hooks theo chức năng |
| src/cms/migrations | Migration database được review |
| src/styles | Token, typography và layout |
| tests | Test tích hợp/quyền và hành trình được chọn |

Không bắt buộc thêm tầng service/repository bọc từng lệnh CMS. Ranh giới server/client và module quan trọng hơn số folder.

## Kế hoạch thay nền có thể quay lại

1. Lưu mốc prototype hiện hành trong Git; đọc cấu trúc/URL/nội dung nào có thể dùng lại.
2. Thử công nghệ ở nhánh spike, không trộn fixture CMS vào dữ liệu thật.
3. Sau khi chốt, thay nền trên một nhánh tích hợp duy nhất; chuyển prototype sang nơi tham chiếu trong cùng commit khi cần, giữ link nguồn gốc.
4. Tạo lại một lát bài, quyền và preview trước khi migrate toàn bộ route.
5. Giữ hoặc redirect URL đang dùng; thay root Vercel config tương ứng framework; bỏ SOURCE.json và các bản kế hoạch xuất khỏi bản public mới sau khi kiểm link.
6. Kiểm production candidate trước đổi alias; giữ deployment trước để rollback code.

Chi tiết hợp đồng ở [data/API](api-and-data.md); môi trường/rollback ở [runbook](deployment-and-operations.md). Không công bố kiến trúc này “đã chạy” trước bằng chứng của S01.
