import React from 'react';

function MyCard(props) {
  const { title, image } = props;

  return (
    <div style={{ border: '1px solid gray', padding: '16px', borderRadius: '8px' }}>
      <img src={image} alt={title} style={{ maxWidth: '100%', height: 'auto', float: 'left', marginRight: '16px' }} />
      <h2 style={{ marginTop: '16px' }}>{title}</h2>
      <p style={{ marginTop: '8px' }}>{props.children}</p>
    </div>
  );
}

export default MyCard;
