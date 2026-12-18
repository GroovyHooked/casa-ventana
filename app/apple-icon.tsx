import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#141414',
          borderRadius: 36,
          border: '2px solid rgba(226, 180, 79, 0.35)',
          color: '#E2B44F',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            fontSize: 78,
            fontWeight: 700,
            letterSpacing: '-2px',
            lineHeight: 1,
          }}
        >
          FV
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
