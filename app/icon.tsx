import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#141414',
          borderRadius: 7,
          color: '#E2B44F',
          fontSize: 16,
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          letterSpacing: '-0.5px',
        }}
      >
        FV
      </div>
    ),
    {
      ...size,
    }
  );
}
