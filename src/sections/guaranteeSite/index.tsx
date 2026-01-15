'use client';

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  DialogActions,
  DialogContent,
  Grid,
  TextField,
  Typography,
} from '@mui/material';
import { Stack } from '@mui/system';
import siteImage from 'public/assets/images/home/web_img_back_text.png';
import { useEffect, useState } from 'react';

import { dispatch } from 'src/store';
import { GRID_SPACING } from 'src/store/constants';
import { setDialog } from 'src/store/slices/dialog';
import { fetchGet, fetchPost } from 'src/utils/customFetch';
export type GuaranteeSiteProps = {
  seq: number;
  name: string;
  description: string;
};
const GuaranteeSite = () => {
  const [guaranteeSiteList, setGuaranteeSiteList] = useState<GuaranteeSiteProps[]>([]);
  const selectGuaranteeSiteList = async () => {
    const res = await fetchGet('/guaranteeSite/selectGuaranteeSiteList');
    setGuaranteeSiteList(res.data);
  };

  const insertSite = () => {
    const Content = () => {
      const [site, setSite] = useState<GuaranteeSiteProps>({ seq: 0, name: '', description: '' });
      const createGuaranteeSite = async (item: GuaranteeSiteProps) => {
        await fetchPost('/guaranteeSite/createGuaranteeSite', item);
        dispatch(setDialog({ open: false }));
      };
      return (
        <>
          <DialogContent sx={{ padding: 2 }}>
            <Stack direction={'column'} spacing={GRID_SPACING}>
              <TextField
                value={site.name}
                onChange={(e) => setSite({ ...site, name: e.target.value })}
              />
              <TextField
                value={site.description}
                onChange={(e) => setSite({ ...site, description: e.target.value })}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button onClick={() => createGuaranteeSite(site)} color="secondary">
              등록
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

  useEffect(() => {
    selectGuaranteeSiteList();
  }, []);
  return (
    <Grid
      container
      sx={{
        p: 2,
        width: 1000,
        mx: 'auto',
      }}
      spacing={GRID_SPACING}
    >
      <Grid item xs={12}>
        <Button onClick={insertSite}>등록</Button>
      </Grid>
      {guaranteeSiteList.map((item) => (
        <Grid item xs={3} key={item.seq}>
          <Card>
            <CardHeader
              title={
                <Typography variant="h6" sx={{ paddingBottom: 1 }}>
                  {item.name}
                </Typography>
              }
            />
            <CardMedia component={'img'} height={'180px'} alt={'siteImage'} image={siteImage.src} />
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {item.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
export default GuaranteeSite;
