import { Box, ButtonBase, useTheme } from '@mui/material';
import {
  DataGridPremium,
  DataGridPremiumProps,
  GridColumnVisibilityModel,
  GridToolbarContainer,
  useGridApiContext,
} from '@mui/x-data-grid-premium';
import { downloadExcel, getColumnMeta, getXlsxCurrentDate } from 'src/routes/utils';
import BlogDeployTooltip from './BlogDeployTooltip';
import { IconFileSpreadsheet, IconRefresh } from '@tabler/icons';

const CustomToolbar = ({ resetClick, excelShowColumns, rows }: any) => {
  const theme = useTheme();
  const apiRef = useGridApiContext();

  return (
    <Box display="flex" justifyContent="flex-end">
      <GridToolbarContainer>
        {resetClick && (
          <BlogDeployTooltip title="초기화" placement="bottom">
            <ButtonBase
              sx={{ mt: 0.5 }}
              onClick={() => {
                resetClick();
              }}
            >
              <IconRefresh color={theme.palette.secondary.main} />
            </ButtonBase>
          </BlogDeployTooltip>
        )}
        <BlogDeployTooltip title="엑셀 다운로드" placement="bottom">
          <ButtonBase
            sx={{ mt: 0.5 }}
            onClick={() => {
              const selected = document.querySelector('a.Mui-selected');

              let fileName: string = '';

              if (selected && selected.textContent) {
                fileName = selected.textContent;
              }

              fileName += getXlsxCurrentDate();

              downloadExcel(fileName, apiRef, excelShowColumns);
            }}
          >
            <IconFileSpreadsheet color={theme.palette.secondary.main} />
          </ButtonBase>
        </BlogDeployTooltip>
      </GridToolbarContainer>
    </Box>
  );
};
const BlogDeployTable = (
  props: DataGridPremiumProps & {
    resetClick?: Function;
    boardStyle?: string;
    excelShowColumns?: string[];
  }
) => {
  const theme = useTheme();
  const disableColumns: GridColumnVisibilityModel = {};

  props.columns.forEach((column: any) => {
    const columnMeta = getColumnMeta(column.field);

    if (!column.headerName) {
      if (columnMeta) {
        column.headerName = columnMeta.text;
        column.description = columnMeta.description;
      }
    }
    if (!column.headerAlign) {
      column.headerAlign = 'center';
    }

    if (!column.align) {
      column.align = 'center';
    }

    if (column.hideable) {
      disableColumns[column.field] = false;
    }
  });
  return (
    <Box
      sx={{
        height: '100%',
        width: '100%',
        '& .MuiDataGrid-root': {
          border: props.boardStyle ? props.boardStyle : '1px solid #eee',
          paddingTop: '0',
          fontSize: '0.75rem',
          WebkitUserSelect: 'none',
          MozUserSelect: 'none',
          MsUserSelect: 'none',
          UserSelect: 'none',
          '& .MuiDataGrid-cell': {
            borderColor:
              theme.palette.mode === 'dark' ? theme.palette.text.primary + 15 : 'grey.200',
            padding: 0,
          },
          '& .MuiIconButton-sizeSmall': {
            fontSize: '0.9rem',
          },
          '& .MuiDataGrid-cell:focus': {
            outline: 'none !important',
          },
          '& .MuiDataGrid-columnHeader': {
            borderTop: '1px solid #eee',
          },
          '& .MuiDataGrid-columnHeader:focus': {
            outline: 'none !important',
          },
          '& .MuiDataGrid-columnsContainer': {
            color: theme.palette.mode === 'dark' ? 'grey.600' : 'grey.900',
            borderColor:
              theme.palette.mode === 'dark' ? theme.palette.text.primary + 15 : 'grey.200',
          },
          '& .MuiDataGrid-columnSeparator': {
            color: theme.palette.mode === 'dark' ? theme.palette.text.primary + 15 : 'grey.200',
            display: 'none',
          },
          '& .MuiDataGrid-cell > a, & .MuiDataGrid-cell > div': {
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
          '& .MuiDataGrid-iconButtonContainer': {
            visibility: 'hidden !important',
            width: '0 !important',
          },
          '& a': {
            textDecoration: 'none',
            color: 'inherit',
          },
          '& .MuiDataGrid-columnHeader, .MuiDataGrid-cell': {
            borderRight: '1px solid #eee',
          },
        },
      }}
    >
      <DataGridPremium
        slots={{ toolbar: CustomToolbar }}
        rowHeight={40}
        slotProps={{
          toolbar: {
            resetClick: props.resetClick,
            excelShowColumns: props.excelShowColumns,
          } as any,
        }}
        cellSelection
        initialState={{
          columns: { columnVisibilityModel: disableColumns },
          sorting: {
            sortModel: props.sortModel ? props.sortModel : [{ field: 'seq', sort: 'asc' }],
          },
        }}
        {...props}
      />
    </Box>
  );
};

BlogDeployTable.defaultProps = {
  unstable_cellSelection: true,
  disableColumnMenu: true,
  disableColumnResize: false,
  hideFooter: true,
  showCellRightBorder: true,
  showColumnRightBorder: true,
  density: 'compact',
};

export default BlogDeployTable;
