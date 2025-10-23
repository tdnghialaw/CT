import { Transaction } from '../types';

declare const XLSX: any;

export const exportToExcel = (data: Transaction[], fileName: string): void => {
    if (typeof XLSX === 'undefined') {
        alert('Thư viện xuất Excel chưa được tải.');
        return;
    }

    const formattedData = data.map(item => ({
        'Ngày': new Date(item.date).toLocaleString('vi-VN'),
        'Mô Tả': item.description,
        'Số Tiền': item.amount,
        'Loại': item.type === 'income' ? 'Thu nhập' : 'Chi tiêu',
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'GiaoDich');

    // Auto-size columns
    const cols = Object.keys(formattedData[0] || {});
    const colWidths = cols.map(col => ({
      // Fix: Corrected property access on 'item' which was incorrectly `item[0]`.
      // Also added nullish coalescing to safely handle any potential null/undefined values.
      wch: Math.max(...formattedData.map(item => ((item[col as keyof typeof item]) ?? '').toString().length), col.length) + 2
    }));
    worksheet['!cols'] = colWidths;

    XLSX.writeFile(workbook, `${fileName}.xlsx`);
};