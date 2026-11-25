import { mkdirSync, writeFileSync } from 'node:fs';
mkdirSync('sample-seed-receipt', { recursive: true });
writeFileSync('sample-seed-receipt/index.html', '<!doctype html><html lang="vi"><meta charset="utf-8"><title>Preview sample seed</title><h1>Đã kiểm nội dung mẫu trên Preview.</h1><p>Đây là receipt của job riêng, không phải website bàn giao.</p></html>');
