// ----------------------------------------------------------------------

import { gridFilteredSortedRowIdsSelector } from '@mui/x-data-grid-premium';
import { GridApiPremium } from '@mui/x-data-grid-premium/models/gridApiPremium';
import { ARGB_BLACK, EMPTY } from 'src/store/constants';

export const hasParams = (url: string): boolean => {
  const queryString = url.split('?')[1];
  return queryString ? new URLSearchParams(queryString).toString().length > 0 : false;
};
export const getToday = () => {
  var date = new Date();
  var year = date.getFullYear();
  var month = ('0' + (1 + date.getMonth())).slice(-2);
  var day = ('0' + date.getDate()).slice(-2);

  return year + '.' + month + '.' + day;
};
// ----------------------------------------------------------------------

export function removeLastSlash(pathname: string): string {
  /**
   * Remove last slash
   * [1]
   * @input  = '/dashboard/calendar/'
   * @output = '/dashboard/calendar'
   * [2]
   * @input  = '/dashboard/calendar'
   * @output = '/dashboard/calendar'
   */
  if (pathname !== '/' && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }

  return pathname;
}

// ----------------------------------------------------------------------

export function removeParams(url: string): string {
  try {
    const urlObj = new URL(url, window.location.origin);

    return removeLastSlash(urlObj.pathname);
  } catch (error) {
    return url;
  }
}

// ----------------------------------------------------------------------
export const division = function (arr: any, n?: number) {
  if (!n) {
    n = 5;
  }
  const len = arr.length;
  const cnt = Math.floor(len / n);
  const tmp = [];

  for (let i = 0; i <= cnt; i++) {
    const splice = arr.splice(0, n);

    if (splice.length !== 0) {
      tmp.push(splice);
    }
  }

  return tmp;
};

export const getPer = (cnt: number, allCnt: number) => {
  const val = Math.round((cnt / allCnt) * 100);

  if (isNaN(val)) {
    return 0;
  }
  return val;
};

export const openUrl = (url: string) => {
  window.open(url);
};

export const getPlaceUrl = (placeId: number) => {
  return 'https://m.place.naver.com/place/' + placeId;
};

export const openPlaceNaver = (placeId: number) => {
  openUrl(getPlaceUrl(placeId));
};

export const getBytes = (str: string) => {
  let character;
  let charBytes = 0;

  for (let i = 0; i < str.length; i += 1) {
    character = str.charAt(i);

    if (escape(character).length > 4) charBytes += 2;
    else charBytes += 1;
  }

  return charBytes;
};

export function isExternalLink(url: string): boolean {
  return url.startsWith('http');
}

export const getLocalStorage = (key?: string) => {
  const item = localStorage.getItem(key || document.location.pathname);
  if (item) {
    return JSON.parse(item);
  }
  return null;
};

export const setLocalStorage = (value: any, key?: string) => {
  if (!key) {
    key = document.location.pathname;
  }

  if (typeof value === 'string') {
    localStorage.setItem(key, value);
  } else {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

export const base64ToArrayBuffer = (str: string) => {
  const binaryString = window.atob(str);
  const binaryLen = binaryString.length;
  let bytes = new Uint8Array(binaryLen);
  for (var i = 0; i < binaryLen; i++) {
    var ascii = binaryString.charCodeAt(i);
    bytes[i] = ascii;
  }
  return bytes;
};

export const saveByteArrayXlsx = (fileName: string, str: string) => {
  const byte = base64ToArrayBuffer(str);
  var blob = new Blob([byte], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  var link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.download = fileName;
  link.click();
  link.remove();
};

export const downloadExcel = (
  fileName: string,
  apiRef: React.MutableRefObject<GridApiPremium>,
  excelShowColumns?: string[]
) => {
  const fields = [];

  const columnVisibilityModels = Object.keys(apiRef.current.state.columns.columnVisibilityModel);
  for (const field of apiRef.current.state.columns.orderedFields) {
    if (
      (columnVisibilityModels.indexOf(field) === -1 &&
        field.indexOf('Diagnose') === -1 &&
        field !== 'delete') ||
      excelShowColumns?.includes(field) === true
    ) {
      fields.push(field);
    }
  }

  apiRef.current.exportDataAsExcel({
    getRowsToExport: () => gridFilteredSortedRowIdsSelector(apiRef),
    fileName: fileName,
    fields: fields,
    exceljsPostProcess: async (processInput) => {
      const worksheet = processInput.worksheet;
      const lengthMap: { [field: string]: number } = {};
      worksheet.columns.forEach((column, columnIndex) => {
        const cell = worksheet.getRow(1).getCell(columnIndex + 1);

        cell.style = {
          border: {
            top: { style: 'thin', color: { argb: 'ff000000' } },
            bottom: { style: 'thin', color: { argb: 'ff000000' } },
            left: { style: 'thin', color: { argb: 'ff000000' } },
            right: { style: 'thin', color: { argb: 'ff000000' } },
          },
          alignment: { horizontal: 'center' },
          font: { bold: true },
        };

        if (column.key && cell.value) {
          const maxLength = getBytes(cell.value.toString());
          if (!lengthMap[column.key] || lengthMap[column.key] < maxLength) {
            lengthMap[column.key] = maxLength;
          }
        }
      });

      let rowSeq = 1;

      apiRef.current.getAllRowIds().forEach(() => {
        worksheet.columns.forEach((column) => {
          if (column.key && column.number) {
            const row = worksheet.getRow(rowSeq + 1);
            const cell = row.getCell(column.number);

            cell.style = {
              border: {
                top: { style: 'thin', color: { argb: 'ff000000' } },
                bottom: { style: 'thin', color: { argb: 'ff000000' } },
                left: { style: 'thin', color: { argb: 'ff000000' } },
                right: { style: 'thin', color: { argb: 'ff000000' } },
              },
            };

            if (cell.value) {
              if (column.key === 'saveCnt') {
                cell.style.alignment = { horizontal: 'right' };
                cell.value = parseInt(cell.value.toString());
              }
              const maxLength = getBytes(cell.value.toString());
              if (!lengthMap[column.key] || lengthMap[column.key] < maxLength) {
                lengthMap[column.key] = maxLength;
              }
            }
          }
        });
        rowSeq++;
      });

      worksheet.columns.forEach((column) => {
        if (column.key) {
          column.width = lengthMap[column.key] * 1.5;
        }
      });
    },
  });
};

export const addZero = (n: number) => {
  return n < 10 ? '0' + n : n;
};

export const comma = (num: number | undefined, empty?: boolean, forrmat?: string) => {
  if (!num) {
    if (!empty) {
      return EMPTY;
    } else {
      num = 0;
    }
  }

  const regexp = /\B(?=(\d{3})+(?!\d))/g;
  const value = num.toString().replace(regexp, ',');

  if (forrmat) {
    return value + forrmat;
  } else {
    return value;
  }
};

export const getXlsxCurrentDate = () => {
  let date = new Date();
  return (
    '_' +
    date.getFullYear().toString().substring(2, 4) +
    addZero(date.getMonth() + 1) +
    addZero(date.getDate()) +
    '_' +
    addZero(date.getHours()) +
    addZero(date.getMinutes())
  );
};

export const getColumnMeta = (field: string) => {
  const columnMeta: any = {};

  const pathName = document.location.pathname;

  if (columnMeta[pathName]) {
    return columnMeta[pathName][field];
  } else {
    return '';
  }
};

export const numberFormatter = (value: number, format?: string, nullStr?: string) => {
  if (!value) {
    if (nullStr) {
      return nullStr;
    } else {
      return EMPTY;
    }
  }

  let val = `${value.toLocaleString()}`;

  if (format) {
    val += format;
  }

  return val;
};

export const formatTelephone = (number: string) => {
  const onlyNums = number.replace(/\D/g, '');

  if (onlyNums.length <= 3) return onlyNums;
  if (onlyNums.length <= 7) return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3)}`;
  if (onlyNums.length <= 11)
    return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3, 7)}-${onlyNums.slice(7, 11)}`;

  return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3, 7)}-${onlyNums.slice(7, 11)}`;
};

export const formatBusinessNo = (value: string) => {
  const onlyNums = value.replace(/\D/g, '');
  if (onlyNums.length <= 3) return onlyNums;
  if (onlyNums.length <= 5) return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3)}`;
  if (onlyNums.length <= 10)
    return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3, 5)}-${onlyNums.slice(5)}`;

  return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3, 5)}-${onlyNums.slice(5, 10)}`;
};

export const excelCellStyle: any = {
  border: {
    top: { style: 'thin', color: { argb: ARGB_BLACK } },
    bottom: { style: 'thin', color: { argb: ARGB_BLACK } },
    left: { style: 'thin', color: { argb: ARGB_BLACK } },
    right: { style: 'thin', color: { argb: ARGB_BLACK } },
  },
};

export const excelHeaderStyle: any = {
  border: excelCellStyle.border,
  alignment: { horizontal: 'center' },
  font: { bold: true },
};

export const getIp = (req: any) => {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('proxy-client-ip') ||
    req.headers.get('wl-proxy-client-ip') ||
    req.headers.get('http_client_ip') ||
    req.headers.get('http_x_forwarded_for') ||
    (req as any).socket?.remoteAddress ||
    'unknown';

  return ip;
};

export const getKoreaNewDate = () => {
  return new Date(new Date().getTime() + 9 * 60 * 60 * 1000);
};
