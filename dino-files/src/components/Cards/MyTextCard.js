import React from 'react';

function MyTextCard(props) {
  const { title, link } = props;

  return (
    <div
      style={{
        border: '1px solid gray',
        padding: '16px',
        borderRadius: '8px',
        width: 'calc(100% - 32px)', // set the width to slightly smaller than the total width of the container
        maxWidth: '600px', // add a max width to ensure the card doesn't become too wide on larger screens
      }}
    >
      <a href={link}>
        <h3
            style={{
            marginTop: 0,
            marginBottom: 0,
            }}
        >
          {title}
        </h3>  
      </a>
      <p style={{ marginTop: 0, wordWrap: 'break-word' }}>{props.children}</p>
    </div>
  );
}

export default MyTextCard;
