import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidExportProps {
  code: string;
  filename: string;
}

const MermaidExport: React.FC<MermaidExportProps> = ({ code, filename }) => {
  const [svg, setSvg] = useState<string>('');
  const svgContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const { svg: svgCode } = await mermaid.render('mermaid-svg', code);
        if (isMounted) setSvg(svgCode);
      } catch (e) {
        if (isMounted) setSvg('<svg><text x="10" y="20" fill="red">Invalid Mermaid code</text></svg>');
      }
    })();
    return () => { isMounted = false; };
  }, [code]);

  const downloadSVG = () => {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadPNG = () => {
    if (!svgContainerRef.current) return;
    const svgElement = svgContainerRef.current.querySelector('svg');
    if (!svgElement) return;
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const img = new window.Image();
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const pngUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = pngUrl;
            a.download = `${filename}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(pngUrl);
          }
        }, 'image/png');
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div>
      <div
        ref={svgContainerRef}
        aria-label="Mermaid diagram"
        role="img"
        style={{ width: '100%', overflowX: 'auto' }}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button onClick={downloadSVG} aria-label="Download SVG">Download SVG</button>
        <button onClick={downloadPNG} aria-label="Download PNG">Download PNG</button>
      </div>
    </div>
  );
};

export default MermaidExport;
