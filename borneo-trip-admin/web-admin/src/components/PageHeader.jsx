import React from 'react';
export default function PageHeader({ title, desc, action }) {
  return <div className="page-header"><div><h1>{title}</h1>{desc && <p>{desc}</p>}</div>{action}</div>;
}
