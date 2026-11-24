import { mkdirSync, writeFileSync } from 'node:fs';

// Chỉ là job vận hành riêng; không được gọi từ build ứng dụng hoặc HTTP endpoint.
await import('./bootstrap-owner');
const directory = '.next/owner-bootstrap-receipt';
mkdirSync(directory, { recursive: true });
writeFileSync(directory + '/index.html', '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Thiết lập tài khoản</title><p>Đã hoàn tất thiết lập tài khoản Preview.</p></html>');
