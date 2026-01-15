import {
  Button,
  Checkbox,
  DialogActions,
  DialogContent,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { numberFormatter } from 'src/routes/utils';
import { dispatch } from 'src/store';
import {
  BANK_CODE_LIST,
  EMPTY,
  FORMATTER_CASE,
  FORMATTER_MONEY,
  GRID_SPACING,
  N,
  PRE_FIX,
  Y,
  C,
} from 'src/store/constants';
import { setDialog } from 'src/store/slices/dialog';
import BlogDeployTable from 'src/ui-component/BlogDeployTable';
import { fetchGet, fetchPost } from 'src/utils/customFetch';

type PointListProps = {
  seq: number;
  businessNo: string;
  businessName: string;
  id: string;
  name: string;
  caseCharge: number;
  pointCharge: number;
  reqDate: string;
  payDate: string;
  appYn: string;
  invoiceYn: string;
  accountHolder: string;
  accountName: string;
  accountNo: string;
  memo: string;
};

const PointList = () => {
  const [isNotApprove, setIsNotApprove] = useState(false);
  const [filterText, setFilterText] = useState<string>('');
  const [pointList, setPointList] = useState<PointListProps[]>([]);

  const searchPointList = async () => {
    const res = await fetchGet('/admin/blogDeployPointList');
    setPointList(res.data);
  };

  const approveClick = (row: PointListProps) => {
    const Content = () => {
      const [appYn, setAppYn] = useState<string>(Y);
      const updateApprove = async () => {
        const res = await fetchPost('/admin/updateBlogDeployPointApprove', {
          id: row.id,
          seq: row.seq,
          businessNo: row.businessNo,
          appYn: appYn,
        });
        setPointList(res.data);
        dispatch(setDialog({ open: false }));
      };
      return (
        <>
          <DialogContent>
            <Stack spacing={GRID_SPACING} sx={{ mt: 3 }}>
              <Typography variant="subtitle2">
                "{row.name}" 님의 결제상태를 변경하시겠습니까 ?
              </Typography>
              <Typography variant="subtitle2">승인 시 건수가 자동 지급됩니다.</Typography>
              <FormControl>
                <RadioGroup row value={appYn} onChange={(e) => setAppYn(e.target.value)}>
                  <FormControlLabel value={Y} control={<Radio />} label={'승인'} />
                  <FormControlLabel value={C} control={<Radio />} label={'취소'} />
                </RadioGroup>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button variant="contained" size="small" onClick={updateApprove}>
              확인
            </Button>
            <Button onClick={() => dispatch(setDialog({ open: false }))} color="secondary">
              취소
            </Button>
          </DialogActions>
        </>
      );
    };
    const dialogOption = {
      open: true,
      dialogContent: <Content />,
    };
    dispatch(setDialog(dialogOption));
  };

  const invoiceClick = (row: PointListProps) => {
    const Content = () => {
      const updateInvoice = async () => {
        const res = await fetchPost('/admin/updateBlogDeployPointInvoice', {
          id: row.id,
          seq: row.seq,
          businessNo: row.businessNo,
          approveYn: row.appYn === Y ? N : Y,
        });
        setPointList(res.data);
        dispatch(setDialog({ open: false }));
      };
      return (
        <>
          <DialogContent>
            <Stack spacing={GRID_SPACING} sx={{ mt: 3 }}>
              "{row.name}" 님의 세금계산서를 발행처리 하시겠습니까 ?
            </Stack>
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button variant="contained" size="small" onClick={updateInvoice}>
              확인
            </Button>
            <Button onClick={() => dispatch(setDialog({ open: false }))} color="secondary">
              취소
            </Button>
          </DialogActions>
        </>
      );
    };
    const dialogOption = {
      open: true,
      dialogContent: <Content />,
    };
    dispatch(setDialog(dialogOption));
  };

  const PointListContent = useMemo(() => {
    return (
      <BlogDeployTable
        sortModel={[]}
        sx={{ minHeight: '500px' }}
        rows={pointList.filter((item) => {
          if (filterText) {
            const filterValue = item.id.replaceAll(PRE_FIX, EMPTY) + item.name + item.businessName;
            if (isNotApprove) {
              return (
                item.appYn === N &&
                filterValue.toUpperCase().indexOf(filterText.toUpperCase()) !== -1
              );
            } else {
              return filterValue.toUpperCase().indexOf(filterText.toUpperCase()) !== -1;
            }
          } else {
            if (isNotApprove) {
              return item.appYn === N;
            } else {
              return true;
            }
          }
        })}
        getRowId={(row) => row.id + row.businessNo + row.seq}
        columns={[
          { field: 'seq', hideable: true },
          {
            headerName: '요청일시',
            field: 'reqDate',
            width: 150,
            align: 'center',
          },
          {
            headerName: '결제일시',
            field: 'payDate',
            width: 150,
            align: 'center',
          },
          {
            headerName: '아이디',
            field: 'id',
            width: 150,
            align: 'left',
            renderCell: (params) => {
              return params.value.replaceAll(PRE_FIX, EMPTY);
            },
          },
          {
            headerName: '건수',
            field: 'caseCharge',
            width: 100,
            valueFormatter: (value: number) => numberFormatter(value, FORMATTER_CASE, '-'),
          },
          {
            headerName: '금액',
            field: 'pointCharge',
            width: 100,
            valueFormatter: (value: number) => numberFormatter(value, FORMATTER_MONEY, '-'),
          },
          {
            headerName: '사업자등록번호',
            field: 'businessNo',
            width: 150,
            align: 'left',
          },
          {
            headerName: '사업자명',
            field: 'businessName',
            width: 150,
            align: 'left',
          },
          {
            headerName: '이름',
            field: 'name',
            width: 150,
            align: 'left',
          },
          {
            headerName: '승인여부',
            field: 'appYn',
            width: 110,
            renderCell: (params) => {
              const isApprove = params.row.appYn === Y;
              return (
                <Button
                  size="small"
                  fullWidth
                  variant="contained"
                  color={isApprove ? 'success' : 'error'}
                  onClick={() => {
                    if (!isApprove) {
                      approveClick(params.row);
                    }
                  }}
                >
                  {isApprove ? '승인' : '미승인'}
                </Button>
              );
            },
          },
          {
            headerName: '세금계산서여부',
            field: 'invoiceYn',
            width: 110,
            renderCell: (params) => {
              const isInvoice = params.row.invoiceYn === Y;
              return (
                <Button
                  size="small"
                  fullWidth
                  variant="contained"
                  color={isInvoice ? 'success' : 'error'}
                  onClick={() => {
                    if (params.row.invoiceYn === N) {
                      invoiceClick(params.row);
                    }
                  }}
                >
                  {isInvoice ? '발행' : '미발행'}
                </Button>
              );
            },
          },
          {
            headerName: '입금은행',
            field: 'accountName',
            width: 150,
            renderCell: (params) => {
              return BANK_CODE_LIST.find((item) => item.value === params.value)?.label;
            },
          },
          {
            headerName: '예금주',
            field: 'accountHolder',
            width: 150,
          },
          {
            headerName: '계좌번호',
            field: 'accountNo',
            width: 150,
          },
        ]}
      />
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pointList, isNotApprove, filterText]);
  useEffect(() => {
    searchPointList();
  }, []);

  return (
    <Grid container spacing={3} padding={5}>
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Checkbox checked={isNotApprove} onChange={() => setIsNotApprove(!isNotApprove)} />
          }
          label="미승인보기"
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size="small"
          label="검색"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="검색하실 아이디 / 이름 / 사업자명을 입력해주세요."
          InputLabelProps={{ shrink: true }}
        />
      </Grid>
      <Grid item xs={12}>
        {PointListContent}
      </Grid>
    </Grid>
  );
};
export default PointList;
