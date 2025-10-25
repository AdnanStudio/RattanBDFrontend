import React from 'react';

const Loader: React.FC = () => {
  const keyframesStyle = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  const containerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    zIndex: 9999,
  };

  const spinnerStyle: React.CSSProperties = {
    border: '4px solid rgba(0, 0, 0, 0.1)',
    borderLeftColor: '#09f',
    borderRadius: '50%',
    width: '30px',
    height: '30px',
    animation: 'spin 1s linear infinite', 
    marginBottom: '10px',
  };

  const textStyle: React.CSSProperties = {
    fontSize: '16px',
    color: '#555',
  };

  return (
    <div style={containerStyle}>
      <style>{keyframesStyle}</style>
      <div style={spinnerStyle}></div>
      <p style={textStyle}>Loading...</p>
    </div>
  );
}

export default Loader;



// past loader {Loading...}
// const Loader = () => {
//   return (
//     <div>Loading...</div>
//   )
// }

// export default Loader;

interface SkeletonProps {
  width?: string;
  length?: number;
}

export const Skeleton = ({ width = "unset", length = 3 }: SkeletonProps) => {

  const skeletons = Array.from({length}, (_, idx)=> <div key={idx} className="skeleton-shape"></div>);

  return (
    <div className="skeleton-loader" style={{ width }}>
      {skeletons}
    </div>
  );
};


