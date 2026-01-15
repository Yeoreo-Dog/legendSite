import { Dialog } from '@mui/material';
import { useSelector } from 'src/store';

const BlogDeployDialog = () => {
  const dialog = useSelector((state) => state.dialog);

  return (
    <Dialog
      fullScreen={false}
      open={dialog.open}
      aria-labelledby="responsive-dialog-title"
    >
      {dialog.open && dialog.dialogContent}
    </Dialog>
  );
};

export default BlogDeployDialog;
