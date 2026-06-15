import type { FC } from 'react';

const ResourceLink: FC<{ label: string; url: string }> = ({ label, url }) => {
  return (
    <a className="resource-link" href={url} target="_blank" rel="noreferrer">
      {label}
      <span>↗</span>
    </a>
  );
};

export default ResourceLink;
