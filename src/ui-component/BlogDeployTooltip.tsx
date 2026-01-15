import { Tooltip, TooltipProps } from '@mui/material';

const BlogDeployTooltip = (props: TooltipProps) => {
    return <Tooltip {...props} leaveTouchDelay={3000} enterTouchDelay={50} />;
};

BlogDeployTooltip.defaultProps = {
    placement: 'bottom',
    sx: { cursor: 'pointer' }
};

export default BlogDeployTooltip;
