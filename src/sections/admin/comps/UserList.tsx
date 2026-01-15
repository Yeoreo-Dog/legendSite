import PreviewIcon from '@mui/icons-material/Preview';
import {
  Button,
  Checkbox,
  DialogActions,
  DialogContent,
  FormControlLabel,
  Grid,
  Stack,
  TextField,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { numberFormatter } from 'src/routes/utils';
import { dispatch } from 'src/store';
import {
  BANK_CODE_LIST,
  BUSINESS_TYPE_LIST,
  EMPTY,
  FORMATTER_CASE,
  FORMATTER_MONEY,
  GRID_SPACING,
  N,
  PRE_FIX,
  Y,
} from 'src/store/constants';
import { setDialog } from 'src/store/slices/dialog';
import BlogDeployTable from 'src/ui-component/BlogDeployTable';
import { fetchGet, fetchPost } from 'src/utils/customFetch';

type UserListProps = {
  id: string;
  name: string;
  telephone: string;
  email: string;
  regDate: string;
  businessType: string;
  businessNo: string;
  businessName: string;
  businessFileByte: string;
  accountHolder: string;
  accountName: string;
  accountNo: string;
  price: number;
  point: number;
  approveYn: string;
  todayDeployCnt: number;
  avgDayDeployCnt: number;
};

const UserList = () => {
  const [isNotApprove, setIsNotApprove] = useState(false);
  const [filterText, setFilterText] = useState<string>('');
  const [userList, setUserList] = useState<UserListProps[]>([]);

  const searchUserList = async () => {
    const res = await fetchGet('/admin/blogDeployUserList');
    setUserList(res.data);
  };

  const approveClick = (row: UserListProps) => {
    const Content = () => {
      const updateApprove = async () => {
        const res = await fetchPost('/admin/updateBlogDeployUserApprove', {
          id: row.id,
          approveYn: row.approveYn === Y ? N : Y,
        });
        setUserList(res.data);
        dispatch(setDialog({ open: false }));
      };
      return (
        <>
          <DialogContent>
            <Stack spacing={GRID_SPACING} sx={{ mt: 3 }}>
              "{row.name}" 님을 승인{row.approveYn === Y && ' 해제'} 하시겠습니까 ?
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

  const updatePointPopUp = (row: UserListProps) => {
    const Content = () => {
      const [usePoint, setUsePoint] = useState<String>('');
      const updatePoint = async () => {
        const res = await fetchPost('/admin/updateBlogDeployUserPoint', {
          businessNo: row.businessNo,
          id: row.id,
          point: Number(usePoint),
        });
        setUserList(res.data);
        dispatch(setDialog({ open: false }));
      };
      return (
        <>
          <DialogContent>
            <p>{row.name}님에게 추가 혹은 차감하실 건수를 입력해주세요.</p>
            <p>EX ) -100 / 100</p>
            <Grid container spacing={GRID_SPACING}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  type="number"
                  value={usePoint}
                  onChange={(event) => {
                    if (event.target.value) {
                      setUsePoint(event.target.value);
                    } else {
                      setUsePoint('');
                    }
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button variant="contained" size="small" onClick={updatePoint}>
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

  const priceClick = (row: UserListProps) => {
    const Content = () => {
      const [newPrice, setNewPrice] = useState<number>(row.price);

      const updatePrice = async () => {
        const res = await fetchPost('/admin/updateBlogDeployUserPrice', {
          id: row.id,
          price: newPrice,
        });
        setUserList(res.data);
        dispatch(setDialog({ open: false }));
      };
      return (
        <>
          <DialogContent>
            <Stack spacing={GRID_SPACING} sx={{ mt: 3 }}>
              "{row.name}" 님의 변경할 단가를 입력해주세요.
              <TextField
                label="단가"
                size="small"
                value={newPrice}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  if (val) {
                    setNewPrice(val);
                  } else {
                    setNewPrice(0);
                  }
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button variant="contained" size="small" onClick={updatePrice}>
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

  const businessFileClick = (row: UserListProps) => {
    const Content = () => {
      return (
        <>
          <DialogContent>
            <img
              src={row.businessFileByte}
              alt={row.id}
              style={{ margin: 1, marginTop: 10, maxWidth: '500px', maxHeight: '800px' }}
            />
          </DialogContent>
          <DialogActions sx={{ pr: 2.5, justifyContent: 'space-between' }}>
            <Button size="small">
              <a href={row.businessFileByte} download={row.businessName + '_사업자등록증'}>
                다운로드
              </a>
            </Button>
            <Button
              variant="contained"
              size="small"
              onClick={() => dispatch(setDialog({ open: false }))}
            >
              닫기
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
  const UserListContent = useMemo(() => {
    return (
      <BlogDeployTable
        onCellClick={(params) => {
          if (params.field === 'price') {
            priceClick(params.row);
          }
        }}
        rows={userList.filter((item) => {
          if (filterText) {
            const filterValue = item.id.replaceAll(PRE_FIX, EMPTY) + item.name + item.businessName;
            if (isNotApprove) {
              return (
                item.approveYn === N &&
                filterValue.toUpperCase().indexOf(filterText.toUpperCase()) !== -1
              );
            } else {
              return filterValue.toUpperCase().indexOf(filterText.toUpperCase()) !== -1;
            }
          } else {
            if (isNotApprove) {
              return item.approveYn === N;
            } else {
              return true;
            }
          }
        })}
        sx={{ minHeight: '500px' }}
        getRowId={(row) => row.id}
        columns={[
          {
            headerName: '아이디',
            field: 'id',
            width: 150,
            align: 'left',
            renderCell: (params) => {
              return params.value.replaceAll(PRE_FIX, EMPTY);
            },
          },
          { headerName: '이름', field: 'name', width: 130 },
          { headerName: '가입일', field: 'regDate', width: 150 },
          { headerName: '이메일', field: 'email', width: 170, align: 'left' },
          { headerName: '휴대폰', field: 'telephone', width: 150 },
          {
            headerName: '단가',
            field: 'price',
            width: 100,
            valueFormatter: (value: number) => numberFormatter(value, FORMATTER_MONEY, '-'),
          },
          {
            headerName: '잔여건수',
            field: 'point',
            width: 100,
            renderCell: (params) => {
              return (
                <Button size="small" fullWidth onClick={() => updatePointPopUp(params.row)}>
                  {numberFormatter(params.row.point, FORMATTER_CASE, '-')}
                </Button>
              );
            },
          },
          {
            headerName: '금일배포건수',
            field: 'todayDeployCnt',
            width: 100,
            valueFormatter: (value: number) => numberFormatter(value, FORMATTER_CASE, '-'),
          },
          {
            headerName: '평균일배포건수',
            field: 'avgDayDeployCnt',
            width: 110,
            valueFormatter: (value: number) => numberFormatter(value, FORMATTER_CASE, '-'),
          },
          {
            headerName: '사업자종류',
            field: 'businessType',
            width: 150,
            renderCell: (params) => {
              return BUSINESS_TYPE_LIST.find((item) => item.value === params.value)?.label;
            },
          },
          { headerName: '사업자명', field: 'businessName', width: 150, align: 'left' },
          { headerName: '사업자등록번호', field: 'businessNo', width: 150, align: 'left' },
          {
            headerName: '사업자등록증',
            field: 'businessFileByte',
            width: 100,
            align: 'left',
            renderCell: (params) => {
              return (
                <Button size="small" fullWidth onClick={() => businessFileClick(params.row)}>
                  <PreviewIcon />
                </Button>
              );
            },
          },
          {
            headerName: '은행',
            field: 'accountName',
            width: 150,
            align: 'left',
            renderCell: (params) => {
              return BANK_CODE_LIST.find((item) => item.value === params.value)?.label;
            },
          },
          { headerName: '계좌번호', field: 'accountNo', width: 150, align: 'left' },
          { headerName: '예금주', field: 'accountHolder', width: 150 },
          {
            headerName: '승인여부',
            field: 'approveYn',
            width: 150,
            renderCell: (params) => {
              const isApprove = params.row.approveYn === Y;
              return (
                <Button
                  size="small"
                  fullWidth
                  variant="contained"
                  color={isApprove ? 'success' : 'error'}
                  onClick={() => approveClick(params.row)}
                >
                  {isApprove ? '승인' : '미승인'}
                </Button>
              );
            },
          },
        ]}
      />
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userList, isNotApprove, filterText]);

  useEffect(() => {
    searchUserList();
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
        {UserListContent}
      </Grid>
    </Grid>
  );
};
export default UserList;
