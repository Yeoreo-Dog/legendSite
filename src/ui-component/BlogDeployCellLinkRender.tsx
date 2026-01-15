import { MouseEventHandler } from 'react';
import BlogDeployTooltip from './BlogDeployTooltip';

const BlogDeployCellLinkRender = (props: { title: string; href?: string; text: string; onClick?: MouseEventHandler }) => {
    return (
        <BlogDeployTooltip title={props.title} placement="bottom" onClick={props.onClick}>
            <a target="_blank" rel="noreferrer" href={props.href} style={{ cursor: 'pointer' }}>
                {props.text}
            </a>
        </BlogDeployTooltip>
    );
};

export default BlogDeployCellLinkRender;
