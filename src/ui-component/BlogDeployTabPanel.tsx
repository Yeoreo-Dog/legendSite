import { Box, Typography } from '@mui/material';

export interface TabsProps {
  children?: React.ReactElement | React.ReactNode | string;
  value: string | number;
  index: number;
}
const BlogDeployTabPanel = ({ children, value, index, ...other }: TabsProps) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`simple-tabpanel-${index}`}
    aria-labelledby={`simple-tab-${index}`}
    {...other}
  >
    {value === index && (
      <Box>
        <Typography component="div">{children}</Typography>
      </Box>
    )}
  </div>
);

export default BlogDeployTabPanel;
